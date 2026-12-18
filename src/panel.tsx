import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { font, Key, Sprite, Toggle, Window } from './arcade';
import { perks, type Action, type Session } from './session';

export default function Panel({ state, send, compact }: {
  state: Session; send: (action: Action) => void; compact: boolean;
}) {
  const total = state.enabled.length;
  const full = total === perks.length;
  return (
    <View style={{ gap: compact ? 10 : 15 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <Text accessibilityRole="header" style={{ fontFamily: font.bold, color: '#ffdf59', flexShrink: 1, fontSize: compact ? 24 : 28 }}>
          Привилегии
        </Text>
        <Text style={{ color: full ? '#62ffb7' : '#efe6ff', fontFamily: font.pixel, fontSize: 15 }}>{total}/{perks.length}</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 5 }}>
        {perks.map((item, i) => <View key={item.id} style={{ flex: 1, height: 7, backgroundColor: i < total ? '#57f9b1' : '#51407c' }} />)}
      </View>
      <Window accent={full ? '#ffdc52' : '#8763d5'}
        style={{ minHeight: compact ? 107 : 115, flexDirection: 'row', alignItems: 'center', gap: 10, padding: 15, paddingBottom: 19 }}>
        <Sprite name={full ? 'crown' : 'king'} size={compact ? 68 : 79} ratio={full ? 1.2 : 1.5} />
        <Text accessibilityLiveRegion="polite" style={{ flex: 1, fontFamily: font.medium, fontSize: 15, lineHeight: 20, color: '#f3edff' }}>
          {state.message}
        </Text>
      </Window>
      <View style={{ gap: 7 }}>
        {perks.map(({ id, title, detail }) => {
          const active = state.enabled.includes(id);
          return (
            <Pressable key={id} onPress={() => send({ type: 'toggle', id })}
              accessibilityRole="switch" accessibilityLabel={title} aria-checked={active}
              accessibilityHint={detail} style={({ pressed }) => ({
                flexDirection: 'row', alignItems: 'center', paddingHorizontal: compact ? 10 : 13,
                paddingVertical: compact ? 9 : 12, minHeight: compact ? 64 : 74, gap: compact ? 9 : 12,
                borderWidth: 2, borderColor: active ? '#359a88' : '#48386c',
                backgroundColor: pressed ? '#473467' : active ? '#173539' : '#21183e', borderRadius: 6,
              })}>
              <Sprite name={id} size={compact ? 31 : 36} />
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={{ color: active ? '#a1ffda' : '#fff', fontFamily: font.bold, fontSize: compact ? 15 : 16 }}>{title}</Text>
                <Text style={{ color: active ? '#bdded9' : '#c5b7e1', fontFamily: font.normal, fontSize: 13, lineHeight: 17 }}>{detail}</Text>
              </View>
              <Toggle active={active} />
            </Pressable>
          );
        })}
      </View>
      <Key icon={full ? 'cross' : 'lightning'} label={full ? 'Выключить всё' : 'Включить всё'}
        tone={full ? 'purple' : 'yellow'} onPress={() => send({ type: 'all' })} />
    </View>
  );
}
