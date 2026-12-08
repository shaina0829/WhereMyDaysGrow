import React from 'react';
import { Animated } from 'react-native';
import { Button, Header, Label } from '../components/ui';
import { GardenImage, NAMES } from '../components/GardenImage';
import { C } from '../styles';
import { dateLabel } from '../format';

export function GardenResult({ page, reveal, back }) {
  return <>
    <Header title="인증 기록을 남겼어요" sub={page.grew ?
      (page.stage === 30 ? '30일 정원을 완성했어요!' : '정원이 새 성장 단계에 도달했어요.') :
      '오늘의 실천이 정원에 쌓였어요.'} back={back} />
    <Animated.View style={{ opacity: reveal }}>
      <GardenImage stage={page.stage} />
    </Animated.View>
    <Label color={C.mint} size={23}>{page.count}일 · {NAMES[page.stage]}</Label>
    <Button primary onPress={back}>정원으로 돌아가기</Button>
  </>;
}

export function GardenDetail({ day, back }) {
  return <><Header title="밤의 정원" sub={dateLabel(day) + ' 완성 · 30일 성장'} back={back} />
    <GardenImage stage={30} /></>;
}
