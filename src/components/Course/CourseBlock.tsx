import { CourseGroupActivities } from "@/database/types";
import { useCourseStore } from "@/store/courseStore";
import { Title } from "@components/ui/Title";
import { COLORS } from "@const/constant";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { useColorScheme, View } from "react-native";

export function CourseBlock({ id }: { id: string }) {
  const theme = useColorScheme()
  const db = useSQLiteContext()
  const { fetchCourseGroupByActivities } = useCourseStore()
  const [course, setCourse] = useState<CourseGroupActivities>()

  useEffect(() => {
    fetchCourseGroupByActivities(db, id)
      .then((cr) => {
        setCourse(cr)
      })
  }, [])

  return (
    <View style={{ position: 'relative', gap: 20 }}
    >
      <View
        style={{
          flexDirection: 'row',
          width: '100%',
          gap: 13,
          display: 'flex',
          flexWrap: "wrap",
          position: 'relative',
        }}>
        <View
          style={{
            top: -5,
            left: -5,
            height: 100,
            backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c',
            opacity: 0.4,
            width: 100,
            borderRadius: 99,
            position: 'absolute',
            zIndex: 1
          }}
        />
        <View style={{
          height: 90,
          width: 90,
          backgroundColor: theme === 'light' ? COLORS.primary[50] : '#1a1c2c',
          borderRadius: 99,
          position: 'relative',
          zIndex: 2,
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <Title title={`${course?.activity_total ?? ''}`} variant="h2" style={{ marginBottom: 5, color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200] }} />
        </View>
        <View
          style={{ paddingLeft: 5, position: 'relative', zIndex: 4, flexDirection: 'column', justifyContent: 'space-between', width: '72%' }}
        >
          <View>
            <Title title={course?.name ?? ''} variant="h3" style={{ marginBottom: 15, color: theme === 'light' ? '#000' : COLORS.primary[300] }} />
            <Title title={course?.docente ?? ''} variant="h4/5" style={{ color: theme === 'light' ? COLORS.primary[100] : COLORS.primary[200], marginBottom: 2 }} />
          </View>
        </View>
      </View>
    </View>
  )
}