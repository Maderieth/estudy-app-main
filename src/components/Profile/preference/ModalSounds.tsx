import { COLORS, TITLE } from "@/lib/constants/constant";
import { CancelIcon } from "@assets/icons";
import { Title } from "@components/ui/Title";
import { ReactNode, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, useColorScheme, View, ViewStyle } from "react-native";

const rscKim = require('@assets/sounds/kimpossible.wav');
const rscPeo = require('@assets/sounds/soundpedo.wav');

export function ModalSounds({ styleButton, childrenButton, handleChangeColors }: { styleButton: ViewStyle, childrenButton: ReactNode, handleChangeColors: (cls: string[]) => void }) {
  const theme = useColorScheme();
  const [visible, setVisible] = useState(false);
  // const kim = useAudioPlayer(rscKim);
  // const peo = useAudioPlayer(rscPeo);



  const handleSaveNewColor = () => {
    // AsyncStorage.setItem(COLORS_DEFAULT, JSON.stringify(colors))
    // handleChangeColors(colors)
    // setVisible(false);
  }

  const handleSaveDefaultColor = () => {
    // AsyncStorage.setItem(COLORS_DEFAULT, JSON.stringify(COLOR_NAMES))
    // handleChangeColors(COLOR_NAMES)
    setVisible(false);
  }

  return (
    <>
      <Pressable
        style={styleButton}
        onPress={() => { setVisible(true) }}
      >
        {childrenButton}
      </Pressable>

      <Modal key={'modal-color'} visible={visible} animationType="slide" backdropColor={'rgba(0,0,0,0.25)'} style={styles.modalContainer} >
        <View style={{
          marginVertical: 'auto',
          marginHorizontal: 'auto',
          backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c',
          paddingHorizontal: 24,
          paddingVertical: 20,
          borderRadius: 16,
          width: '90%',
        }}>
          <Pressable onPress={() => { setVisible(false) }} style={{ position: 'absolute', right: 15, top: 15, backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c', zIndex: 20 }} ><CancelIcon size={30} color="#fff" /></Pressable>
          <Title title="Colores de Horario" variant="h4" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200], marginBottom: 20 }} />

          <View
            style={{
              paddingVertical: 10,
              display: 'flex',
              gap: 8
            }}
          >
            <Pressable
              onPress={() => {
                // kim.play();
              }}
            // key={title} style={{ paddingHorizontal: 15, paddingVertical: 12, borderRadius: 10, backgroundColor: data.isPlaying ? 'red' : '#fff' }} 
            >
              <Title title='Kim Possible' variant="md" style={{ color: '#fff' }} />
              {/* <ControlIcon size={24} color={data.isPlaying ? '#fff' : 'red'} control={!data.isPlaying ? "play" : 'stop'} /> */}
            </Pressable>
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
            }]} onPress={handleSaveDefaultColor}><Title title='Por defecto' variant="md" style={{ color: '#fff' }} />
            </Pressable>
            <Pressable style={[styles.confirmButton, {
              backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]
            }]} onPress={handleSaveNewColor}>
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
  }
});
