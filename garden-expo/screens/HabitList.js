import React from 'react';
import { Pressable, View } from 'react-native';
import { Button, Card, Header, Label } from '../components/ui';
import { C, s } from '../styles';

export function HabitList({ habits, openMenu, editHabit, addHabit }) {
  return <><Header title="습관 관리" sub="등록한 습관과 목표를 관리해요." menu={openMenu} />
    {habits.map((habit) =>
      <Pressable key={habit.id} accessibilityRole="button" onPress={() => editHabit(habit.id)}>
        <Card>
          <View style={s.between}><Label size={19}>{habit.name}</Label>
            <Label size={13} color={habit.archived ? C.sub : C.mint}>{habit.archived ? '보관됨' : '사용 중'}</Label></View>
          <Label size={13} color={C.sub}>매일 · 하루 1회</Label>
          <Label size={13} color={C.gold}>습관 편집  ›</Label>
        </Card>
      </Pressable>)}
    <Button onPress={() => addHabit()}>+ 습관 추가</Button></>;
}
