import React, { useEffect, useState } from 'react';
import { BackHandler, Image, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Hud } from './arcade';
import { Entry, Message } from './entry';
import Panel from './panel';
import { initial, perks, transition, type Action } from './session';
import { useSound } from './sound';

export default function App() {
  const [loaded, error] = useFonts({
    Pixel: require('../assets/fonts/PressStart2P_400Regular.ttf'),
    Russo: require('../assets/fonts/RussoOne_400Regular.ttf'),
    Golos: require('../assets/fonts/GolosText_400Regular.ttf'),
    GolosMedium: require('../assets/fonts/GolosText_600SemiBold.ttf'),
  });
  return (
    <SafeAreaProvider style={{ backgroundColor: '#100b25' }}>
      <StatusBar style="light" />
      {(loaded || error) && <Game />}
    </SafeAreaProvider>
  );
}

function Game() {
  const [state, setState] = useState(initial);
  const [info, setInfo] = useState(false);
  const audio = useSound();
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const height = window.height - insets.top - insets.bottom;
  const width = Math.min(424, window.width - insets.left - insets.right - (window.width < 355 ? 24 : 36));
  const active = info ? 'info' : state.screen;
  const canGoBack = active !== 'gate';

  function send(action: Action) {
    const next = transition(state, action);
    if (next === state) return;
    setState(next);
    if (action.type === 'decline') audio.play('loss');
    else if (action.type === 'appeal' || next.enabled.length === perks.length) audio.play('win');
    else if (action.type === 'reset' || next.enabled.length < state.enabled.length) audio.play('off');
    else audio.play('on');
  }

  function close() {
    if (info) {
      setInfo(false);
      audio.play('off');
    } else {
      send({ type: 'reset' });
    }
  }

  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!canGoBack) return false;
      if (info) setInfo(false);
      else setState(initial);
      return true;
    });
    return () => listener.remove();
  }, [canGoBack, info]);

  return (
    <View style={{ flex: 1 }}>
      <Image source={require('../assets/sky.png')} fadeDuration={0} resizeMode="stretch" accessible={false}
        style={[StyleSheet.absoluteFill, { width: '100%', height: '100%' }]} />
      <ScrollView key={active} showsVerticalScrollIndicator={false} contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          flexGrow: 1, alignItems: 'center', paddingTop: insets.top + 6, paddingBottom: insets.bottom + 14,
          paddingLeft: insets.left, paddingRight: insets.right,
        }}>
        <View style={{ width, flex: 0, flexGrow: 1 }}>
          <Hud {...audio} lost={state.screen === 'warning'} info={info} back={canGoBack ? close : undefined}
            showInfo={() => { setInfo(true); audio.play('on'); }} />
          <View style={{ flexGrow: 1, justifyContent: 'center', paddingTop: height < 705 ? 6 : 12, paddingBottom: 12 }}>
            {active === 'gate' ? <Entry send={send} width={width} height={height} />
              : active === 'panel' ? <Panel send={send} state={state} compact={height < 825 || width < 350} />
              : <Message screen={active} send={send} close={close} />}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
