import { USER_SESSION } from '@const/constant';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import * as SecureStore from 'expo-secure-store';

export const saveUserToStorage = async (user: any) => {
  await SecureStore.setItemAsync(USER_SESSION, JSON.stringify(user));
};

export const getUserFromStorage = async () => {
  const userString = await SecureStore.getItemAsync(USER_SESSION);
  const user = userString ? JSON.parse(userString) as userType : null;
  return user?.id as string
};

export const removeUserFromStorage = async () => {
  await SecureStore.deleteItemAsync(USER_SESSION);
  await GoogleSignin.signOut()
};
