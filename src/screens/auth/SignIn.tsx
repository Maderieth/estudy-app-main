import { COLORS } from "@/lib/constants/constant";
import { useUserStore } from "@/store/userStore";
import { CheckIcon, GoogleIcon } from "@assets/icons";
import { ButtonAnimated } from "@components/ui/ButtonAnimated";
import { InputText } from "@components/ui/InputText";
import { LabelForm } from "@components/ui/LabelForm";
import { Title } from "@components/ui/Title";
import { SignInConfig } from "@config/GoogleSignIn";
import { errorHandler } from "@helpers/AuthErrors";
import { saveUserToStorage } from "@helpers/storage";
import {
  GoogleSignin,
  isSuccessResponse
} from "@react-native-google-signin/google-signin";
import { useNavigation } from "@react-navigation/native";
import bcrypt from "bcryptjs";
import { LinearGradient } from "expo-linear-gradient";
import { useSQLiteContext } from "expo-sqlite";
import { StatusBar as StatBar } from "expo-status-bar";
import { useState } from "react";
import { Image, Pressable, StatusBar, StyleSheet, useColorScheme, View } from "react-native";
import { AdvancedCheckbox } from "react-native-advanced-checkbox";
import Toast from "react-native-toast-message";

export function SignInScreen() {
  const theme = useColorScheme()
  const db = useSQLiteContext();
  const { addUser, fetchUser, fetchUserByEmail, getUser } = useUserStore();
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loading, setLoading] = useState(false)
  const [visible, setVisible] = useState(false)
  const [errores, setErrores] = useState({
    email: false,
    password: false
  });

  const estaDeshabilitado = Object.values(errores).some(e => e);

  const signIn = async () => {
    try {
      SignInConfig()
    } catch (e) {
      console.error('Error al configurar GoogleSignIn ->', e)
    }
    try {

      setIsLoading(true);
      await GoogleSignin.hasPlayServices()
      const response = await GoogleSignin.signIn();
      if (isSuccessResponse(response)) {
        const { email, familyName, givenName, id, name, photo } = response.data.user;
        const data = await fetchUser(db, id)
        if (data) {
          await saveUserToStorage(data)

        } else {
          addUser(db, {
            email,
            id,
            family_name: familyName as string,
            given_name: givenName as string,
            name: name as string,
            photo: photo as string
          })
          await saveUserToStorage({
            email,
            id,
            familyName: familyName as string,
            givenName: givenName as string,
            name: name as string,
            photo: photo as string
          })
        }
        await getUser()
        Toast.show({
          type: 'SuccessToast',
          text1: 'Bienvenido ' + response.data.user.name,
          visibilityTime: 2000
        });
        setIsLoading(false);
      } else {
        Toast.show({
          type: 'InfoToast',
          text1: 'Se canceló el inicio de sesión',
          visibilityTime: 2000
        });
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      console.error('El Error va mas lejos de lo que se cree ->\n\n\n', error)
      errorHandler(error)
    }
  };

  const Login = async () => {
    setLoading(true)
    setIsLoading(true)
    const dt = await fetchUserByEmail(db, email)
    if (!dt) {
      Toast.show({
        type: 'ErrorToast',
        text1: 'El usuario no existe',
        visibilityTime: 2000
      });
      setLoading(false)
      setIsLoading(false)
      return;
    }
    const hash = await bcrypt.compare(password, dt.password as string)

    if (hash) {
      await saveUserToStorage({
        email: dt.email,
        id: dt.id,
        familyName: dt.family_name as string,
        givenName: dt.given_name as string,
        name: dt.name as string,
        photo: dt.photo as string
      })
      await getUser()
    } else {
      Toast.show({
        type: 'ErrorToast',
        text1: 'La contraseña es incorrecta',
        visibilityTime: 2000
      });
    }
    setLoading(false)
    setIsLoading(false)
  }

  return (
    <View style={{ padding: 30, paddingVertical: 10, gap: 33, flex: 1 }}>
      <StatBar style="light" />
      <StatusBar backgroundColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]} />
      <View style={{ position: 'relative', gap: 20, marginTop: -10, }} >
        <View
          style={{
            flexDirection: 'column',
            width: '100%',
            gap: 25,
            alignItems: 'center'
          }}>
          <View
            style={{
              top: -7,
              inset: '50%',
              transform: [
                { translateX: -77 },
              ],
              height: 154,
              backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c',
              opacity: 0.4,
              width: 154,
              borderRadius: 99,
              position: 'absolute',
              zIndex: 1
            }}
          />
          <View style={{
            marginHorizontal: 'auto',
            height: 140,
            width: 140,
            backgroundColor: theme === 'light' ? COLORS.primary[50] : '#1a1c2c',
            borderRadius: 99,
            position: 'relative',
            zIndex: 2,
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Image
              style={{
                height: 130,
                width: 130,
              }}
              source={require('../../../assets/splash-icon.png')}
            />
          </View>
          <View
            style={{ position: 'relative', zIndex: 4, flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <View style={{ width: '90%', alignItems: 'center', position: 'relative' }}>
              <Title title="Bienvenido a StudyApp"
                variant="h3"
                style={{
                  color: theme === 'light' ? '#000' : COLORS.zinc[100],
                  textAlign: 'center',
                  marginBottom: 5
                }} weight='bold'
              />
              <Title title="Inicia sesión para gestionar tu horario, actividades y recordatorios. ¡Organiza tu vida estudiantil de manera eficiente!"
                variant="md"
                style={{
                  color: theme === 'light' ? COLORS.zinc[50] : COLORS.zinc[300],
                  textAlign: 'center'
                }} weight='bold'
              />
            </View>
          </View>
        </View>
      </View>
      <View style={FormStyle.form} >
        <View>
          <LabelForm title="Correo electrónico" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
          <InputText
            isRequired
            value={email}
            onChangeText={setEmail}
            validators={[
              (text) => !text.includes('@') ? 'Ingrese un correo válido' : null,
            ]}
            onErrorChange={(err) => setErrores(prev => ({ ...prev, email: err }))}
          />
        </View>
        <View>
          <LabelForm title="Contraseña" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
          <InputText
            isRequired
            isSecure={!visible}
            value={password}
            onChangeText={setPassword}
            onErrorChange={(err) => setErrores(prev => ({ ...prev, password: err }))}
          />
        </View>
        <AdvancedCheckbox
          value={visible}
          onValueChange={async (check) => { (typeof check === "boolean") && setVisible(check) }}
          animationType="bounce"
          label={'Mostrar contraseña'}
          labelStyle={{
            fontSize: 15,
            color: visible ? (theme === 'light' ? COLORS.primary[600] : COLORS.primary[400]) : (theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[400]),
            fontFamily: 'arial-rounded-bold',
          }}
          checkedColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[400]}
          uncheckedColor={theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[400]}
          size={18}
          containerStyle={{ marginTop: 0 }}
          checkBoxStyle={{ borderRadius: 7 }}
          checkMarkContent={<CheckIcon color={visible ? "#fff" : 'transparent'} size={13} />}
        />
        <View style={{
          flexDirection: 'column',
          gap: 10,
        }}>
          <ButtonAnimated
            opacity={0.7}
            disabled={loading || estaDeshabilitado}
            backgroundColor={theme === 'light' ? COLORS.zinc[300] : COLORS.zinc[600]}
            style={{
              marginTop: 25,
              paddingVertical: 15,
              paddingHorizontal: 13,
              borderRadius: 15,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: '#000',
              shadowOffset: {
                width: 0,
                height: 0
              },
              shadowOpacity: 0.8,
              shadowRadius: 10,
              elevation: 3,
            }}
            pressBackgroundColor={theme === 'light' ? COLORS.zinc[400] : COLORS.zinc[800]}
            onPress={Login} >
            <LinearGradient
              colors={[
                theme === 'light' ? COLORS.primary[600] : COLORS.primary[700],
                theme === 'light' ? COLORS.primary[900] : COLORS.primary[950],
              ]}
              style={{ ...StyleSheet.absoluteFillObject }}
            />
            <View style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <Title title={loading ? 'Iniciando sesión...' : "Iniciar sesión"} variant="h6" style={{ color: '#fff' }} weight='bold' />
            </View>

          </ButtonAnimated>
          <Title weight="normal" title="- O -" variant="xs-5" style={{ textAlign: 'center', color: theme === 'light' ? '#000' : COLORS.zinc[200] }} />

          <ButtonAnimated
            disabled={isLoading}
            backgroundColor={theme === 'light' ? COLORS.zinc[300] : COLORS.zinc[600]}
            style={{
              flexDirection: 'row',
              marginBottom: 10,
              gap: 20,
              paddingVertical: 10,
              paddingHorizontal: 13,
              borderRadius: 15,
              alignItems: 'center',
              justifyContent: 'center', boxShadow: [{ offsetX: 0, offsetY: 1, color: theme === 'light' ? '#000' : '#fff', blurRadius: 3, spreadDistance: 0 }],
            }}
            pressBackgroundColor={theme === 'light' ? COLORS.zinc[400] : COLORS.zinc[800]}
            onPress={signIn} >
            <GoogleIcon size={24} />
            <Title title="Continuar con Google" variant="h6" style={{ color: '#fff' }} />
          </ButtonAnimated>

          <View style={{ flexDirection: 'row', gap: 5, marginTop: 3 }}>
            <Title title="¿Aún no tienes cuenta?" variant="sm-5" style={{ color: theme === 'light' ? '#000' : COLORS.zinc[200] }} weight='bold' />
            <Pressable style={{ padding: 0, margin: 0 }} onPress={() => navigation.navigate('SignUp')}>
              <Title title="Regístrate aquí." variant="sm-5" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300] }} weight='bold' />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}
const FormStyle = StyleSheet.create({
  form: {
    display: 'flex',
    width: '100%',
    gap: '4%',
    rowGap: 0,
    flexDirection: 'column',
    zIndex: 10,
    paddingHorizontal: 10
  },
  input: {
    display: 'flex',
    alignItems: 'center',
    height: 48,
    overflow: 'hidden',
    fontFamily: 'arial-rounded',
    marginBottom: 10,
    borderWidth: 1.3,
    borderRadius: 10,
    shadowRadius: 10,
    elevation: 2.5,
  },
  buttonIconTime: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: [{ translateY: `-${40}%` }],
  }
})