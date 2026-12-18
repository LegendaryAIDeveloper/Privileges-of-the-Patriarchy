import React from 'react';
import { Text, View } from 'react-native';
import { font, Key, Logo, Sprite, Window } from './arcade';
import type { Action, Screen } from './session';

type SceneProps = { send: (action: Action) => void; width: number; height: number };

export function Entry({ send, width, height }: SceneProps) {
  const small = height < 705;
  const size = Math.min(width * 0.96, Math.max(166, (height - 512) * 1.21));
  const logo = Math.min(width + 6, Math.max(278, height * 0.48));
  return (
    <View style={{ alignItems: 'stretch', gap: small ? 13 : 20 }}>
      <View style={{ alignItems: 'center', gap: 3 }}>
        <Sprite name="king" size={size} ratio={1.5} />
        <Logo width={logo} />
      </View>
      <Window style={{ gap: small ? 12 : 17, paddingTop: small ? 19 : 24 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 9 }}>
          <Sprite name="lock" size={16} />
          <Text style={{ fontFamily: font.pixel, color: '#ccb4ff', textAlign: 'center', fontSize: width < 320 ? 9 : 10.5, lineHeight: 17, flexShrink: 1 }}>
            ПРОВЕРКА ДОСТУПА
          </Text>
        </View>
        <Text accessibilityRole="header" style={{ fontFamily: font.bold, color: '#fff', fontSize: width < 330 ? 21 : 23, textAlign: 'center', lineHeight: 29 }}>
          Ты белый цисгендерный мужчина?
        </Text>
        <View style={{ gap: 6 }}>
          <Key icon="check" label="Да, подтверждаю" onPress={() => send({ type: 'confirm' })} />
          <Key icon="cross" label="Нет" tone="purple" small onPress={() => send({ type: 'decline' })} />
        </View>
      </Window>
      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2 }}>
        <Sprite name="alert" size={17} />
        <Text style={{ color: '#c9bede', fontFamily: font.medium, fontSize: 14, flexShrink: 1, textAlign: 'center' }}>
          За ложный ответ — <Text style={{ color: '#ffda69' }}>бан в Real Life</Text>
        </Text>
      </View>
    </View>
  );
}

export function Message({ screen, send, close }: {
  screen: Exclude<Screen, 'gate' | 'panel'> | 'info'; send: SceneProps['send']; close: () => void;
}) {
  const warning = screen === 'warning';
  const info = screen === 'info';
  const accent = warning ? '#ff6b87' : info ? '#ffde65' : '#5ff6ac';
  return (
    <View style={{ alignItems: 'center', gap: 22 }}>
      <Sprite name={warning ? 'skull' : 'crown'} size={warning ? 143 : 112} ratio={1.15} />
      <Text accessibilityRole="header" style={{ textAlign: 'center', color: accent, fontFamily: font.pixel, fontSize: 21, lineHeight: 32 }}>
        {warning ? 'ДОСТУП ЗАКРЫТ' : info ? 'СПРАВКА' : 'БАН ОТМЕНЁН'}
      </Text>
      <Window accent={accent} style={{ width: '100%', gap: 18, paddingTop: 26 }}>
        <Text style={{ fontFamily: font.bold, textAlign: 'center', color: '#fff', fontSize: 23, lineHeight: 30 }}>
          {warning ? <>Тебе грозит{'\n'}<Text style={{ color: accent }}>бан в Real Life</Text>{'\n'}на 999 лет!</>
            : info ? 'Привилегии патриархата' : 'Апелляция принята!'}
        </Text>
        <Text style={{ fontFamily: font.normal, textAlign: 'center', color: '#e4d9fc', fontSize: 17, lineHeight: 24 }}>
          {warning ? 'Модератор уже выехал. Просит скинуть на бензин.'
            : info ? 'Это пародия. Подтверди роль, чтобы открыть панель. Включи все пять привилегий и узнай, что скажет совет отцов.'
              : 'Модератор не нашёл Real Life в списке серверов. Можешь жить дальше.'}
        </Text>
        {info && (
          <Text style={{ fontFamily: font.normal, textAlign: 'center', color: '#cfc0ef', fontSize: 15, lineHeight: 22 }}>
            Баны и бонусы вымышлены. Ответы никуда не отправляются. При выходе из панели всё сбрасывается.
          </Text>
        )}
        {warning ? (
          <View style={{ gap: 6 }}>
            <Key tone="yellow" icon="lightning" label="Подать апелляцию" onPress={() => send({ type: 'appeal' })} />
            <Key tone="purple" small icon="back" label="Ответить заново" onPress={close} />
          </View>
        ) : <Key icon="check" label={info ? 'Всё понятно' : 'К проверке'} onPress={close} />}
      </Window>
    </View>
  );
}
