import React, { useState } from 'react';
import { Image, Pressable, ScrollView, View } from 'react-native';
import { Card, Label } from '../components/ui';
import { photoFile } from '../storage';
import { dateLabel, timeLabel } from '../format';
import { C, s } from '../styles';

export function History({ data, today, openRecord }) {
  const [filter, setFilter] = useState(null);
  const records = [...data.records].filter((entry) => !filter || entry.habitId === filter)
    .sort((a, b) => b.time.localeCompare(a.time));
  const dates = [...new Set(records.map((record) => record.day))];
  return <>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled">
      <View style={s.filters}>
        {[{ id: null, name: '전체' }, ...data.habits].map((habit) =>
          <Pressable accessibilityRole="button" accessibilityState={{ selected: filter === habit.id }}
            key={habit.id ?? 'all'} style={s.chip} onPress={() => setFilter(habit.id)}>
            <Label size={14} color={filter === habit.id ? C.gold : C.text}>{habit.name}</Label>
          </Pressable>)}
      </View>
    </ScrollView>
    {!dates.length && <Card><Label size={14} color={C.sub}>아직 남긴 인증 기록이 없어요.</Label></Card>}
    {dates.map((day) => <View key={day} style={s.stack}>
      <Label color={C.gold}>{day === today ? '오늘 · ' : ''}{dateLabel(day)}</Label>
      {records.filter((record) => record.day === day).map((record) =>
        <Pressable key={record.id} accessibilityRole="button" style={s.row} onPress={() => openRecord(record.id)}>
          {record.photo ? <Image source={{ uri: photoFile(record.photo).uri }} style={s.recordThumb} /> :
            <View style={s.chip}><Label color={C.mint}>글</Label></View>}
          <View style={s.flex}>
            <Label>{data.habits.find((habit) => habit.id === record.habitId)?.name ?? record.name}</Label>
            <Label size={13} color={C.sub}>{timeLabel(record.time)} 인증</Label>
          </View>
          <Label color={C.gold}>›</Label>
        </Pressable>)}
    </View>)}
  </>;
}
