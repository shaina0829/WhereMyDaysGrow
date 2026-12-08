import React from 'react';
import { Pressable, View } from 'react-native';
import { STAGES } from '../model.mjs';
import { dateLabel } from '../format';
import { Button, Header, Label } from '../components/ui';
import { GardenImage, NAMES } from '../components/GardenImage';
import { C, s } from '../styles';

export function GardenHome({ today, progress, active, todayRecords, openMenu, addHabit, openRecord, startEvidence }) {
  return <>
    <Header title="내 하루가 자라는 정원" sub={dateLabel(today)} home menu={openMenu} />
    <View style={s.stack}>
      <GardenImage stage={progress.stage} />
      <View style={s.between}>
        <Label color={C.gold}>{NAMES[progress.stage]}</Label>
        <Label size={14} color={C.mint}>{progress.count} / 30일</Label>
      </View>
      <View style={s.stageRow}>{STAGES.map((day) => <View key={day}
        style={[s.stageChip, progress.count >= day && s.stageReached]}>
        <Label size={12} color={progress.count >= day ? C.bg : C.sub}>{day}일</Label>
      </View>)}</View>
    </View>
    <View style={s.between}><Label size={19}>오늘의 인증</Label>
      <Label color={C.mint}>{active.filter((habit) => todayRecords.some((r) => r.habitId === habit.id)).length} / {active.length}</Label></View>
    {!active.length && <Button onPress={() => addHabit()}>+ 습관 추가</Button>}
    {active.map((habit) => {
      const record = todayRecords.find((entry) => entry.habitId === habit.id);
      return <Pressable key={habit.id} accessibilityRole="button" style={s.row}
        onPress={() => record ? openRecord(record.id) : startEvidence(habit.id)}>
        <Label style={s.flex}>{habit.name}</Label>
        <Label size={14} color={record ? C.mint : C.gold}>{record ? '인증 완료  ›' : '인증하기  ›'}</Label>
      </Pressable>;
    })}
  </>;
}
