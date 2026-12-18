import React, { type PropsWithChildren } from 'react';
import { Image, Pressable, StyleSheet, Text, View, type ImageSourcePropType, type ViewStyle } from 'react-native';

export const glyphs = {
  heart: require('../assets/heart.png'),
  lost: require('../assets/lost.png'),
  info: require('../assets/info.png'),
  sound: require('../assets/sound.png'),
  mute: require('../assets/mute.png'),
  lock: require('../assets/lock.png'),
  check: require('../assets/check.png'),
  cross: require('../assets/cross.png'),
  alert: require('../assets/alert.png'),
  back: require('../assets/back.png'),
  lightning: require('../assets/lightning.png'),
  crown: require('../assets/prize.png'),
  king: require('../assets/king.png'),
  skull: require('../assets/skull.png'),
  lecture: require('../assets/megaphone.png'),
  pay: require('../assets/coin.png'),
  sofa: require('../assets/sofa.png'),
  dish: require('../assets/pan.png'),
  tv: require('../assets/remote.png'),
} satisfies Record<string, ImageSourcePropType>;
type Pic = keyof typeof glyphs;

export function Sprite({ name, size, ratio = 1 }: { name: Pic; size: number; ratio?: number }) {
  return <Image accessible={false} fadeDuration={0} source={glyphs[name]}
    style={{ width: size, height: size / ratio }} resizeMode="contain" />;
}

export const font = { pixel: 'Pixel', bold: 'Russo', normal: 'Golos', medium: 'GolosMedium' };
const ink = '#0c081c';
const button = {
  green: { edge: '#198767', face: '#5ff6ac', shine: '#a2ffcf', text: '#112935' },
  yellow: { edge: '#b65e1c', face: '#ffd255', shine: '#fff5a0', text: '#30173d' },
  purple: { edge: '#42316e', face: '#44316f', shine: '#594384', text: '#ffffff' },
};

function Shape({ color, inset = 0, bottom = 0, cut = 5 }: {
  color: string; inset?: number; bottom?: number; cut?: number;
}) {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { top: inset, right: inset, bottom: inset + bottom, left: inset }]}>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: color, left: cut, right: cut }]} />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: color, top: cut, bottom: cut }]} />
    </View>
  );
}

export function Window({ children, accent = '#8564d1', style }: PropsWithChildren<{ accent?: string; style?: ViewStyle }>) {
  return (
    <View style={[{ padding: 20, paddingBottom: 23, alignItems: 'stretch' }, style]}>
      <Shape color={ink} cut={9} />
      <Shape color="#382662" inset={3} cut={6} />
      <Shape color={accent} inset={3} bottom={4} cut={6} />
      <Shape color="#21183e" inset={6} bottom={4} cut={4} />
      {children}
    </View>
  );
}

type Trigger = { label: string; icon: Pic; onPress: () => void };

export function Key({ label, icon, onPress, tone = 'green', small = false }: Trigger & {
  tone?: keyof typeof button; small?: boolean;
}) {
  const colors = button[tone];
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}>
      {({ pressed }) => (
        <View style={{ paddingTop: pressed ? 7 : 3, paddingBottom: pressed ? 5 : 9, minHeight: small ? 54 : 62 }}>
          <Shape color={ink} />
          <Shape color={tone === 'purple' ? '#705496' : colors.edge} inset={3} cut={3} />
          <View style={[StyleSheet.absoluteFill, { top: pressed ? 7 : 3, bottom: pressed ? 3 : 8, left: 3, right: 3 }]}>
            <Shape color={tone === 'purple' ? '#8970bd' : colors.shine} cut={3} />
            <View style={[StyleSheet.absoluteFill, { top: 3, left: tone === 'purple' ? 2 : 0, right: tone === 'purple' ? 2 : 0, bottom: tone === 'purple' ? 2 : 0 }]}>
              <Shape color={colors.face} cut={3} />
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 11, paddingHorizontal: 14, paddingVertical: 8, flexGrow: 1 }}>
            <Sprite name={icon} size={small ? 17 : 20} />
            <Text style={{ fontFamily: font.bold, color: colors.text, fontSize: small ? 17 : 18, flexShrink: 1, textAlign: 'center', letterSpacing: 0.55 }}>
              {label.toUpperCase()}
            </Text>
          </View>
        </View>
      )}
    </Pressable>
  );
}

function IconKey({ label, icon, onPress }: Trigger) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
      style={({ pressed }) => ({ width: 48, height: 48, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.63 : 1 })}>
      <Shape color="#624e90" inset={3} cut={4} />
      <Shape color="#281e4b" inset={5} bottom={2} cut={3} />
      <Sprite name={icon} size={icon === 'info' ? 17 : 21} />
    </Pressable>
  );
}

type HudProps = { muted: boolean; toggleAudio: () => void; lost: boolean; info: boolean; showInfo: () => void; back?: () => void };

export function Hud({ muted, toggleAudio, lost, info, showInfo, back }: HudProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
      {back && <IconKey icon="back" label={info ? 'Закрыть справку' : 'Вернуться к проверке'} onPress={back} />}
      <View style={{ flexDirection: 'row', gap: 4, alignItems: 'center', paddingLeft: back ? 6 : 2 }}>
        {[1, 2, 3].map(i => <Sprite key={i} name={lost ? 'lost' : 'heart'} size={26} />)}
      </View>
      <View style={{ flex: 1 }} />
      <IconKey icon={muted ? 'mute' : 'sound'} label={muted ? 'Включить звук' : 'Выключить звук'} onPress={toggleAudio} />
      {!info && <IconKey icon="info" label="Справка" onPress={showInfo} />}
    </View>
  );
}

export function Logo({ width }: { width: number }) {
  return (
    <View accessible accessibilityRole="header" accessibilityLabel="Привилегии патриархата" style={{ alignItems: 'center' }}>
      <Image source={require('../assets/title-white.png')} fadeDuration={0} resizeMode="contain"
        style={{ width: width * 0.92, height: width * 0.92 * 14 / 83 }} />
      <Image source={require('../assets/title-gold.png')} fadeDuration={0} resizeMode="contain"
        style={{ width, height: width * 14 / 89, marginTop: -width * 0.012 }} />
    </View>
  );
}

export function Toggle({ active }: { active: boolean }) {
  return (
    <View style={{ width: 46, height: 26, justifyContent: 'center', alignItems: active ? 'flex-end' : 'flex-start', paddingHorizontal: 5 }}>
      <Shape color={active ? '#25a179' : '#665b89'} cut={3} />
      <Shape color={active ? '#16554b' : '#130e29'} inset={2} cut={2} />
      <View style={{ height: 16, width: 16, backgroundColor: active ? '#5ff6ac' : '#ad9dcf', borderTopWidth: 3, borderTopColor: active ? '#bdffde' : '#e2d8ff' }} />
    </View>
  );
}
