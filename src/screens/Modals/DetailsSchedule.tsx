import { COLORS } from "@/lib/constants/constant";
import { StatusBar as StatBar } from "expo-status-bar";
import { useState } from "react";
import { StatusBar, StyleSheet, useColorScheme, View } from "react-native";

import { PlusIcon } from "@assets/icons";
import { ActivityList } from "@components/Activity/ActivityList";
import { AddActivity } from "@components/Activity/AddActivity";
import { CourseBlock } from "@components/Course/CourseBlock";
import { InputText } from "@components/ui/InputText";
import { Title } from "@components/ui/Title";
import { ParamListBase, RouteProp } from "@react-navigation/native";
import { useDebouncedCallback } from "use-debounce";


type Props = {
  route: RouteProp<ParamListBase, 'DetailSchedule'>;
};

export function Details(props: Props) {
  const { id } = props.route.params as { id: string }
  const theme = useColorScheme();
  const [inputText, setInputText] = useState('');
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const debounced = useDebouncedCallback((value) => {
    setSearch(value);
  }, 500);

  return (
    <View style={{ padding: 20, paddingVertical: 10, gap: 33, flex: 1 }}>
      <StatBar style="light" />
      <StatusBar backgroundColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]} />

      <CourseBlock id={id} />

      <View style={[{ position: 'relative', gap: 5, zIndex: 2 }]}>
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

      <View style={{ flex: 1, zIndex: 5 }}>
        <Title title="Actividades" variant="h4" style={{ color: theme === 'light' ? COLORS.zinc[50] : COLORS.primary[100], opacity: theme === 'dark' ? 0.75 : 1, marginBottom: 8 }} />
        <ActivityList handleLoading={setLoading} loading={loading} course={id} search={search} />
      </View >

      <AddActivity
        styleLinear={{
          ...StyleSheet.absoluteFillObject,
          borderRadius: 25
        }}
        colorLinear={[
          theme === 'light' ? COLORS.primary[400] : COLORS.primary[700],
          theme === 'light' ? COLORS.primary[700] : COLORS.primary[950],
        ]}
        styleButton={{
          position: 'absolute',
          bottom: 20,
          right: 20,
          zIndex: 10,
          padding: 10
        }}>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <PlusIcon color="#fff" size="26" />
        </View>
      </AddActivity>

    </View>
  )
}