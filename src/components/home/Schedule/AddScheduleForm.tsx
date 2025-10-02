import { useScheduleStore } from "@/store/scheduleStore";
import { TimeIcon } from "@assets/icons";
import { notifyByWeekDayTime } from "@components/NotifyPush";
import { ButtonAnimated } from "@components/ui/ButtonAnimated";
import { InputText } from "@components/ui/InputText";
import { LabelForm } from "@components/ui/LabelForm";
import { SelectInput } from "@components/ui/Seletect";
import { Title } from "@components/ui/Title";
import { COLORS, dias, tiposEspaciosUniversitarios } from "@const/constant";
import { formatTime } from "@helpers/timeUtils";
import { LinearGradient } from "expo-linear-gradient";
import { useSQLiteContext } from "expo-sqlite";
import { useState } from "react";
import { Pressable, StyleSheet, useColorScheme, View } from "react-native";
import DatePicker from "react-native-date-picker";
import Toast from "react-native-toast-message";


const DATE = new Date()
DATE.setHours(0, 0, 0, 0)

export function AddSchedule({ course }: { course: SelectedItemType[] }) {
  const theme = useColorScheme()
  const db = useSQLiteContext();
  const { addSchedule } = useScheduleStore();
  const [asignatura, setAsignatura] = useState("");
  const [codigo, setCodigo] = useState("");
  const [dia, setDia] = useState(dias[0].value);
  const [tipo, setTipo] = useState(tiposEspaciosUniversitarios[0].value);
  const [disabled, setDisabled] = useState(false);
  const [time, setTime] = useState<Date>(DATE)
  const [timeOpen, setTimeOpen] = useState(false)
  const [timeOut, setTimeOut] = useState<Date>(DATE)
  const [timeOutOpen, setTimeOutOpen] = useState(false)
  const [errores, setErrores] = useState({
    asignatura: false,
    codigo: false,
    dia: false,
    tipo: false,
    time: false,
    timeOut: false,
  });

  const estaDeshabilitado = Object.values(errores).some(e => e);

  const handleSendSchedule = async () => {
    if (asignatura && codigo && dia && tipo && time && timeOut) {
      const cour = course.find((cr) => (cr.value === asignatura))?.label;
      const formatted = time.toLocaleTimeString(undefined, {
        hour: 'numeric',
        minute: '2-digit',
      });
      const id_push_notify = await notifyByWeekDayTime({ weekday: Number(dia), hour: time.getHours() - 1, time: formatted, course: cour as string, codigo, type: tipo })

      setDisabled(true)
      const data = {
        day_week: dia,
        check_in_time: time.toTimeString(),
        check_out_time: timeOut.toTimeString(),
        type: tipo,
        code: codigo,
        course_id: asignatura,
        id_push_notify
      }
      await addSchedule(db, data)
      setAsignatura('')
      setCodigo('')
      setDia(dias[0].value)
      setTipo(tiposEspaciosUniversitarios[0].value)
      setTime(DATE)
      setTimeOut(DATE)
      setDisabled(false)
      Toast.show({
        type: 'SuccessToast',
        text1: 'Horario guardado con éxito',
        visibilityTime: 2000
      });
    } else {
      Toast.show({
        type: 'ErrorToast',
        text1: 'Por favor complete los campos del Horario',
        visibilityTime: 2000
      });
    }
  }

  return (
    <View
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        width: '100%',
        gap: '3.95%',
        rowGap: 0,
        flexDirection: 'row', zIndex: 10, marginVertical: 15
      }}
    >
      <View
        style={{ width: '100%' }}>
        <LabelForm title="Asignaturas" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
        <SelectInput
          data={course}
          onChangeSelect={setAsignatura}
          selected={asignatura}
          onErrorChange={(err) => setErrores(prev => ({ ...prev, asignatura: err }))}
          placeholder="Seleccione una asignatura"
        />
      </View>
      <View
        style={{ width: '100%' }}>
        <LabelForm title="Día de semana" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
        <SelectInput
          data={dias}
          onChangeSelect={setDia}
          onErrorChange={(err) => setErrores(prev => ({ ...prev, dia: err }))}
          selected={dia}
          placeholder="Seleccione un día"
        />
      </View>
      <View
        style={{ width: '48%' }}>
        <LabelForm title="Tipo" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
        <SelectInput
          data={tiposEspaciosUniversitarios}
          onChangeSelect={setTipo}
          onErrorChange={(err) => setErrores(prev => ({ ...prev, tipo: err }))}
          selected={tipo}
          placeholder="Seleccione el tipo"
        />
      </View>


      <View
        style={{ width: '48%', }}>
        <LabelForm title="Código de espacio" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
        <InputText isRequired
          value={codigo}
          onErrorChange={(err) => setErrores(prev => ({ ...prev, codigo: err }))}
          onChangeText={setCodigo}
        />
      </View>

      <Pressable
        onPress={() => setTimeOpen(true)}
        style={{ width: '48%' }}>
        <LabelForm title="Hora de ingreso" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
        <InputText isRequired
          readOnly
          onErrorChange={(err) => setErrores(prev => ({ ...prev, time: err }))}
          value={time ? formatTime(time) : 'hh : mm'}
        />
        <View
          style={FormStyle.buttonIconTime}>
          <TimeIcon size='22' color={theme === 'light' ? COLORS.zinc[400] : COLORS.zinc[500]} />
        </View>
      </Pressable>

      <Pressable
        onPress={() => setTimeOutOpen(true)}
        style={{ width: '48%', position: 'relative' }}>
        <LabelForm title="Hora de salida" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
        <InputText isRequired
          readOnly
          onErrorChange={(err) => setErrores(prev => ({ ...prev, timeOut: err }))}
          value={timeOut ? formatTime(timeOut) : 'hh : mm'}
        />
        <View
          style={FormStyle.buttonIconTime}>
          <TimeIcon size='22' color={theme === 'light' ? COLORS.zinc[400] : COLORS.zinc[500]} />
        </View>
      </Pressable>
      <ButtonAnimated
        disabled={disabled || estaDeshabilitado} opacity={0.7} backgroundColor={''} pressBackgroundColor={''} style={{
          width: '100%',
          marginTop: 15,
          paddingVertical: 13,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: 10,
          elevation: 5,
        }} onPress={handleSendSchedule} >
        <LinearGradient
          colors={[
            theme === 'light' ? COLORS.primary[400] : COLORS.primary[700],
            theme === 'light' ? COLORS.primary[700] : COLORS.primary[950],
          ]}
          style={{ ...StyleSheet.absoluteFillObject }}
        />
        <Title title={disabled ? 'Enviando horario' : 'Guardar horario'}
          variant="h6"

          style={{
            color: '#fff',
            textAlign: 'center'
          }}
        />
      </ButtonAnimated>

      <DatePicker
        collapsable
        title={'Hora de ingreso'}
        locale="es-EC"
        dividerColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]}
        is24hourSource="device"
        style={{ margin: 0, padding: 0 }}
        mode={'time'}
        date={time}
        open={timeOpen}
        modal
        onConfirm={(dt) => {
          setTime(dt)
          setTimeOpen(false)
        }}
        confirmText="Guardar"
        buttonColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[300]}
        onCancel={() => setTimeOpen(false)}
      />

      <DatePicker
        collapsable
        title={'Hora de salida'}
        locale="es-EC"
        dividerColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]}
        is24hourSource="device"
        style={{ margin: 0, padding: 0 }}
        mode={'time'}
        date={timeOut}
        open={timeOutOpen}
        modal
        onConfirm={(dt) => {
          setTimeOut(dt)
          setTimeOutOpen(false)
        }}
        confirmText="Guardar"
        buttonColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[300]}
        onCancel={() => setTimeOutOpen(false)}
      />

    </View>
  )

}

const FormStyle = StyleSheet.create({
  buttonIconTime: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: [{ translateY: `-${40}%` }],
  }
})