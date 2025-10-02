import { Course } from "@/database/types";
import { useCourseStore } from "@/store/courseStore";
import { ChipSingle } from "@components/Chip";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";

export function CourseChips({ selected, handleChange }: { selected: string, handleChange: (txt: string) => void }) {
  const db = useSQLiteContext();
  const { fetchCourses } = useCourseStore();
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    fetchCourses(db)
      .then((cr) => setCourses(cr))
  }, [])
  const formatCourse = useMemo(() => courses.map((course) => ({ id: course.id, name: course.abreviature })), [courses])

  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {
        [{ id: 'all', name: 'Todas' }, ...formatCourse]
          .map(({ id, name }) =>
            <ChipSingle key={id} id={id} name={name} handleChange={handleChange} selected={selected === id} />
          )
      }
    </View>
  )
}