import { COLORS } from "@/lib/constants/constant";
import { ParamListBase, RouteProp, useNavigation } from "@react-navigation/native";
import { StatusBar as StatBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { StatusBar, useColorScheme, View } from "react-native";

import { ActivityList } from "@components/Activity/ActivityList";
import { CourseChips } from "@components/Course/CourseList";
import { InputText } from "@components/ui/InputText";
import { Title } from "@components/ui/Title";
import { capitalizeFirstLetter } from "@helpers/timeUtils";
import { useDebouncedCallback } from "use-debounce";

type Props = {
  route: RouteProp<ParamListBase, 'DetailsScheduleDate'>;
};

export function DetailsDateSchedule(props: Props) {
  const theme = useColorScheme();
  const nav = useNavigation();
  const [inputText, setInputText] = useState('');
  const [selected, setSelected] = useState('all')
  const [search, setSearch] = useState('')
  const { date } = props.route.params as { date: string };
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const info = date.split('-')
    const fechaLocal = new Date(Number(info[0]), Number(info[1]) - 1, Number(info[2]))
    nav.setOptions({

      title: capitalizeFirstLetter(new Intl.DateTimeFormat('es-EC', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }).format(fechaLocal))
    })
  }, [date])

  const debounced = useDebouncedCallback((value) => {
    setSearch(value);
  }, 500);

  return (
    <View style={{ padding: 20, paddingVertical: 10, gap: 33, flex: 1 }}>
      <StatBar style="light" />
      <StatusBar backgroundColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]} />
      <View style={[{ position: 'relative', gap: 10, zIndex: 2 }]}>
        <View>
          <Title title="Buscar" variant="h5" style={{ color: theme === 'light' ? COLORS.zinc[100] : COLORS.primary[100], opacity: theme === 'dark' ? 0.75 : 1, marginBottom: 5 }} />
          <InputText
            value={inputText}
            onChangeText={(txt) => {
              setLoading(true)
              setInputText(txt)
              debounced(txt)
            }}
          />
        </View>
        <CourseChips handleChange={setSelected} selected={selected} />
      </View>

      <View style={{ flex: 1, zIndex: 3 }} >
        <Title title='Actividades' variant="h4/5" style={{ color: theme === 'light' ? COLORS.zinc[50] : COLORS.primary[100], opacity: theme === 'dark' ? 0.75 : 1, marginBottom: 8 }} />
        <ActivityList handleLoading={setLoading} loading={loading} course={selected} date={date} search={search} />
      </View>
    </View>
  )
}