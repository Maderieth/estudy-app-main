import { GoogleSignin } from "@react-native-google-signin/google-signin";

export function SignInConfig() {
  GoogleSignin.configure({
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENTID || "998246733973-vfcs2mrmn0rsatvo2782hahnm9ho583e.apps.googleusercontent.com",
    forceCodeForRefreshToken: true,
    offlineAccess: true,
    profileImageSize: 150,
  });
}