import React, { useState } from 'react';
import { Alert, Image, TextInput } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Button, Header, Label } from '../components/ui';
import { C, s } from '../styles';

export function EvidenceForm({ habit, back, save, busy }) {
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState(null);
  const [picking, setPicking] = useState(false);
  const pick = async () => {
    setPicking(true);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
      if (!result.canceled) setPhoto(result.assets[0]);
    } catch {
      Alert.alert('사진을 열 수 없어요', '사진 접근 권한을 확인한 뒤 다시 시도해주세요.');
    } finally {
      setPicking(false);
    }
  };
  return <>
    <Header title={habit.name + ' 인증하기'} sub="오늘 실천한 내용을 남겨요." back={back} />
    <Label>한 줄 기록</Label>
    <TextInput accessibilityLabel="한 줄 기록" multiline maxLength={500} value={note} onChangeText={setNote}
      placeholder="오늘 실천한 내용을 적어주세요." placeholderTextColor={C.sub}
      style={[s.input, s.note]} />
    {photo && <Image source={{ uri: photo.uri }} style={s.evidencePhoto} resizeMode="contain" />}
    <Button onPress={pick} disabled={busy || picking}>{photo ? '사진 바꾸기' : '+ 사진 첨부'}</Button>
    {photo && <Button onPress={() => setPhoto(null)} disabled={busy}>첨부 삭제</Button>}
    <Label size={13} color={C.sub}>글이나 사진을 하나 이상 남겨주세요.</Label>
    <Button primary disabled={busy || picking || (!note.trim() && !photo)}
      onPress={() => save(habit, note.trim(), photo)}>{busy ? '저장 중' : '인증 기록 저장'}</Button>
  </>;
}
