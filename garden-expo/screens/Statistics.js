import React from 'react';
import { Pressable, View } from 'react-native';
import { weeklyStats } from '../model.mjs';
import { Card, Label } from '../components/ui';
import { GardenImage } from '../components/GardenImage';
import { dateLabel } from '../format';
import { C, s } from '../styles';

export function Statistics({ data, progress, today, openGarden }) {
  const stat = weeklyStats(data, today);
  const max = Math.max(1, ...stat.bars);
  const weekdays = stat.days.map((day) => '일월화수목금토'[new Date(day + 'T12:00:00').getDay()]);
  return <>
    <Card>
      <View style={s.between}>
        <Label size={18}>완성한 정원</Label>
        <Label size={14} color={C.gold}>{progress.gardens.length}개</Label>
      </View>
      {!progress.gardens.length && <Label color={C.sub} size={14}>
        30일의 인증을 모으면 완성한 정원이 여기에 남아요.
      </Label>}
      {[...progress.gardens].reverse().map((day) =>
        <Pressable key={day} onPress={() => openGarden(day)} accessibilityRole="button" style={[s.row, s.collection]}>
          <GardenImage stage={30} thumbnail />
          <View style={s.flex}>
            <Label>밤의 정원</Label>
            <Label color={C.sub} size={12}>{dateLabel(day)} 완성 · 30일 성장</Label>
          </View>
          <Label color={C.gold}>›</Label>
        </Pressable>)}
    </Card>
    <View style={s.metrics}>
      {[['완료', stat.total + '회'], ['달성률', stat.rate + '%'], ['최장 연속', stat.longest + '일']]
        .map(([name, value]) => <Card key={name} style={s.flex}>
          <Label size={12} color={C.sub}>{name}</Label>
          <Label size={20} color={C.gold}>{value}</Label>
        </Card>)}
    </View>
    <Card>
      <Label size={18}>요일별 완료</Label>
      <View style={s.bars}>{stat.bars.map((count, index) =>
        <View key={stat.days[index]} style={s.barColumn} accessible
          accessibilityLabel={weekdays[index] + '요일 ' + count + '회'}>
          <Label size={12} color={C.sub}>{count}</Label>
          <View style={[s.bar, { height: Math.max(3, 50 * count / max),
            backgroundColor: !count ? C.muted : index === 6 ? C.gold : C.mint }]} />
          <Label size={12} color={C.sub}>{weekdays[index]}</Label>
        </View>)}</View>
    </Card>
    <Card>
      <Label size={18}>습관별 달성</Label>
      <View style={s.heatRow}>
        <View style={s.heatName} />
        {weekdays.map((day, index) => <View style={s.heatCell} key={stat.days[index]}>
          <Label size={12} color={C.sub}>{day}</Label>
        </View>)}
      </View>
      {stat.byHabit.filter((habit) => habit.cells.some((cell) => cell !== null)).map((habit, index) =>
        <View key={habit.id} style={s.heatRow}>
          <View style={s.heatName}><Label size={12}>{habit.name}</Label></View>
          {habit.cells.map((cell, day) => <View key={stat.days[day]} accessible
            accessibilityLabel={dateLabel(stat.days[day]) + (cell === 1 ? ' 완료' : cell === 0 ? ' 미완료' : ' 집계 제외')}
            style={[s.heatCell, { backgroundColor: cell === 1 ? (index % 2 === 0 ? C.gold : C.mint) :
              cell === 0 ? C.muted : C.bg }]} />)}
        </View>)}
      <Label color={C.sub} size={12}>색이 채워진 칸은 인증을 남긴 날이에요.</Label>
    </Card>
  </>;
}
