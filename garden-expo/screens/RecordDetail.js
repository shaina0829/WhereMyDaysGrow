import React from 'react';
import { Image } from 'react-native';
import { Card, Header, Label } from '../components/ui';
import { photoFile } from '../storage';
import { dateLabel, timeLabel } from '../format';
import { C, s } from '../styles';

export function RecordDetail({ record, habitName, back }) {
  return <>
    <Header title={(habitName ??
      record.name) + ' 인증'} sub={dateLabel(record.day) + ' · ' + timeLabel(record.time)} back={back} />
    {!!record.note && <Card><Label color={C.gold} size={14}>한 줄 기록</Label>
      <Label>{record.note}</Label></Card>}
    {!!record.photo && <Image source={{ uri: photoFile(record.photo).uri }}
      style={s.evidencePhoto} resizeMode="contain" accessibilityLabel="인증 사진" />}
  </>;
}
