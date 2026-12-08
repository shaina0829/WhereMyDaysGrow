import React, { useEffect, useRef } from 'react';
import { Animated, Modal, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Label } from './ui';
import { C, s } from '../styles';

const MENU = [['stats', '성장 통계'], ['history', '습관 기록'], ['habits', '습관 관리']];

export function Drawer({ visible, close, navigate }) {
  const { width } = useWindowDimensions();
  const panelWidth = Math.min(width * 0.8, 310);
  const offset = useRef(new Animated.Value(panelWidth)).current;
  useEffect(() => {
    offset.setValue(panelWidth);
    if (!visible) return;
    const animation = Animated.timing(offset, { toValue: 0, duration: 220, useNativeDriver: true });
    animation.start();
    return () => animation.stop();
  }, [offset, panelWidth, visible]);
  return <Modal visible={visible} onRequestClose={close} transparent animationType="none">
    <View style={s.overlay}>
      <Pressable accessibilityLabel="메뉴 닫기" onPress={close} style={StyleSheet.absoluteFill} />
      <Animated.View style={{ width: panelWidth, transform: [{ translateX: offset }] }}>
        <SafeAreaView style={s.drawer}>
          <Button onPress={close}>닫기</Button>
          <Label size={27}>메뉴</Label>
          {[['home', '오늘의 정원'], ...MENU].map(([page, title], index) =>
            <Pressable accessibilityRole="button" key={page} style={s.row} onPress={() => navigate(page)}>
              <Label color={C.mint}>{String(index).padStart(2, '0')}</Label>
              <Label style={s.flex}>{title}</Label>
              <Label color={C.gold}>›</Label>
            </Pressable>)}
        </SafeAreaView>
      </Animated.View>
    </View>
  </Modal>;
}
