import { COLORS } from "@/lib/constants/constant";
import { useUserStore } from "@/store/userStore";
import { CheckIcon } from "@assets/icons";
import { ButtonAnimated } from "@components/ui/ButtonAnimated";
import { InputText } from "@components/ui/InputText";
import { LabelForm } from "@components/ui/LabelForm";
import { Title } from "@components/ui/Title";
import { useNavigation } from "@react-navigation/native";
import bcrypt from "bcryptjs";
import { LinearGradient } from "expo-linear-gradient";
import { useSQLiteContext } from "expo-sqlite";
import { StatusBar as StatBar } from "expo-status-bar";
import { useState } from "react";
import { Image, Pressable, StatusBar, StyleSheet, useColorScheme, View } from "react-native";
import { AdvancedCheckbox } from "react-native-advanced-checkbox";
import Toast from "react-native-toast-message";
import uuid from 'react-native-uuid';

export function SignUpScreen() {
  const db = useSQLiteContext()
  const { addUser, fetchUserByEmail } = useUserStore()
  const theme = useColorScheme()
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConf, setPasswordConf] = useState('');
  const [loading, setLoading] = useState(false)
  const [visible, setVisible] = useState(false)
  const [errores, setErrores] = useState({
    email: false,
    password: false,
    confirm: false
  });

  const estaDeshabilitado = Object.values(errores).some(e => e);

  const handleSendUserCreate = async () => {
    setLoading(true)
    const dt = await fetchUserByEmail(db, email)

    if (dt) {
      Toast.show({
        type: 'ErrorToast',
        text1: 'Ya existe un usuario con ese correo electrónico',
        visibilityTime: 2000
      });
      setLoading(false)
      return;
    }

    try {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(password, salt)
      const id = uuid.v4()

      addUser(db, { id, password: hash, email })

      setLoading(false)
      Toast.show({
        type: 'SuccessToast',
        text1: 'Se ha registrado con éxito',
        visibilityTime: 2000
      });

      navigation.goBack()
    } catch (error) {
      console.error('Error al hashear:', error);
    }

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
                { translateX: -77 },  // mueve hacia izquierda la mitad del ancho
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
              <Title title="Únete a StudyApp"
                variant="h3"
                style={{
                  color: theme === 'light' ? '#000' : COLORS.zinc[100],
                  textAlign: 'center',
                  marginBottom: 5
                }}
              />
              <Title title="Crea tu cuenta para organizar tu horario de clases, registrar actividades y recibir recordatorios para tus deberes. ¡Mantente al día con tus estudios!"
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
      <View style={FormStyle.form}

      >
        <View>
          <LabelForm title="Correo electrónico" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
          <InputText
            isRequired
            value={email}
            onChangeText={setEmail}
            placeholder="Correo electrónico"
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
            placeholder="Contraseña"
            validators={[
              (text) => !/(?=.*?[A-Z])/.test(text) ? 'La contraseña debe contener un carater mayúscula' : null,
              (text) => !/[^A-Za-z0-9]/.test(text) ? 'Debe contener al menos un carácter especial' : null,
              (text) => !/(?=.*?[0-9])/.test(text) ? 'La contraseña debe contener un valor númerico' : null,
              (text) => text.length < 8 ? 'Debe tener al menos 6 caracteres' : null,
            ]}
            onErrorChange={(err) => setErrores(prev => ({ ...prev, password: err }))}
          />
        </View>
        <View>
          <LabelForm title="Confirmar contraseña" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
          <InputText
            isRequired
            isSecure={!visible}
            value={passwordConf}
            onChangeText={setPasswordConf}
            placeholder="Confirmar contraseña"
            validators={[
              (text) => text !== password ? 'Las contraseñas no coinciden' : null,
            ]}
            onErrorChange={(err) => setErrores(prev => ({ ...prev, confirm: err }))}
          />
        </View>
        <AdvancedCheckbox
          value={visible}
          onValueChange={async (check) => {
            if (typeof check === "boolean") {
              setVisible(check)
            }
          }}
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
          containerStyle={{ marginVertical: 0 }}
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
            onPress={async () => { await handleSendUserCreate() }} >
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
              <Title title={loading ? 'Registrandose...' : "Registrarse"} variant="h6" style={{ color: '#fff' }} weight='bold' />
            </View>

          </ButtonAnimated>
          <View style={{ flexDirection: 'row', gap: 5, marginTop: 13 }}>
            <Title title="¿Ya tienes cuenta?" variant="sm-5" style={{ color: theme === 'light' ? '#000' : COLORS.zinc[200] }} weight='bold' />
            <Pressable style={{ padding: 0, margin: 0 }} onPress={() => navigation.goBack()}>
              <Title title="Inicia sesión aquí." variant="sm-5" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300] }} weight='bold' />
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