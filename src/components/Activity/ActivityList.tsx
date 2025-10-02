import { ActivityOnCourse } from "@/database/types";
import { useActivityStore } from "@/store/activityStore";
import { ActivitySlot } from "@components/Activity/ActivitySlot";
import LoadingLetters from "@components/ui/LoadLetters";
import { Title } from "@components/ui/Title";
import { COLORS } from "@const/constant";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useMemo, useState } from "react";
import { FlatList } from "react-native";

export function ActivityList(
  { search, course, date, loading, handleLoading, status, handleCount }:
    { search: string, course: string, date?: string, handleCount?: (c: number) => void, handleLoading: (l: boolean) => void, loading: boolean, status?: string }) {
  const db = useSQLiteContext();
  const { fetchActivitys } = useActivityStore();
  const [isLoad, setIsLoad] = useState(true)
  const [activities, setActivities] = useState<ActivityOnCourse[]>([]);

  const loadActivities = (searchText = search, courseId = course, fecha = date, statusSelected = status) => {
    handleLoading(true);
    setIsLoad(true)
    const course = courseId !== 'all' ? courseId : undefined;
    fetchActivitys(db, searchText, course, statusSelected, fecha).then((ac) => {
      setActivities(ac)
      handleCount && handleCount(ac.length)
      handleLoading(false)
    })
      .finally(() => setIsLoad(false))
  };

  useEffect(() => {
    loadActivities()
  }, [course, search, status])

  const formaterActivities = useMemo(() => activities.map((act) =>
    ({ id: act.id, title: act.name, fecha: act.end_date, push: act.id_push_notify, status: act.status, materia: { abreviatura: act.abreviature, color: act.color, category: act.category } })), [activities])

  if (isLoad) return <LoadingLetters style={{}} letters={['C', 'a', 'r', 'g', 'a', 'n', 'd', 'o']} />

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={formaterActivities}
      contentContainerStyle={{ display: 'flex', flexDirection: 'column', gap: 10 }}
      ListEmptyComponent={<Title title='No hay materias para estos días' variant="h6" style={{ textAlign: 'center', color: COLORS.zinc[200], paddingVertical: 6 }} />}
      renderItem={({ item: activity, index }) => (<ActivitySlot key={index} data={activity} handleLoad={loadActivities} />)}
      onRefresh={() => loadActivities()}
      refreshing={loading}
    />
  )
}