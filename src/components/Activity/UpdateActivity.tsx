import { Activity } from "@/database/types";
import { COLORS, reminderOptions, StatusActivity, TITLE, TypeActivity } from "@/lib/constants/constant";
import { useActivityStore } from "@/store/activityStore";
import { CalendarIcon, TimeIcon } from "@assets/icons";
import { notifyByDateTime, removeNofity } from "@components/NotifyPush";
import { InputText } from "@components/ui/InputText";
import { LabelForm } from "@components/ui/LabelForm";
import { SelectInput } from "@components/ui/Seletect";
import { Title } from "@components/ui/Title";
import { formatDateTimeToString } from "@helpers/timeUtils";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, useColorScheme, View } from "react-native";
import DatePicker from "react-native-date-picker";
import Toast from "react-native-toast-message";

const DATE = new Date();
DATE.setHours(0, 0, 0, 0)

export function UpdateActivity({ id, visible, handleVisible, handleLoad }: { handleLoad: () => void, id: string, visible: boolean, handleVisible: (b: boolean) => void }) {
  const theme = useColorScheme()
  const db = useSQLiteContext();
  const { fetchActivity, updateActivity } = useActivityStore();

  const [date, setDate] = useState<Date>(DATE)
  const [dateOpen, setDateOpen] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [errores, setErrores] = useState({
    activity: false,
    date: false,
    type: false,
    status: false,
    reminder: false,
    course: false,
    description: false
  });
  const [data, setData] = useState<Omit<Activity, 'user_id' | 'course_id' | 'is_notify'>>({
    id: '',
    name: '',
    type: '',
    status: '',
    reminder: '',
    end_date: '',
    description: '',
    id_push_notify: ''
  })

  const estaDeshabilitado = Object.values(errores).some(e => e);

  useEffect(() => {
    fetchActivity(db, id)
      .then((dat) => {
        if (dat) {
          const { description, end_date, name, reminder, status, type, id_push_notify } = dat;
          setData({
            id,
            description,
            name,
            end_date,
            reminder: reminder || reminderOptions[0].value,
            status,
            type,
            id_push_notify
          })
          setDate(new Date(end_date))
        }
      })
  }, [id])

  /** Callbacks. */
  const reset = () => {
    setDate(DATE)
  }

  const handleSendReminder = async () => {
    const end_date = date.toISOString()
    const newDate = date
    newDate.setMinutes(date.getMinutes() - Number(data.reminder))
    setDisabled(true)
    try {
      if (data.status === 'complete') {
        await removeNofity(data.id_push_notify as string);
        const { end_date: old_date, id_push_notify: old_notify, ...dat } = data;
        await updateActivity(db, { ...dat, end_date, id_push_notify: undefined })
      } else if (end_date !== data.end_date) {
        await removeNofity(data.id_push_notify as string);
        const id_push_notify = await notifyByDateTime(newDate, data.name, data.description);
        const { end_date: old_date, id_push_notify: old_notify, ...dat } = data;
        await updateActivity(db, { ...dat, end_date, id_push_notify })
      } else {
        await updateActivity(db, data)
      }
      handleLoad()
      Toast.show({
        type: 'SuccessToast',
        text1: 'Actividad actualizada con éxito',
        visibilityTime: 2000
      });
    } catch (error) {
      console.error('Error', error)
      Toast.show({
        type: 'ErrorToast',
        text1: 'No fue posible guardar el registro en estos momentos',
        visibilityTime: 2000
      });
    }
    handleVisible(false)
    reset()
    setDisabled(false)

  }

  return (
    <>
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
          
<View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Title title="Actualizar actividad" variant="h4" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200], marginBottom: 20 }} />

            <SelectInput InputSize={11}
              icon={<TimeIcon stroke={1.5} color={theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[500]} size={'18'} style={{ marginRight: 5 }} />}
              isAnimated={false}
              StyleInput={{ paddingVertical: 5, paddingHorizontal: 5, borderWidth: 1.25, borderRadius: 8, backgroundColor: 'transparent', width: 'auto' }}
              data={reminderOptions}
              onErrorChange={(err) => setErrores(prev => ({ ...prev, reminder: err }))}
              onChangeSelect={(txt) => setData(prev => ({ ...prev, reminder: txt }))}
              selected={data.reminder}
              placeholder="Escoja un tiempo"
            />
          </View>

          <View style={styles.form}
          >
            <View
              style={{ width: '100%' }}>
              <LabelForm title="Actividad" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <InputText
                isRequired
                onErrorChange={(err) => setErrores(prev => ({ ...prev, activity: err }))}
                value={data.name}
                onChangeText={(txt) => setData(prev => ({ ...prev, name: txt }))}
              />
            </View>
            <View
              style={{ width: '48%', position: 'relative' }}>
              <LabelForm title="Tipo" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <SelectInput
                data={TypeActivity}
                onChangeSelect={(txt) => setData(prev => ({ ...prev, type: txt }))}
                selected={data.type}
                onErrorChange={(err) => setErrores(prev => ({ ...prev, type: err }))}
                placeholder="Seleccione una tipo"
              />
            </View>
            <View
              style={{ width: '48%', position: 'relative' }}>
              <LabelForm title="Estado" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <SelectInput
                data={StatusActivity}
                onErrorChange={(err) => setErrores(prev => ({ ...prev, type: err }))}
                onChangeSelect={(txt) => setData(prev => ({ ...prev, status: txt }))}
                selected={data.status}
                placeholder="Seleccione una estado"
              />
            </View>
            <Pressable
              onPress={() => setDateOpen(true)}
              style={{ width: '100%' }}>
              <LabelForm title="Fecha de entrega" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <InputText
                readOnly
                onErrorChange={(err) => setErrores(prev => ({ ...prev, date: err }))}
                value={date ? formatDateTimeToString(date) : 'hh : mm'}
              />
              <View style={styles.buttonIconTime}>
                <CalendarIcon size={22} color={theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[500]} />
              </View>
            </Pressable>
            <View style={{ width: '100%' }}>
              <LabelForm title="Descripción" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <InputText
                isRequired
                value={data.description}
                onErrorChange={(err) => setErrores(prev => ({ ...prev, description: err }))}
                onChangeText={(txt) => setData(prev => ({ ...prev, description: txt }))}
                textArea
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
            }]} onPress={() => { handleVisible(false); reset() }}>
              <Title title='Cancelar' variant="md" style={{ color: '#fff' }} />
            </Pressable>
            <Pressable disabled={disabled || estaDeshabilitado} style={[styles.confirmButton, {
              backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900], opacity: disabled || estaDeshabilitado ? 0.7 : 1
            }]} onPress={handleSendReminder}>
              <Title title='Actualizar' variant="md" style={{ color: '#fff' }} />
            </Pressable>
          </View>
        </View>

        <DatePicker
          collapsable
          title={'Fecha de entrega'}
          locale="es-EC"
          dividerColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]}
          is24hourSource="device"
          style={{ margin: 0, padding: 0 }}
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
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButton: {
    flex: 1,
    padding: 12,
    marginLeft: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmText: {
    fontSize: TITLE.md,
    color: 'white',
    fontWeight: 'bold',
  },
  form: {
    display: 'flex',
    flexWrap: 'wrap',
    width: '100%',
    gap: '4%',
    rowGap: 0,
    flexDirection: 'row',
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
    transform: [{ translateY: `-${40}%` }], // la mitad de la altura del botón
  }
});
