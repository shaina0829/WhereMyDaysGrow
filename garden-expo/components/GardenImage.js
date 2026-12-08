import React from 'react';
import { Image, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { s } from '../styles';

const ART = {
  1: require('../assets/garden/day-1.png'),
  3: require('../assets/garden/day-3.png'),
  7: require('../assets/garden/day-7.png'),
  15: require('../assets/garden/day-15.png'),
  30: require('../assets/garden/day-30.png'),
};
export const NAMES = { 1: '첫 새싹', 3: '새 잎', 7: '첫 꽃', 15: '꽃나무', 30: '밤의 정원' };

export function GardenImage({ stage, thumbnail = false }) {
  const { width: windowWidth } = useWindowDimensions();
  const { left, right } = useSafeAreaInsets();
  const width = thumbnail ? 78 : Math.max(1, Math.min(windowWidth - left - right, 550) - 48);
  const height = width * 1024 / 1280;
  return <View style={[s.garden, thumbnail && s.thumbnail, { width, height }]}>
    <Image source={ART[stage]} style={{ width, height }} resizeMode="contain"
      accessibilityLabel={NAMES[stage] + ' 정원'} />
  </View>;
}
