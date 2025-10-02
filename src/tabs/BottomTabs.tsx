import { COLORS } from '@/lib/constants/constant';
import { ActivityScreen } from '@/screens/Activity';
import { HomeScreen } from '@/screens/Home';
import { ProfileScreen } from '@/screens/Profile';
import { HomeIcon, InfoIcon, TaskDailyIcon, UserSettingsIcon } from '@assets/icons';
import { ButtonAnimated } from '@components/ui/ButtonAnimated';
import { Title } from '@components/ui/Title';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { GestureResponderEvent, PixelRatio, Pressable, StyleSheet, useColorScheme, Vibration, View } from 'react-native';
import { useCopilot } from 'react-native-copilot';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

const Tab = createBottomTabNavigator();
export function BottomTabs() {
  const theme = useColorScheme()
  const { start } = useCopilot();

  return (
    <Tab.Navigator initialRouteName='Home'
      screenOptions={{
        animation: 'none',
        sceneStyle: {
          backgroundColor: theme === 'light' ? COLORS.primary[100] : '#0C101B'
        },
        headerShadowVisible: false,
        tabBarStyle: {
          height: 70,
          padding: 10,
          borderColor: theme === 'light' ? '#fff' : '#1a1c2c',
          backgroundColor: theme === 'light' ? '#fff' : '#1a1c2c',
        },
        tabBarActiveTintColor: theme === 'light' ? COLORS.primary[500] : COLORS.primary[400],
        tabBarInactiveTintColor: theme === 'light' ? COLORS.zinc[500] : COLORS.zinc[300],
        tabBarLabelStyle: {
          marginTop: 7,
          fontSize: 13.5 / PixelRatio.getFontScale(),
          fontFamily: 'arial-rounded-bold'
        },
        tabBarItemStyle: {
          padding: 10
        },
        title: 'StudyApp',
        header: ({ route, navigation }) => {
          const isHome = route.name === 'Home';
          const isActivity = route.name === 'Activity';
          return (
            <View
              style={{
                backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900],
                padding: 15,
                paddingTop: 25,
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
              }}
            >
              <View style={{
                alignItems: 'flex-start',
                backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900],
                height: 460,
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                borderBottomRightRadius: 75,
                borderBottomLeftRadius: 75,
                zIndex: -1
              }} />
              <Title
                weight="extrabold"
                title="StudyApp"
                variant="h1"
                style={{
                  textAlign: 'left',
                  textTransform: 'capitalize',
                  color: theme === 'light' ? COLORS.primary[50] : COLORS.primary[200],
                }}
              />

              {isHome && (
                <ButtonAnimated style={{ marginRight: 10, padding: 5 }} borderRadius={0} backgroundColor="transparent" pressBackgroundColor="transparent" onPress={() => start()}>
                  <InfoIcon color="#fff" size={26} />
                </ButtonAnimated>
              )}

              {isActivity && (
                <ButtonAnimated style={{ marginRight: 10, padding: 5 }} borderRadius={0} backgroundColor="transparent" pressBackgroundColor="transparent" onPress={() => start('summary-activity')}>
                  <InfoIcon color="#fff" size={26} />
                </ButtonAnimated>
              )}
            </View>
          );
        },
        lazy: true
      }}
    >
      <Tab.Screen
        name="Activity"
        component={ActivityScreen}
        options={({ route: { name }, navigation }) => ({
          tabBarButton: ({ children, onPressOut, onPressIn }) => (
            <TabBarButtonComponent
              onPressIn={typeof onPressIn === 'function' ? onPressIn : undefined}
              onPressOut={typeof onPressOut === 'function' ? onPressOut : undefined}
              onPress={() => { navigation.navigate('Activity') }}
              route={name}
              path="Activity"
            >
              {children}
            </TabBarButtonComponent>
          ),
          tabBarLabel: 'Actividad',
          tabBarIcon: ({ color, size, focused }) => {
            return (
              <View style={{ paddingHorizontal: 20, paddingVertical: 6, borderRadius: 15, position: 'relative', overflow: 'hidden' }}>
                <View style={{
                  ...StyleSheet.absoluteFillObject, backgroundColor: focused ? theme === 'light' ? COLORS.primary[100] : COLORS.primary[800] : 'transparent',
                  opacity: theme === 'dark' ? 0.6 : undefined
                }} />
                <TaskDailyIcon color={color} size={String(size)} focused={focused} />
              </View>
            )
          }
        })}
      />
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={({ route: { name }, navigation }) => ({
          tabBarButton: ({ children, onPressOut, onPressIn }) => (
            <TabBarButtonComponent
              onPressIn={typeof onPressIn === 'function' ? onPressIn : undefined}
              onPressOut={typeof onPressOut === 'function' ? onPressOut : undefined}
              onPress={() => navigation.navigate('Home')}
              route={name}
              path="Home"
            >
              {children}
            </TabBarButtonComponent>
          ),
          tabBarLabel: 'Inicio',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={{ paddingHorizontal: 20, paddingVertical: 6, borderRadius: 15, position: 'relative', overflow: 'hidden' }}>
              <View style={{
                ...StyleSheet.absoluteFillObject,
                backgroundColor: focused ? theme === 'light' ? COLORS.primary[100] : COLORS.primary[800] : 'transparent',
                opacity: theme === 'dark' ? 0.6 : undefined,
              }} />
              <HomeIcon color={color} size={String(size)} focused={focused} />
            </View>
          ),
        })}
      />

      <Tab.Screen name="Profile"
        options={({ route: { name }, navigation }) => ({
          tabBarButton: ({ children, onPressOut, onPressIn }) => (
            <TabBarButtonComponent
              onPressIn={typeof onPressIn === 'function' ? onPressIn : undefined}
              onPressOut={typeof onPressOut === 'function' ? onPressOut : undefined}
              onPress={() => { navigation.navigate('Profile') }}
              route={name}
              path="Profile"
            >
              {children}
            </TabBarButtonComponent>
          ),
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={{ paddingHorizontal: 20, paddingVertical: 6, borderRadius: 15, position: 'relative', overflow: 'hidden' }}>
              <View style={{
                ...StyleSheet.absoluteFillObject, backgroundColor: focused ? theme === 'light' ? COLORS.primary[100] : COLORS.primary[800] : 'transparent',
                opacity: theme === 'dark' ? 0.6 : undefined
              }} />
              <UserSettingsIcon color={color} size={String(size)} focused={focused} />
            </View>
          ),
        })}
        component={ProfileScreen} />
    </ Tab.Navigator >
  );
}

function TabBarButtonComponent({ children, onPress, route, path, onPressIn, onPressOut }: { path: string, children: React.ReactNode, onPress: () => void, onPressOut?: (event: GestureResponderEvent) => void, onPressIn?: (event: GestureResponderEvent) => void, route: string }) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[{ width: '100%', height: '100%' }, animatedStyle]}>
      <Pressable
        onPress={onPress}

        onTouchStart={event => {
          onPressIn?.(event);
          scale.value = withTiming(0.95, { duration: 100 });
        }}
        onLongPress={() => { Vibration.vibrate(40); }}

        onTouchEnd={event => {
          onPressOut?.(event);
          scale.value = withTiming(1, { duration: 100 });
        }}

        style={{
          display: 'flex',
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          height: '100%',
        }}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}