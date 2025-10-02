import { COLORS } from "@/lib/constants/constant";
import { getDaysWeeks } from "@/lib/helpers/timeUtils";
import { PlusIcon } from "@assets/icons";
import { ButtonAnimated } from "@components/ui/ButtonAnimated";
import { Title } from "@components/ui/Title";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from "react";
import { StyleSheet, useColorScheme, View } from "react-native";
import { DayTabs } from "./DayTabs";
import { TimeBlocks } from "./TimeBlocks";

import {
  CopilotStep,
  walkthroughable
} from "react-native-copilot";

const CopilotView = walkthroughable(View);

export function Schedule() {
  const theme = useColorScheme();
  const navigation = useNavigation();
  const [daysSelect, setDaysSelect] = useState(getDaysWeeks())

  return (
    <View style={{ zIndex: 1, marginBottom: 20 }}>
      <View style={{ width: '100%', flexDirection: 'row', height: 50, borderRadius: 25, justifyContent: 'space-between', alignItems: 'center' }}>
        <Title title='Horario de Clases' variant="h4/5" style={{ color: theme === 'light' ? '#fff' : COLORS.primary[100] }} />
        <CopilotStep text="Aquí puedes registrar tus asignaturas y los días en que tienes clases. Es el primer paso para organizar tu horario." order={4} name="schedule-add">
          <CopilotView>
            <ButtonAnimated onPress={() => navigation.navigate('AddHorario')} backgroundColor={'transparent'} pressBackgroundColor={'transparent'}
              style={{
                paddingVertical: 6,
                paddingHorizontal: 15,
              }} >
              <LinearGradient
                colors={[
                  theme === 'light' ? COLORS.zinc[400] : '#33426b',
                  theme === 'light' ? COLORS.zinc[700] : '#11121C'
                ]}
                style={{
                  ...StyleSheet.absoluteFillObject,
                  borderRadius: 25,
                }}
              />
              <View style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <PlusIcon color="#fff" size="14" />
                <Title title='Horario' weight="normal" variant="sm" style={{ marginLeft: 5, color: theme === 'light' ? '#fff' : COLORS.primary[100] }} />
              </View>
            </ButtonAnimated>
          </CopilotView>
        </CopilotStep>
      </View>

      <CopilotStep text="En esta sección verás todas las materias programadas para el día que seleccionaste." order={5} name="schedule-list">
        <CopilotView
          style={{
            width: '100%',
            backgroundColor: theme === 'light' ? '#fff' : '#1a1c2c',
            borderRadius: 20,
            padding: 15,
            justifyContent: 'center',
            alignItems: 'center'
          }}>
          <DayTabs daysSelected={daysSelect} handleChange={setDaysSelect} days={[
            { id: 1, name: 'Lunes', },
            { id: 2, name: "Martes" },
            { id: 3, name: 'Miércoles' },
            { id: 4, name: 'Jueves' },
            { id: 5, name: 'Viernes' },
          ]} />
          <TimeBlocks days={daysSelect} />
        </CopilotView>
      </CopilotStep>
    </View >
  )
}
