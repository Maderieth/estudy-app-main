import { useCourseStore } from "@/store/courseStore";
import { ArrowDownIcon } from "@assets/icons";
import { AddCourse } from "@components/home/Schedule/AddCourseForm";
import { AddSchedule } from "@components/home/Schedule/AddScheduleForm";
import { AccordionItem } from "@components/ui/AcordionItem";
import { Title } from "@components/ui/Title";
import { COLORS } from "@const/constant";
import { useSQLiteContext } from "expo-sqlite";
import { StatusBar as StatBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StatusBar, useColorScheme, View } from "react-native";
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";


export function AddHorario() {
  const db = useSQLiteContext()
  const { fetchCourses } = useCourseStore()
  const theme = useColorScheme()
  const openCourse = useSharedValue(true);
  const openSchedule = useSharedValue(false);
  const [courses, setCourses] = useState<{ label: string, value: string }[]>([])

  const loadCourses = () => {
    fetchCourses(db)
      .then((course) => {
        const format = course.map((c) => ({ label: c.name, value: c.id }))
        setCourses(format)
      })
  }

  useEffect(() => loadCourses(), [])

  const ArrowCourse = useAnimatedStyle(() => {
    const moveValue = interpolate(Number(openCourse.value), [0, 2], [2, 4]);
    const translateValue = withTiming(moveValue, { duration: 800 });
    const rotateValue = openCourse.value ? '0deg' : '-90deg';

    return {
      transform: [
        { translateX: translateValue },
        { rotate: withTiming(rotateValue) },
      ],
    };
  });

  const ArrowSchedule = useAnimatedStyle(() => {
    const moveValue = interpolate(Number(openSchedule.value), [0, 2], [2, 4]);
    const translateValue = withTiming(moveValue, { duration: 800 });
    const rotateValue = openSchedule.value ? '0deg' : '-90deg';

    return {
      transform: [
        { translateX: translateValue },
        { rotate: withTiming(rotateValue) },
      ],
    };
  });

  const handleViewAccordion = () => {
    loadCourses()
    openCourse.value = !openCourse.get();
    openSchedule.value = !openSchedule.get();
  }

  return (
    <ScrollView style={{
      zIndex: 10,
      flex: 1,
      display: 'flex',
      flexDirection: 'column'
    }}
      showsVerticalScrollIndicator={false}
    >
      <StatBar style="light" />
      <StatusBar backgroundColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]} />

      <AccordionItem name={
        <Pressable style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }} onPress={handleViewAccordion}>
          <Title title="Asignatura" variant="h3/5" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300] }} />
          <View style={{
            display: 'flex',
            zIndex: 1,
            alignItems: 'center',
            alignContent: 'center'
          }} >
            <Animated.View style={[{ marginRight: 5 }, ArrowCourse]} >
              <ArrowDownIcon color={theme === 'dark' ? COLORS.primary[300] : COLORS.primary[600]} size="25" stroke={2} />
            </Animated.View>
          </View>
        </Pressable>
      } isExpanded={openCourse} style={{
        zIndex: 10,
        backgroundColor: theme === 'light' ? COLORS.primary[50] : '#1a1c2c',
        marginHorizontal: 20,
        borderRadius: 25,
        paddingVertical: 15,
        paddingHorizontal: 20,
      }} viewKey="1" >
        <AddCourse />
      </AccordionItem >

      <AccordionItem name={
        <Pressable style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }} onPress={handleViewAccordion}>
          <Title title="Horario" variant="h3/5" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300] }} />
          <View style={{
            display: 'flex',
            zIndex: 1,
            alignItems: 'center',
            alignContent: 'center'
          }} >
            <Animated.View style={[{ marginRight: 5 }, ArrowSchedule]} >
              <ArrowDownIcon color={theme === 'dark' ? COLORS.primary[300] : COLORS.primary[600]} size="25" stroke={2} />
            </Animated.View>
          </View>
        </Pressable>
      } isExpanded={openSchedule} style={{
        zIndex: 10,
        backgroundColor: theme === 'light' ? COLORS.primary[50] : '#1a1c2c',
        marginHorizontal: 20,
        borderRadius: 25,
        paddingVertical: 15,
        paddingHorizontal: 20,
        marginVertical: 25
      }} viewKey="1" >
        <AddSchedule course={courses} />
      </AccordionItem >
    </ScrollView >
  )
}