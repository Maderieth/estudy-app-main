import { COLORS } from '@/lib/constants/constant';
import { useUserStore } from '@/store/userStore';
import { ArrowLeftIcon } from '@assets/icons';
import SplashFallback from '@components/SplashFallback';
import { Title } from '@components/ui/Title';
import { CardStyleInterpolators, createStackNavigator } from '@react-navigation/stack';
import { AddHorario } from '@screens/Modals/AddHorario';
import { Details } from '@screens/Modals/DetailsSchedule';
import { DetailsDateSchedule } from '@screens/Modals/DetailsScheduleDate';
import { SignInScreen } from '@screens/auth/SignIn';
import { SignUpScreen } from '@screens/auth/SignUp';
import { useEffect, useState } from 'react';
import { Pressable, useColorScheme, View } from 'react-native';
import { BottomTabs } from './BottomTabs';

const Stack = createStackNavigator();

export function StackTabs() {
  const theme = useColorScheme();
  const { getUser, user: usr } = useUserStore()
  const [user, setUser] = useState('')
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const id = await getUser();
        setUser(id); // Puede ser null o string
      } catch (err) {
        console.error('Error obteniendo usuario:', err);
      } finally {
        setLoad(true); // Importante: se carga la pantalla sin importar si hay usuario
      }
    };

    fetchUser();
  }, [usr]);

  if (!load) return <SplashFallback />;

  return (
    <Stack.Navigator>
      <Stack.Group>
        {
          user ?
            <Stack.Screen
              name="Main"
              component={BottomTabs}
              options={{ headerShown: false, animation: 'slide_from_right', presentation: 'transparentModal', }}
            /> :
            (<>
              <Stack.Screen
                name="SignIn"
                component={SignInScreen}
                options={{
                  header({ navigation, options, route }) {
                    return (
                      <View
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900],
                          paddingHorizontal: 10,
                          paddingVertical: 20,
                          paddingTop: 60,
                          gap: 10
                        }}>
                        <View style={{
                          alignItems: 'flex-start',
                          backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900],
                          height: 440,
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          borderBottomRightRadius: 70,
                          borderBottomLeftRadius: 70,
                          zIndex: 1
                        }} />
                      </View>
                    )
                  },
                  headerShown: true,
                  cardStyle: {
                    backgroundColor: theme === 'light' ? COLORS.primary[100] : '#0C101B'
                  },
                  animation: 'slide_from_right',
                  presentation: 'transparentModal',
                }}
              />
              <Stack.Screen
                name="SignUp"
                component={SignUpScreen}
                options={{
                  header() {
                    return (
                      <View
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900],
                          paddingHorizontal: 10,
                          paddingVertical: 20,
                          paddingTop: 60,
                          gap: 10
                        }}>
                        <View style={{
                          alignItems: 'flex-start',
                          backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900],
                          height: 440,
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          borderBottomRightRadius: 70,
                          borderBottomLeftRadius: 70,
                          zIndex: 1
                        }} />
                      </View>
                    )
                  },
                  headerShown: true,
                  cardStyle: {
                    backgroundColor: theme === 'light' ? COLORS.primary[100] : '#0C101B'
                  },
                  animation: 'slide_from_right',
                  presentation: 'transparentModal',
                }}
              />
            </>)
        }

      </Stack.Group>

      {/* Grupo de pantallas modales */}
      <Stack.Group screenOptions={{
        cardStyle: { backgroundColor: theme === 'light' ? COLORS.primary[100] : '#0C101B' },
        presentation: 'modal',
        header({ navigation, options }) {
          return (
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900],
                paddingVertical: 20,
                paddingHorizontal: 10,
                paddingTop: 25,
                gap: 10
              }}>
              <Pressable style={{ zIndex: 2 }} onPress={() => navigation.goBack()}>
                <ArrowLeftIcon size='35' color={theme === 'light' ? COLORS.primary[50] : COLORS.primary[200]} />
              </Pressable>
              <View style={{
                alignItems: 'flex-start',
                backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900],
                height: 440,
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                borderBottomRightRadius: 70,
                borderBottomLeftRadius: 70,
                zIndex: 1
              }} />
              <Title weight='bold' title={options.title ? options.title.toString() : 'No sé'} variant="h3/5" style={{ color: theme === 'light' ? COLORS.primary[50] : COLORS.primary[200], zIndex: 5 }} />
            </View>
          )
        },
      }}>
        <Stack.Screen
          name="DetailSchedule"
          component={Details}
          options={{
            headerShown: true,
            title: 'Descripcion de la materia',
            animation: 'slide_from_right',
            presentation: 'transparentModal'
          }}
        />
        <Stack.Screen
          name="AddHorario"
          component={AddHorario}
          options={{
            headerShown: true,
            cardStyle: {
              backgroundColor: theme === 'light' ? COLORS.primary[100] : '#0C101B'
            },
            cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
            presentation: 'transparentModal',
            title: 'Agenda de clases'
          }}
        />
        <Stack.Screen
          name="DetailsScheduleDate"
          component={DetailsDateSchedule}
          options={{
            headerShown: true,
            cardStyle: {
              backgroundColor: theme === 'light' ? COLORS.primary[100] : '#0C101B'
            },
            animation: 'slide_from_right',
            presentation: 'transparentModal',
            title: 'No sé'
          }}
        />
      </Stack.Group>
    </Stack.Navigator>
  );
}
