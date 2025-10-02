import { useUserStore } from "@/store/userStore";
import { ButtonAnimated } from "@components/ui/ButtonAnimated";
import { InputText } from "@components/ui/InputText";
import { LabelForm } from "@components/ui/LabelForm";
import { Title } from "@components/ui/Title";
import { COLORS, TITLE } from "@const/constant";
import { pickAndSaveImage } from "@helpers/UploadImage";
import * as FileSystem from 'expo-file-system';
import { useSQLiteContext } from "expo-sqlite";
import { ReactNode, useEffect, useState } from "react";
import { Image, Modal, Pressable, StyleSheet, Text, useColorScheme, View, ViewStyle } from "react-native";
import Toast from "react-native-toast-message";

export function UpdatedUser({ styleButton, children, handleReminders, data }: { data: string, handleReminders: () => void, styleButton?: ViewStyle, children: ReactNode, }) {
  const db = useSQLiteContext();
  const theme = useColorScheme();
  const { fetchUser, updatedUser } = useUserStore();
  const [visible, setVisible] = useState(false);
  const [givenName, setGivenName] = useState('');
  const [familyName, setFamilyName] = useState('');
  const [image, setImage] = useState<{
    newPath: string;
    imageUri: string;
  } | null>();

  const reset = () => {
    setFamilyName('')
    setGivenName('')
    setImage(null)
  }

  useEffect(() => {
    fetchUser(db, data)
      .then((user) => {
        setImage({ imageUri: user?.photo as string, newPath: '' })
        setFamilyName(user?.family_name as string)
        setGivenName(user?.given_name as string)
      })
  }, [visible])


  const handleUpload = async () => {
    const saved = await pickAndSaveImage();
    if (saved?.imageUri && saved.newPath) {
      setImage(saved)
    } else {
      Toast.show({
        type: 'InfoToast',
        text1: 'Se canceló la seleccion de imagen',
        visibilityTime: 2000
      });
    }
  };

  const handleUpdatedUser = async () => {
    try {
      if (image && familyName && givenName) {
        if (image.newPath) {
          await FileSystem.copyAsync({
            from: image.imageUri,
            to: image.newPath,
          });

          await updatedUser(db, {
            id: data,
            family_name: familyName,
            given_name: givenName,
            photo: image.newPath
          });
        } else {
          await updatedUser(db, {
            id: data,
            family_name: familyName,
            given_name: givenName,
            photo: image.imageUri
          });
        }

        Toast.show({
          type: 'SuccessToast',
          text1: 'Se actualizó con éxito su información',
          visibilityTime: 2000
        });
        setVisible(false);
        reset();
        handleReminders();

      } else {
        Toast.show({
          type: 'InfoToast',
          text1: 'Faltan campos por completar',
          visibilityTime: 2000
        });
      }
    } catch (e) {
      console.error('Error en handleUpdatedUser:', e);
      Toast.show({
        type: 'ErrorToast',
        text1: 'Hubo un error actualizando la información',
      });
    }
  }

  return (
    <>
      <ButtonAnimated backgroundColor={'transparent'} pressBackgroundColor={'transparent'}
        style={styleButton}
        onPress={() => setVisible(true)}>
        {children}
      </ButtonAnimated>

      <Modal visible={visible} animationType="slide" backdropColor={'rgba(0,0,0,0.25)'} style={styles.modalContainer} >
        <View style={{
          marginVertical: 'auto',
          marginHorizontal: 'auto',
          backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c',
          paddingHorizontal: 24,
          paddingVertical: 20,
          borderRadius: 16,
          width: '90%',
        }}>
          <Title title="Actualizar información" variant="h4" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200], marginBottom: 20 }} />
          <View style={styles.form} >
            <Pressable
              style={{ padding: 10, marginBottom: 5 }}
              onPress={handleUpload}>
              <Image source={image ? { uri: image.imageUri } : require('@/../assets/user-profile.png')} style={{ borderRadius: 999, height: 120, width: 120, marginHorizontal: 'auto' }} />
              <LabelForm title="Seleccionar de galería" style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1, marginHorizontal: 'auto' }} />
            </Pressable>
            <View >
              <LabelForm title="Nombres" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <InputText
                isRequired
                value={givenName}
                onChangeText={setGivenName}
              />
            </View>
            <View >
              <LabelForm title="Apellidos" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <InputText
                isRequired
                value={familyName}
                onChangeText={setFamilyName}
              />
            </View>

          </View>
          <View style={{
            margin: 0,
            paddingTop: 20,
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
          }}>
            <Pressable style={[styles.cancelButton, {
              backgroundColor: theme === 'light' ? COLORS.zinc[400] : '#11121C'
            }]} onPress={() => { reset(); setVisible(false); }}>
              <Title title='Cancelar' variant="md" style={{ color: '#fff' }} />
            </Pressable>
            <Pressable style={[styles.confirmButton, {
              backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]
            }]} onPress={handleUpdatedUser}>
              <Title title='Actualizar' variant="md" style={{ color: '#fff' }} />
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}


const styles = StyleSheet.create({
  modalContainer: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
  },
  cancelButton: {
    flex: 1,
    padding: 12,
    marginRight: 8,
    backgroundColor: COLORS.zinc[400],
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButton: {
    flex: 1,
    padding: 12,
    marginLeft: 8,
    backgroundColor: COLORS.primary[600],
    borderRadius: 8,
    alignItems: 'center'
  },
  confirmText: {
    fontSize: TITLE.md,
    color: 'white',
    fontFamily: 'arial-rounded-extrabold'
  },
  form: {
    width: '100%',
    gap: '4%',
    rowGap: 0,
    flexDirection: 'column',
  },
  buttonIconTime: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: [{ translateY: `-${30}%` }], // la mitad de la altura del botón
  }
});
