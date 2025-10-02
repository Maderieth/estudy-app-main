import { COLORS, reminderOptions, StatusActivity, TITLE, TypeActivity } from "@/lib/constants/constant";
import { useActivityStore } from "@/store/activityStore";
import { useCourseStore } from "@/store/courseStore";
import { CalendarIcon, TimeIcon } from "@assets/icons";
import { BookIcon } from "@assets/icons/categories/book";
import { notifyByDateTime } from "@components/NotifyPush";
import { ButtonAnimated } from "@components/ui/ButtonAnimated";
import { InputText } from "@components/ui/InputText";
import { LabelForm } from "@components/ui/LabelForm";
import { SelectInput } from "@components/ui/Seletect";
import { Title } from "@components/ui/Title";
import { formatDateTimeToString } from "@helpers/timeUtils";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useSQLiteContext } from "expo-sqlite";
import { ReactNode, useEffect, useState } from "react";
import { ColorValue, Modal, Pressable, StyleSheet, useColorScheme, View, ViewStyle } from "react-native";
import DatePicker from "react-native-date-picker";
import Toast from "react-native-toast-message";

const DATE = new Date();
DATE.setHours(0, 0, 0, 0)

export function AddActivity({ styleButton, styleLinear, children, colorLinear }: { styleButton: ViewStyle, styleLinear: ViewStyle, children: ReactNode, colorLinear: [ColorValue, ColorValue, ...ColorValue[]] }) {
  const theme = useColorScheme()
  const navigation = useNavigation()
  const [visible, setVisible] = useState(false);
  const db = useSQLiteContext();
  const { fetchCourses } = useCourseStore();
  const { addActivity } = useActivityStore();
  const [activity, setActivity] = useState('');
  const [type, setType] = useState(TypeActivity[0].value);
  const [status, setStatus] = useState(StatusActivity[0].value);
  const [reminder, setReminder] = useState(reminderOptions[0].value);
  const [course, setCourse] = useState('');
  const [description, setDescription] = useState('');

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
    descripction: false
  });

  const estaDeshabilitado = Object.values(errores).some(e => e);

  const [dataCourse, setDataCourse] = useState<{
    label: string;
    value: string
  }[]>([])

  const loadCourses = () => {
    fetchCourses(db)
      .then((course) => {
        const formatter = course.map(({ id, name }) => ({ value: id, label: name }))
        setDataCourse(formatter)
      });
  }

  useEffect(() => {
    loadCourses()

    const unsubscribeFocus = navigation.addListener('focus', loadCourses);

    return () => unsubscribeFocus(); // Quita el listener de navegación
  }, [])

  /** Callbacks. */
  const reset = () => {
    setActivity('')
    setDate(DATE)
    setType(TypeActivity[0].value)
    setStatus(StatusActivity[0].value)
    setReminder(reminderOptions[0].value)
    setCourse('')
    setDescription('')
  }

  const handleSendReminder = async () => {
    if (activity && type && status && reminder && course && description) {
      const end_date = date.toISOString()
      const newDate = date
      newDate.setMinutes(date.getMinutes() - Number(reminder))
      const id_push_notify = await notifyByDateTime(newDate, activity, description)
      setDisabled(true)
      const data = {
        course_id: course,
        description,
        end_date,
        name: activity,
        status,
        type,
        reminder,
        id_push_notify,
        is_notify: true
      }
      try {
        await addActivity(db, data)
        Toast.show({
          type: 'SuccessToast',
          text1: 'Actividad guardada con éxito',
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
      setVisible(false)
      reset()
      setDisabled(false)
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
        {children}
      </ButtonAnimated>

      <Modal key={'modal-color'} visible={visible} animationType="slide" backdropColor={'rgba(0,0,0,0.25)'} style={styles.modalContainer} >
        <View style={{
          marginVertical: 'auto',
          marginHorizontal: 'auto',
          backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c',
          padding: 24,
          borderRadius: 16,
          width: '90%',
        }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Title title="Nueva Actividad" variant="h4" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200], marginBottom: 20 }} />

            <SelectInput InputSize={11}
              icon={<TimeIcon stroke={1.5} color={theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[500]} size={'18'} style={{ marginRight: 5 }} />}
              isAnimated={false}
              StyleInput={{ paddingVertical: 5, paddingHorizontal: 5, borderWidth: 1.25, borderRadius: 8, backgroundColor: 'transparent', width: 'auto' }}
              data={reminderOptions}
              onErrorChange={(err) => setErrores(prev => ({ ...prev, reminder: err }))}
              onChangeSelect={setReminder}
              selected={reminder}
              placeholder="Escoja un tiempo"
            />
          </View>

          <View style={styles.form}
          >
            <View
              style={{ width: '48%', position: 'relative' }}>
              <LabelForm title="Actividad" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <InputText
                isRequired
                onErrorChange={(err) => setErrores(prev => ({ ...prev, activity: err }))}
                value={activity}
                onChangeText={setActivity}
              />
            </View>
            <View
              style={{ width: '48%', position: 'relative' }}>
              <LabelForm title="Tipo" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <SelectInput
                data={TypeActivity}
                onChangeSelect={setType}
                onErrorChange={(err) => setErrores(prev => ({ ...prev, type: err }))}
                selected={type}
                placeholder="Seleccione una asignatura"
              />
            </View>
            <View
              style={{ width: '100%' }}>
              <LabelForm title="Asignatura" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <SelectInput
                data={dataCourse}
                onChangeSelect={setCourse}
                onErrorChange={(err) => setErrores(prev => ({ ...prev, course: err }))}
                selected={course}
                placeholder="Seleccione una asignatura"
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
            {/* <View
              style={{ width: '100%', position: 'relative' }}>
              <LabelForm title="Notificar" style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <SelectInput
                data={reminderOptions}
                onErrorChange={(err) => setErrores(prev => ({ ...prev, reminder: err }))}
                onChangeSelect={setReminder}
                selected={reminder}
                placeholder="Escoja un tiempo"
              />
            </View> */}
            <View style={{ width: '100%' }}>
              <LabelForm title="Descripción" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
              <InputText
                isRequired
                value={description}
                onErrorChange={(err) => setErrores(prev => ({ ...prev, descripction: err }))}
                onChangeText={setDescription}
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
            }]} onPress={() => { setVisible(false); reset() }}>
              <Title title='Cancelar' variant="md" style={{ color: '#fff' }} />
            </Pressable>
            <Pressable disabled={disabled || estaDeshabilitado} style={[styles.confirmButton, {
              backgroundColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900], opacity: disabled || estaDeshabilitado ? 0.7 : 1
            }]} onPress={handleSendReminder}>
              <Title title='Agregar' variant="md" style={{ color: '#fff' }} />
            </Pressable>
          </View>
        </View>

        <DatePicker
          collapsable
          title={'Fecha de entrega'}
          locale="es-EC"
          minimumDate={new Date()}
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
