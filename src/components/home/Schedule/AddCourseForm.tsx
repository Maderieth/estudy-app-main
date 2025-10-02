import { useCourseStore } from "@/store/courseStore";
import { ButtonAnimated } from "@components/ui/ButtonAnimated";
import { InputText } from "@components/ui/InputText";
import { LabelForm } from "@components/ui/LabelForm";
import { SelectInput } from "@components/ui/Seletect";
import { Title } from "@components/ui/Title";
import { categoriasCarreras, COLOR_NAMES, COLORS } from "@const/constant";
import { getUserFromStorage } from "@helpers/storage";
import { LinearGradient } from "expo-linear-gradient";
import { useSQLiteContext } from "expo-sqlite";
import { useState } from "react";
import { StyleSheet, useColorScheme, View } from "react-native";
import Toast from "react-native-toast-message";
import { ModalColors } from "./ModalColors";

export function AddCourse() {
  const theme = useColorScheme()
  const db = useSQLiteContext()
  const { addCourse } = useCourseStore();
  const [course, setCourse] = useState("");
  const [abreviature, setAbreviature] = useState("");
  const [docente, setDocente] = useState("");
  const [category, setCategory] = useState(categoriasCarreras[0].value);
  const [color, setColor] = useState<(keyof typeof COLORS)>(COLOR_NAMES[3]);
  const [disabled, setDisabled] = useState(false);
  const [errores, setErrores] = useState({
    course: false,
    abreviature: false,
    docente: false,
    category: false,
  });

  const estaDeshabilitado = Object.values(errores).some(e => e);

  const reset = () => {
    setCourse('')
    setAbreviature('')
    setDocente('')
    setCategory(categoriasCarreras[0].value)
    setColor(COLOR_NAMES[3])
  }

  const handleSendCourse = async () => {
    if (course && abreviature && docente && category && color) {
      const user_id = await getUserFromStorage()
      const data = {
        name: course,
        abreviature,
        category,
        docente,
        color,
        user_id
      }
      setDisabled(true)
      try {
        await addCourse(db, data)

      } catch (error) {
        console.error('Errores al guardar a la actividad', error)
        Toast.show({
          type: 'ErrorToast',
          text1: 'No fue posible guardar el registro en estos momentos',
          visibilityTime: 2000
        });
      }
      reset()
      Toast.show({
        type: 'SuccessToast',
        text1: 'Asignatura guardada con éxito',
        visibilityTime: 2000
      });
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

    <View
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        width: '100%',
        gap: '4%',
        rowGap: 0,
        flexDirection: 'row', zIndex: 10, marginVertical: 15
      }}
    >
      <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ width: '88%' }}>
          <LabelForm title="Nombre" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
          <InputText isRequired
            value={course}
            onErrorChange={(err) => setErrores(prev => ({ ...prev, course: err }))}
            onChangeText={setCourse}
          />
        </View>

        <ModalColors handleChange={setColor} styleButton={{ width: '10%' }}
          childrenButton={
            <View style={{ width: 26, height: 26, backgroundColor: COLORS[color][600], borderRadius: 99, borderColor: COLORS[color][800], borderWidth: 1.5 }} />
          } />
      </View>
      <View
        style={{ width: '48%' }}>
        <LabelForm title="Abreviatura" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
        <InputText isRequired
          autoCapitalize="characters"
          value={abreviature}
          onErrorChange={(err) => setErrores(prev => ({ ...prev, abreviature: err }))}
          onChangeText={setAbreviature}
        />
      </View>
      <View
        style={{ width: '48%', position: 'relative' }}>
        <LabelForm title="Categoría" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
        <SelectInput
          data={categoriasCarreras}
          onChangeSelect={setCategory}
          selected={category}
          onErrorChange={(err) => setErrores(prev => ({ ...prev, category: err }))}
          placeholder="Seleccione una categoría"
        />
      </View>
      <View
        style={{ width: '100%' }}>
        <LabelForm title="Docente" isRequired style={{ color: theme === 'light' ? '#000' : COLORS.primary[200], opacity: theme === 'dark' ? 0.75 : 1 }} />
        <InputText isRequired
          value={docente}
          autoCapitalize="words"
          onErrorChange={(err) => setErrores(prev => ({ ...prev, docente: err }))}
          onChangeText={setDocente}
        />
      </View>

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
        }} onPress={handleSendCourse} >
        <LinearGradient
          colors={[
            theme === 'light' ? COLORS.primary[400] : COLORS.primary[700],
            theme === 'light' ? COLORS.primary[700] : COLORS.primary[950],
          ]}
          style={{ ...StyleSheet.absoluteFillObject }}
        />
        <Title title={disabled ? 'Enviando asignatura' : 'Guardar asignatura'}
          variant="h6"

          style={{
            color: '#fff',
            textAlign: 'center'
          }}
        />
      </ButtonAnimated>
    </View>

  )
}