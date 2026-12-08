import React, { useState } from 'react';
import { Alert, TextInput } from 'react-native';
import { Button, Card, Header, Label } from '../components/ui';
import { C, s } from '../styles';

export function HabitForm({ habit, back, save, archive, busy }) {
  const [name, setName] = useState(habit?.name ?? '');
  return <>
    <Header title={habit ? '습관 편집' : '습관 추가'} back={back} />
    <Label>습관 이름</Label>
    <TextInput accessibilityLabel="습관 이름" placeholder="예 · 물 한 잔 마시기" placeholderTextColor={C.sub}
      maxLength={24} value={name} onChangeText={setName} style={s.input} />
    <Card><Label size={13} color={C.sub}>반복</Label><Label>매일</Label></Card>
    <Button primary disabled={busy || !name.trim()} onPress={() => save(name.trim())}>
      {habit ? '변경 사항 저장' : '습관 저장'}
    </Button>
    {habit && !habit.archived && <Button disabled={busy} onPress={() =>
      Alert.alert('습관을 보관할까요?', '오늘의 인증 목록에서 숨겨지며 기존 기록은 남아요.', [
        { text: '취소', style: 'cancel' }, { text: '보관', onPress: archive },
      ])}>습관 보관</Button>}
    {habit?.archived && <Button disabled={busy} onPress={archive}>다시 사용</Button>}
  </>;
}
