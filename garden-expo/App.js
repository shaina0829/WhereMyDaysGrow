import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Animated, AppState, BackHandler, ScrollView, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { Drawer } from './components/Drawer';
import { Button, Header, Label } from './components/ui';
import { EvidenceForm } from './screens/EvidenceForm';
import { GardenHome } from './screens/GardenHome';
import { GardenDetail, GardenResult } from './screens/GardenResult';
import { HabitForm } from './screens/HabitForm';
import { HabitList } from './screens/HabitList';
import { History } from './screens/History';
import { RecordDetail } from './screens/RecordDetail';
import { Statistics } from './screens/Statistics';
import { dateKey, gardenProgress, weeklyStats } from './model.mjs';
import { dateLabel, id } from './format';
import { loadGarden, saveGarden, savePhoto } from './storage';
import { C, FONT, s } from './styles';

function GardenApp() {
  const [fontReady, fontError] = useFonts({ [FONT]: require('./assets/fonts/DOSGothic.ttf') });
  const [data, setData] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [today, setToday] = useState(dateKey);
  const [page, setPage] = useState({ name: 'home' });
  const [menu, setMenu] = useState(false);
  const [busy, setBusy] = useState(false);
  const writing = useRef(false);
  const reveal = useRef(new Animated.Value(1)).current;

  async function load() {
    setLoadError(false);
    try {
      setData(await loadGarden());
    } catch {
      setLoadError(true);
    }
  }

  useEffect(() => {
    load();
    const refresh = () => setToday(dateKey());
    const sub = AppState.addEventListener('change', (state) => { if (state === 'active') refresh(); });
    const clock = setInterval(refresh, 30000);
    return () => { sub.remove(); clearInterval(clock); };
  }, []);

  const go = (name, params = {}) => {
    setMenu(false);
    setPage({ name, ...params });
  };
  const back = () => go(page.from ?? 'home');
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (page.name === 'home') return false;
      go(page.from ?? 'home');
      return true;
    });
    return () => sub.remove();
  }, [page.name, page.from]);

  async function update(build, success) {
    if (writing.current) return;
    writing.current = true;
    setBusy(true);
    let copiedPhoto;
    try {
      const result = await build((file) => { copiedPhoto = file; });
      await saveGarden(result);
      setData(result);
      copiedPhoto = null;
      success(result);
    } catch {
      try { if (copiedPhoto?.exists) copiedPhoto.delete(); } catch { /* keep original failure */ }
      Alert.alert('저장하지 못했어요', '잠시 후 다시 시도해주세요.');
    } finally {
      writing.current = false;
      setBusy(false);
    }
  }

  if (loadError) return <SafeAreaView style={[s.safe, s.center]}>
    <Label>기록을 불러오지 못했어요.</Label><Button onPress={load}>다시 시도</Button>
  </SafeAreaView>;
  if ((!fontReady && !fontError) || !data) return <SafeAreaView style={[s.safe, s.center]}>
    <ActivityIndicator color={C.mint} />
  </SafeAreaView>;

  const progress = gardenProgress(data.records);
  const active = data.habits.filter((habit) => !habit.archived);
  const todayRecords = data.records.filter((record) => record.day === today);
  const selectedHabit = data.habits.find((habit) => habit.id === page.id);
  const selectedRecord = data.records.find((record) => record.id === page.id);
  const openRecord = (recordId, from) => go('record', { id: recordId, from });
  const saveEvidence = (habit, note, asset) => {
    const now = new Date();
    const day = dateKey(now);
    setToday(day);
    const existing = data.records.find((record) => record.habitId === habit.id && record.day === day);
    if (existing) { openRecord(existing.id, 'home'); return; }
    update(async (trackFile) => {
      const photo = asset ? await savePhoto(asset, trackFile) : null;
      const record = { id: id(), habitId: habit.id, name: habit.name, day, time: now.toISOString(), note, photo };
      return { ...data, records: [...data.records, record] };
    }, (next) => {
      const after = gardenProgress(next.records);
      const grew = after.stage !== progress.stage || progress.count === 0;
      reveal.setValue(0);
      go('saved', { grew, count: after.count, stage: after.stage });
      Animated.timing(reveal, { toValue: 1, duration: 420, useNativeDriver: true }).start();
    });
  };

  let content;
  switch (page.name) {
    case 'stats': {
      const stat = weeklyStats(data, today);
      content = <>
        <Header title="성장 통계" sub={dateLabel(stat.days[0]) + ' – ' + dateLabel(today)} menu={() => setMenu(true)} />
        <Statistics data={data} progress={progress} today={today} openGarden={(day) => go('completed', { day, from: 'stats' })} />
      </>;
      break;
    }
    case 'history':
      content = <><Header title="습관 기록" sub="날짜별로 남긴 인증을 확인해요." menu={() => setMenu(true)} />
        <History data={data} today={today} openRecord={(recordId) => openRecord(recordId, 'history')} /></>;
      break;
    case 'habits':
      content = <HabitList habits={data.habits} openMenu={() => setMenu(true)}
        editHabit={(habitId) => go('edit', { id: habitId, from: 'habits' })}
        addHabit={() => go('edit', { from: 'habits' })} />;
      break;
    case 'edit':
      content = <HabitForm habit={selectedHabit} back={back} busy={busy} save={(name) => {
        if (data.habits.some((habit) => !habit.archived && habit.id !== selectedHabit?.id && habit.name === name)) {
          Alert.alert('이미 등록된 습관이에요'); return;
        }
        update(() => ({ ...data, habits: selectedHabit ?
          data.habits.map((habit) => habit.id === selectedHabit.id ? { ...habit, name } : habit) :
          [...data.habits, { id: id(), name, started: dateKey() }] }), back);
      }} archive={() => {
        if (selectedHabit.archived && active.some((habit) => habit.name === selectedHabit.name)) {
          Alert.alert('같은 이름의 습관이 사용 중이에요'); return;
        }
        update(() => ({ ...data, habits: data.habits.map((habit) => habit.id === selectedHabit.id ?
          { ...habit, archived: habit.archived ? null : dateKey() } : habit) }), back);
      }} />;
      break;
    case 'evidence':
      content = selectedHabit && <EvidenceForm habit={selectedHabit} back={back} save={saveEvidence} busy={busy} />;
      break;
    case 'record':
      content = selectedRecord && <RecordDetail record={selectedRecord} back={back}
        habitName={data.habits.find((habit) => habit.id === selectedRecord.habitId)?.name} />;
      break;
    case 'saved':
      content = <GardenResult page={page} reveal={reveal} back={back} />;
      break;
    case 'completed':
      content = <GardenDetail day={page.day} back={back} />;
      break;
    default:
      content = <GardenHome today={today} progress={progress} active={active} todayRecords={todayRecords}
        openMenu={() => setMenu(true)} addHabit={() => go('edit')}
        openRecord={(recordId) => openRecord(recordId, 'home')}
        startEvidence={(habitId) => go('evidence', { id: habitId })} />;
  }

  return <SafeAreaView style={s.safe}>
    <StatusBar barStyle="light-content" />
    <ScrollView key={page.name + (page.id ?? '')} keyboardShouldPersistTaps="handled"
      contentContainerStyle={s.content} automaticallyAdjustKeyboardInsets>{content}</ScrollView>
    <Drawer visible={menu} close={() => setMenu(false)} navigate={go} />
  </SafeAreaView>;
}

export default function App() {
  return <SafeAreaProvider><GardenApp /></SafeAreaProvider>;
}
