import { COLORS, StatusActivity } from "@/lib/constants/constant";
import { PlusIcon } from "@assets/icons";
import { ActivityList } from "@components/Activity/ActivityList";
import { CourseChips } from "@components/Course/CourseList";
import { CourseDescription } from "@components/home/CourseDescription";
import { InputText } from "@components/ui/InputText";
import { Title } from "@components/ui/Title";
import { StatusBar as StatBar } from "expo-status-bar";
import { useState } from "react";
import { StatusBar, StyleSheet, useColorScheme, View } from "react-native";
import { CopilotStep, walkthroughable } from "react-native-copilot";
import { useDebouncedCallback } from "use-debounce";
import { AddActivity } from "../components/Activity/AddActivity";

const CopilotView = walkthroughable(View);

export function ActivityScreen() {
  const theme = useColorScheme();
  const [selectedMateria, setSelectedMateria] = useState('all')
  const [selected, setSelected] = useState(StatusActivity[0].value)
  const [search, setSearch] = useState('')
  const [inputText, setInputText] = useState('');
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)

  const debounced = useDebouncedCallback((value) => {
    setSearch(value);
  }, 500);

  return (
    <>
      <View style={{ flex: 1, zIndex: 1, position: 'relative', paddingHorizontal: 20, paddingVertical: 10, gap: 35, flexDirection: 'column', display: 'flex' }} >
        <StatBar style="light" />
        <StatusBar backgroundColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]} />

        <CourseDescription count={count} selected={selected} handleChange={setSelected} />

        <View style={[{ position: 'relative', zIndex: 2 }]}>
          <CopilotStep text="Utiliza este campo para buscar actividades por su nombre y encontrarlas rápidamente."
            order={11}
            name="filter-activity">
            <CopilotView>
              <View style={{ width: '100%', flexDirection: 'row', marginBottom: 6, borderRadius: 25, justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <Title title="Buscar" variant="h5" style={{ color: theme === 'light' ? COLORS.zinc[100] : COLORS.primary[100], opacity: theme === 'dark' ? 0.75 : 1 }} />
                <CopilotStep text="Aquí puedes agregar nuevas actividades y configurar recordatorios para que se te notifique a tiempo."
                  order={10}
                  name="add-activity">
                  <CopilotView>
                    <AddActivity
                      styleLinear={{
                        ...StyleSheet.absoluteFillObject,
                        borderRadius: 25
                      }}
                      colorLinear={[
                        theme === 'light' ? COLORS.zinc[400] : '#33426b',
                        theme === 'light' ? COLORS.zinc[700] : '#11121C'
                      ]}
                      styleButton={{
                        paddingVertical: 6,
                        paddingHorizontal: 15,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }} >
                      <View style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                        <PlusIcon color="#fff" size="14" />
                        <Title title='Actividad' weight="normal" variant="sm" style={{ marginLeft: 5, color: theme === 'light' ? '#fff' : COLORS.primary[100] }} />
                      </View>
                    </AddActivity>
                  </CopilotView>
                </CopilotStep>
              </View>
              <InputText
                value={inputText}
                onChangeText={(txt) => {
                  setLoading(true)
                  setInputText(txt)
                  debounced(txt)
                }}
              />
            </CopilotView>
          </CopilotStep>
          <CopilotStep text="Aquí puedes ver todas tus asignaturas y filtrar las actividades por cada una de ellas."
            order={12}
            name="list-courses">
            <CopilotView>
              <CourseChips handleChange={setSelectedMateria} selected={selectedMateria} />
            </CopilotView>
          </CopilotStep>
        </View>

        <View style={{ flex: 1 }} >
          <Title title='Actividades' variant="h4/5" style={{ color: theme === 'light' ? COLORS.zinc[50] : COLORS.primary[100], opacity: theme === 'dark' ? 0.75 : 1, marginBottom: 8 }} />
          <CopilotStep text="En esta sección puedes visualizar todas tus actividades registradas de forma general."
            order={13}
            name="list-activity">
            <CopilotView>
              <ActivityList handleCount={setCount} status={selected} handleLoading={setLoading} loading={loading} course={selectedMateria} search={search} />
            </CopilotView>
          </CopilotStep>
        </View>
      </View>
    </>
  );
}
