import { isErrorWithCode, statusCodes } from "@react-native-google-signin/google-signin";
import Toast from "react-native-toast-message";

export function errorHandler(error: any) {
  if (isErrorWithCode(error)) {
    switch (error.code) {
      case statusCodes.IN_PROGRESS:
        Toast.show({
          type: 'ErrorToast',
          text1: 'Inicio de sesión ya en curso',
          visibilityTime: 2000
        });
        break;
      case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
        Toast.show({
          type: 'ErrorToast',
          text1: 'Servicios de Google Play no disponibles',
          visibilityTime: 2000
        });
        break;
      default:
        Toast.show({
          type: 'ErrorToast',
          text1: 'No se pudo iniciar sesión en estos momentos',
          visibilityTime: 2000
        });
    }
  } else {
    Toast.show({
      type: 'ErrorToast',
      text1: 'No es posible usar esta opción',
      visibilityTime: 2000
    });
  }
}