import { COLOR_NAMES, COLORS } from "@/lib/constants/constant";
import { Title } from "@components/ui/Title";
import { ReactNode, useState } from "react";
import { Pressable, StyleSheet, useColorScheme, View, ViewStyle } from "react-native";
import { Dialog } from "react-native-simple-dialogs";

export function ModalColors({ styleButton, childrenButton, handleChange }: { styleButton?: ViewStyle, childrenButton: ReactNode, handleChange: (c: (keyof typeof COLORS)) => void }) {
  const theme = useColorScheme();
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Pressable
        style={styleButton}
        onPress={() => { setVisible(true) }}
      >
        {childrenButton}
      </Pressable>

      <Dialog dialogStyle={{
        backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c',
        padding: 5,
        borderRadius: 20,
      }}
        overlayStyle={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        contentInsetAdjustmentBehavior="never" statusBarTranslucent animationType="fade" onTouchOutside={() => setVisible(false)} onRequestClose={() => setVisible(false)} visible={visible}>
        <Title title="Colores" variant="h3" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200], marginBottom: 20 }} />

        <View
          style={{
            paddingVertical: 10,
            display: 'flex',
            flexWrap: 'wrap',
            flexDirection: 'row',
            gap: 15
          }}
        >
          {
            COLOR_NAMES.map((color) => <Pressable key={color} onPress={() => { handleChange(color); setVisible(false) }}>
              <View style={{ width: 30, height: 30, backgroundColor: COLORS[color][600], borderRadius: 99, borderColor: COLORS[color][800], borderWidth: 1.5 }} />
            </Pressable>)
          }
        </View>

        <View style={{
          margin: 0,
          paddingTop: 20,
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
        }}>
          <Pressable style={[styles.cancelButton, {
            backgroundColor: theme === 'light' ? COLORS.zinc[400] : COLORS.zinc[700]
          }]} onPress={() => setVisible(false)}>
            <Title title='Cancelar' variant="md" style={{ color: '#fff' }} />
          </Pressable>
        </View>

      </Dialog>
    </>
  );
}


const styles = StyleSheet.create({
  modalContainer: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
  },
  cancelButton: {
    padding: 12,
    marginLeft: 'auto',
    borderRadius: 12,
    alignItems: 'center',
  }
});
