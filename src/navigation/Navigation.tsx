import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { StackTabs } from '@tab/StackNavigation';
import { useEffect } from 'react';
import { BackHandler } from 'react-native';

export const Navigation = () => {
  const navigationRef = useNavigationContainerRef();

  useEffect(() => {
    const backAction = () => {
      const currentRoute = navigationRef.getCurrentRoute()?.name;
      if (currentRoute === 'Home') {
        BackHandler.exitApp();
      } else {
        navigationRef.goBack();
      }
      return true;
    };

    const subscription = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => subscription.remove();
  }, [navigationRef]);

  return (
    <NavigationContainer ref={navigationRef}>
      <StackTabs />
    </NavigationContainer>
  );
};
