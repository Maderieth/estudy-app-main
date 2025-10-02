import { ActivityOnCourse } from "@/database/types";
import { COLORS } from "@/lib/constants/constant";
import { useActivityStore } from "@/store/activityStore";
import { useCourseStore } from "@/store/courseStore";
import { Calendar } from "@components/ui/Calendar";
import { Title } from "@components/ui/Title";
import { useNavigation } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { useColorScheme, View } from "react-native";
import { MarkedDates } from "react-native-calendars/src/types";

const currentDate = new Date();

import {
  CopilotStep,
  walkthroughable
} from "react-native-copilot";

const CopilotView = walkthroughable(View);

export function ClassSummary() {
  const navigation = useNavigation()
  const db = useSQLiteContext();
  const theme = useColorScheme();
  const { fetchActivitys } = useActivityStore();
  const { fetchCourses } = useCourseStore();
  const [dates, setDates] = useState<MarkedDates>({})
  const [countCourse, setCountCourse] = useState(0)

  useEffect(() => {

    const fetchData = async () => {
      try {
        const activities = await fetchActivitys(db);
        const marked = processActivities(activities); // Función optimizada
        setDates(marked);

        const courses = await fetchCourses(db);
        setCountCourse(courses.length);
      } catch (e) {
        console.error('Errores', e)
      }
    }

    fetchData();
    navigation.addListener('focus', fetchData);
  }, []);

  const processActivities = (activities: ActivityOnCourse[]) => {
    return activities.reduce((acc: { [date: string]: { dots: { key: string; color: string }[] } }, event) => {
      const date = event.end_date.split('T')[0];
      acc[date] = acc[date] || { dots: [] };
      acc[date].dots.push({
        key: `${event.abreviature} - ${event.name}`,
        color: event.color
      });
      return acc;
    }, {});
  };

  return (
    <CopilotStep text="Aquí verás tus actividades organizadas por mes. También puedes consultar cuántas materias tienes registradas." order={1} name="calendar-month-view">
      <CopilotView style={{
        flexDirection: 'row',
        position: 'relative',
        backgroundColor: 'transparent',
        marginTop: 5,
        marginBottom: 20,
        gap: '5%'
      }}>
        <CopilotStep text="Desliza hacia los lados para cambiar de mes y ver las actividades programadas en cada uno." order={2} name="calendar-swipe-navigation">
          <CopilotView style={{
            width: '73%',
            height: 'auto',
            backgroundColor: theme === 'light' ? '#fff' : '#1a1c2c',
            borderRadius: 20,
            padding: 10,
            paddingBottom: 15,
            zIndex: 20
          }}>
            <Calendar dates={dates} />
          </CopilotView>
        </CopilotStep>
        <View style={{
          position: 'relative',
          width: '22%',
          backgroundColor: theme === 'light' ? '#fff' : '#1a1c2c',
          borderRadius: 20,
          justifyContent: 'center', // centra verticalmente
          alignItems: 'center',      // centra horizontalmente los textos
          zIndex: 10
        }}>
          <Title title={(new Intl.DateTimeFormat('es-EC', {
            weekday: 'short',
          }).format(currentDate)).split('.')[0]} variant="h4/5" style={{ textTransform: 'capitalize', color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300] }} weight="extrabold" />
          <View style={{ marginTop: 10, padding: 0 }}>
            <Title title='Materias' variant="h6" style={{ width: '100%', textAlign: 'center', color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300] }} />
            <Title title={countCourse.toString()} variant="h3" style={{ marginHorizontal: 'auto', color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300], marginVertical: 5 }} weight="extrabold" />

          </View>
        </View>
      </CopilotView>
    </CopilotStep >
  )
}