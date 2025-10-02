import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { Navigation } from '@/navigation/Navigation';
import SplashFallback from '@components/SplashFallback';
import { Title } from '@components/ui/Title';
import { tursoOptions } from '@config/config';
import { toastConfig } from '@config/toastConfig';
import { COLORS, DB_NAME, TitleStep, VIBRATION } from '@const/constant';
import { useInitializeTheme } from '@hooks/useInitializeTheme';
import { EventBus } from '@lib/EventBus';
import { useNetworkState } from 'expo-network';
import * as Notifications from 'expo-notifications';
import * as AsyncStorage from 'expo-secure-store';
import { SQLiteProvider, useSQLiteContext, } from 'expo-sqlite';
import { Suspense, useEffect, useRef } from 'react';
import { Platform, Pressable, useColorScheme, View } from 'react-native';
import { CopilotProvider, useCopilot } from 'react-native-copilot';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { InitializeDB } from './database';
import { useActivityStore } from './store/activityStore';
import { useReminderStore } from './store/reminderStore';

function App() {
  const db = useSQLiteContext();
  const { updateActivityStatusById } = useActivityStore()
  const { updateReminderCheckByIdNotify } = useReminderStore()
  const ready = useInitializeTheme();
  const { isConnected } = useNetworkState();
  const hasShownToast = useRef(false);

  useEffect(() => {
    if (!isConnected && !hasShownToast.current) {
      Toast.show({
        type: 'NotWifi',
        text1: 'No tienes acceso a internet',
        visibilityTime: 2000,
      });
      hasShownToast.current = true;
    }

    if (isConnected) {
      // Resetear si vuelve la conexión
      hasShownToast.current = false;
    }
  }, [isConnected]);


  Notifications.setNotificationHandler({
    handleNotification: async (notification) => {
      const id = notification.request.identifier;
      // const result = await updateActivityStatusById(db, id)

      const rest = updateReminderCheckByIdNotify(db, id)
      if (rest.changes !== 0) { EventBus.emit('updatedReminder'); }

      return {
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      };
    },
  });

  useEffect(() => {
    const setupNotifications = async () => {
      const { status } = await Notifications.requestPermissionsAsync();

      if (status !== 'granted') {
        Toast.show({
          type: 'InfoToast',
          text1: 'No se otorgaron permisos para notificaciones.',
          text2: 'Actívalos desde ajustes si deseas recibir alertas.',
          visibilityTime: 2000,
        });
        return;
      }
      const vibrateResponse = await AsyncStorage.getItemAsync(VIBRATION);
      const vibration = JSON.parse(vibrateResponse || 'true');

      // Canal solo para Android
      if (Platform.OS === 'android') {

        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: vibration.value as Array<number>,
          lightColor: COLORS.primary[600],
        });
      }
    };

    setupNotifications();
  }, []);


  if (!ready) return <SplashFallback />;

  return (
    <Navigation />
  );
}

const TooltipComponent = () => {
  const { stop,
    isFirstStep,
    isLastStep,
    goToNext,
    goToPrev,
    currentStep,
  } = useCopilot();

  return (
    <>
      <Title variant='md' weight='bold' style={{ marginBottom: 2 }} title={TitleStep(currentStep?.name)} />
      <Title variant='sm' weight='normal' title={currentStep?.text as string} />
      <View style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 5, flexDirection: 'row', justifyContent: 'flex-end' }}>
        {(isFirstStep || currentStep?.name === 'summary-activity') && (
          <Pressable style={{ padding: 8 }} onPress={stop}>
            <Title style={{ color: COLORS.red[700], opacity: 0.8 }} variant='xs-5' weight='bold' title='Saltar' />
          </Pressable>
        )}
        {(!isFirstStep && !(currentStep?.name === 'summary-activity')) && (
          <Pressable style={{ padding: 8 }} onPress={goToPrev}>
            <Title style={{ color: COLORS.red[700], opacity: 0.8 }} variant='xs-5' weight='bold' title='Anterior' />
          </Pressable>
        )}
        {(!isLastStep && !(currentStep?.name === 'reminder-list')) && (
          <Pressable style={{ padding: 8 }} onPress={goToNext}>
            <Title style={{ color: COLORS.primary[600] }} variant='xs-5' weight='bold' title='Siguiente' />
          </Pressable>
        )}
        {(isLastStep || currentStep?.name === 'reminder-list') && (
          <Pressable style={{ padding: 8 }} onPress={stop}>
            <Title style={{ color: COLORS.red[700] }} variant='xs-5' weight='bold' title='Finalizar' />
          </Pressable>
        )}
      </View>
    </>
  )
};

const StepNumberComponent = () => (<></>)

export function Root() {
  const theme = useColorScheme();

  return (
    <GestureHandlerRootView >
      <Suspense fallback={<SplashFallback />}>
        <SQLiteProvider databaseName={DB_NAME}
          options={{
            libSQLOptions: {
              url: tursoOptions.url,
              authToken: tursoOptions.authToken
            },
          }}
          onInit={InitializeDB}
          useSuspense={true}
        >
          <CopilotProvider
            verticalOffset={-30}
            tooltipComponent={TooltipComponent}
            labels={{ finish: 'Finalizar', next: 'Siguiente', previous: 'Anterior', skip: 'Saltar' }}
            stopOnOutsideClick
            backdropColor='rgba(0,0,0,0.5)'
            androidStatusBarVisible
            stepNumberComponent={StepNumberComponent}
            arrowColor={theme === 'light' ? COLORS.primary[100] : '#1a1c2c'}
            tooltipStyle={{
              backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c',
              borderRadius: 10,
              padding: 12,
              flexDirection: 'column',
              gap: 3
            }}>
            <SafeAreaProvider>
              <SafeAreaView style={{ flex: 1 }}>
                <App />
              </SafeAreaView>
            </SafeAreaProvider>
          </CopilotProvider>
          <Toast config={toastConfig} />
        </SQLiteProvider>
      </Suspense>
    </GestureHandlerRootView >
  )
}