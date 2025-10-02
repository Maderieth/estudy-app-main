import { COLOR_NAMES, COLORS, COLORS_DEFAULT, TITLE } from "@/lib/constants/constant";
import { CancelIcon } from "@assets/icons";
import { Title } from "@components/ui/Title";
import * as AsyncStorage from "expo-secure-store";
import { ReactNode, useEffect, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, useColorScheme, View, ViewStyle } from "react-native";
import DraggableGrid from "react-native-draggable-grid";

export function ChangeColors({ styleButton, childrenButton, handleChangeColors }: { styleButton: ViewStyle, childrenButton: ReactNode, handleChangeColors: (cls: string[]) => void }) {
  const theme = useColorScheme();
  const [visible, setVisible] = useState(false);
  const [colors, setColors] = useState<string[]>([]);

  useEffect(() => {
    setColors(JSON.parse(AsyncStorage.getItem(COLORS_DEFAULT) ?? ''))
  }, [visible])

  const formatColors = colors.map((col) => ({ name: col, key: col }))

  const handleSaveNewColor = () => {
    AsyncStorage.setItem(COLORS_DEFAULT, JSON.stringify(colors))
    handleChangeColors(colors)
    setVisible(false);
  }

  const handleSaveDefaultColor = () => {
    AsyncStorage.setItem(COLORS_DEFAULT, JSON.stringify(COLOR_NAMES))
    handleChangeColors(COLOR_NAMES)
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
          padding: 26,
          borderRadius: 30,
          width: '90%',
          height: '40%'
        }}>
          <Pressable onPress={() => { setVisible(false) }} style={{ position: 'absolute', right: 15, top: 15, backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c', zIndex: 20 }} >
            <CancelIcon size={30} color={theme === 'light' ? COLORS.zinc[400] : '#1a1c2c'} />
          </Pressable>
          <Title title="Colores de Horario" variant="h4" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200], marginBottom: 20 }} />
          <DraggableGrid
            numColumns={5}
            renderItem={(color) => <View style={{ width: 50, height: 50, backgroundColor: COLORS[color.name as keyof typeof COLORS][200], borderRadius: 99, borderColor: COLORS[color.name as keyof typeof COLORS][500], borderWidth: 1.5 }} />
            }
            data={formatColors}
            onDragRelease={(data) => {
              const cols = data.map((col) => (col.name))
              setColors(cols);
            }}
            style={{
              gap: 5,
              position: 'relative'
            }}
          />

          <View style={{
            margin: 0,
            paddingTop: 20,
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
          }}>
            <Pressable style={[styles.cancelButton, {
              backgroundColor: theme === 'light' ? COLORS.zinc[400] : '#11121C'
            }]} onPress={handleSaveDefaultColor}>
              <Title title='Por defecto' variant="md" style={{ color: '#fff' }} />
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
