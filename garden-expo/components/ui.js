import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { C, s } from '../styles';

export function Label({ children, size = 16, color = C.text, style }) {
  return <Text style={[s.text, { color, fontSize: size, lineHeight: Math.ceil(size * 1.32) }, style]}>{children}</Text>;
}

export function Button({ children, onPress, primary = false, disabled = false, style }) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
    style={({ pressed }) => [s.button, primary && s.primary, style, (pressed || disabled) && s.dimmed]}>
    <Label color={primary ? C.bg : C.gold}>{children}</Label>
  </Pressable>;
}

export function Card({ children, style }) {
  return <View style={[s.card, style]}>{children}</View>;
}

export function Header({ title, sub, menu, back, home }) {
  return <>
    {back && <Pressable onPress={back} accessibilityRole="button" style={s.back}>
      <Label color={C.gold} size={14}>‹  돌아가기</Label>
    </Pressable>}
    <View style={s.header}>
      <View style={s.flex}>
        {home && <Label color={C.gold} size={14}>{sub}</Label>}
        <Label size={home ? 25 : 28}>{title}</Label>
        {!home && sub && <Label color={C.sub} size={14}>{sub}</Label>}
      </View>
      {menu && <Pressable accessibilityLabel="사이드 메뉴 열기" accessibilityRole="button"
        onPress={menu} style={s.menuButton}>
        <View style={s.hamburger} /><View style={s.hamburger} /><View style={s.hamburger} />
      </Pressable>}
    </View>
  </>;
}
