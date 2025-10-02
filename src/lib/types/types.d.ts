declare module '@react-native-community/datetimepicker/src/constants';
import { NavigatorScreenParams } from '@react-navigation/native';
import { TextInputProps, TextStyle, ViewStyle } from 'react-native';

export type InputOutlineProps = TextInputProps & {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
};

export interface HorarioItem {
  start: string;
  end: string;
  materia: string;
  Docente: string;
}

export interface HorariosPorDia {
  [dia: string]: HorarioItem[];
}

export interface timeTypeBlock {
  id: string;
  start: string;
  end: string;
  title: string;
  teacher: string;
}

export type RootStackParamList = {
  Main: NavigatorScreenParams;
  // MyModal: { id?: string };
  // DetailsScheduleDate: { date: string };
  // AddHorario: any;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList { } // ✅ Esto permite que useNavigation tenga tipado global
  }

  export interface TimeSlotType {
    iteracion: number;
    color1: string;
    color2: string;
    TimeData: timeTypeBlock;
  }

  export type userType = {
    email: string
    name: string
    photo: string
    familyName: string
    givenName: string
    id: string
  }

  export type AuthState = {
    isLoading: boolean;
    isSignout: boolean;
    user: userType | null;
  };

  export type AuthAction =
    | { type: 'SIGN_IN'; user: userType | null }
    | { type: 'SIGN_OUT' };

  export type AuthContextType = {
    signIn: (data: any) => Promise<void>;
    signOut: () => Promise<void>;
    state: AuthState;
  };

  export type SelectedItemType = {
    label: string;
    value: string;
  }
}
