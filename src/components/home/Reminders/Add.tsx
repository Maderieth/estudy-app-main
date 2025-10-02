import { COLORS, TITLE } from "@/lib/constants/constant";
import { useReminderStore } from "@/store/reminderStore";
import { CalendarIcon, CheckIcon } from "@assets/icons";
import { notifyByDateTime } from "@components/NotifyPush";
import { ButtonAnimated } from "@components/ui/ButtonAnimated";
import { InputText } from "@components/ui/InputText";
import { LabelForm } from "@components/ui/LabelForm";
import { Title } from "@components/ui/Title";
import { formatDateTimeToString } from "@helpers/timeUtils";
import { LinearGradient } from "expo-linear-gradient";
import { useSQLiteContext } from "expo-sqlite";
import { ReactNode, useState } from "react";
import { ColorValue, PixelRatio, Pressable, StyleSheet, useColorScheme, View, ViewStyle } from "react-native";
import { AdvancedCheckbox } from "react-native-advanced-checkbox";
import DatePicker from "react-native-date-picker";
import { Dialog } from 'react-native-simple-dialogs';
import Toast from "react-native-toast-message";

const DATE = new Date();
DATE.setHours(0, 0, 0, 0)

export function AddReminder({ styleButton, styleLinear, childrenButton, colorLinear, handleReminders }: { handleReminders: () => void, styleButton: ViewStyle, styleLinear: ViewStyle, childrenButton: ReactNode, colorLinear: [ColorValue, ColorValue, ...ColorValue[]] }) {
  const theme = useColorScheme();
  const db = useSQLiteContext();
  const { addReminder } = useReminderStore()
  const [visible, setVisible] = useState(false);
  const [reminder, setReminder] = useState('');
  const [isReminder, setIsReminder] = useState(true);
  const [date, setDate] = useState<Date>(DATE)
  const [dateOpen, setDateOpen] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [errores, setErrores] = useState({
    reminder: false,
  });

  const estaDeshabilitado = Object.values(errores).some(e => e);

  const reset = (): void => {
    setDate(DATE)
    setReminder('');
    setIsReminder(true);
    setDisabled(false)
  }

  const handleSendReminder = async () => {
    if (reminder) {
      setDisabled(true)
      try {
        const id = isReminder ? await notifyByDateTime(date, 'Tienes un nuevo recordatorio', reminder) : undefined
        const data = {
          name: reminder,
          is_check: false,
          end_date: isReminder ? date.toISOString() : undefined,
          id_push_notify: id
        }
        await addReminder(db, data)
        handleReminders();
        setVisible(false)
        reset()
      } catch (e) {
        console.error('Errores ->', e)
        Toast.show({
          type: 'ErrorToast',
          text1: 'No fue posible guardar el registro en estos momentos',
          visibilityTime: 2000
        });
        setVisible(false)
        reset()
      }
    } else {
      Toast.show({
        type: 'ErrorToast',
        text1: 'Por favor complete los campos faltantes',
        visibilityTime: 2000
      });
    }
  }

  return (
    <>
      <ButtonAnimated backgroundColor={'transparent'} pressBackgroundColor={'transparent'}
        style={styleButton}
        onPress={() => setVisible(true)}>
        <LinearGradient
          colors={colorLinear}
          style={styleLinear}
        />
        {childrenButton}
      </ButtonAnimated>
      <Dialog dialogStyle={{
        backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c',
        paddingHorizontal: 4,
        paddingVertical: 10,
        borderRadius: 20,
      }}
      overlayStyle={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
       contentInsetAdjustmentBehavior="never" statusBarTranslucent animationType="fade" onTouchOutside={() => setVisible(false)} onRequestClose={() => setVisible(false)} visible={visible}>

        <Title title="Nueva Recordatorio" variant="h4" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200], marginBottom: 20 }} />
        <View style={styles.form} >
          <View >
            <LabelForm title="Recordatorio" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
            <InputText
              isRequired
              value={reminder}
              onChangeText={setReminder}
              onErrorChange={(err) => setErrores(prev => ({ ...prev, reminder: err }))}
            />
          </View>

          {isReminder && <Pressable
            onPress={() => setDateOpen(true)}
            style={{ width: '100%' }}>
            <LabelForm title="Fecha de notificación" style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
            <InputText
              value={date ? formatDateTimeToString(date) : 'hh : mm'}
              readOnly
            />
            <View
              style={styles.buttonIconTime}>
              <CalendarIcon size={22} color={theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[300]} />
            </View>
          </Pressable>}
          <AdvancedCheckbox
            value={isReminder}
            onValueChange={async (check) => {
              if (typeof check === "boolean") {
                setIsReminder(check)
              }
            }}
            animationType="bounce"
            label={'Notificar'}
            labelStyle={{
              fontSize: 13 / PixelRatio.getFontScale(),
              color: isReminder ? (theme === 'light' ? COLORS.primary[600] : COLORS.primary[400]) : (theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[400]),
              fontFamily: 'arial-rounded-bold',
            }}
            checkedColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[400]}
            uncheckedColor={theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[400]}
            size={18}
            containerStyle={{ marginTop: 0 }}
            checkBoxStyle={{ borderRadius: 7 }}
            checkMarkContent={<CheckIcon color={isReminder ? "#fff" : 'transparent'} size={13} />}
          />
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
          }]} onPress={() => { setVisible(false); reset() }}>
            <Title title='Cancelar' variant="md" style={{ color: '#fff' }} />
          </Pressable>
          <Pressable disabled={disabled || estaDeshabilitado} style={[styles.confirmButton, {
            backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900], opacity: disabled || estaDeshabilitado ? 0.7 : 1
          }]} onPress={handleSendReminder}>
            <Title title='Agrergar' variant="md" style={{ color: '#fff' }} />
          </Pressable>
        </View>
        <DatePicker
          collapsable
          title={'Fecha de notificación'}
          locale="es-EC"
          minimumDate={new Date()}
          dividerColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]}
          is24hourSource="device"
          mode={'datetime'}
          date={date}
          open={dateOpen}
          modal
          onConfirm={(dt) => {
            setDate(dt)
            setDateOpen(false)
          }}
          confirmText="Guardar"
          buttonColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[300]}
          onCancel={() => setDateOpen(false)}
        />
      </Dialog>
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
    fontSize: TITLE["xs-0.5"] / PixelRatio.getFontScale(),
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
