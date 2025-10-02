import { BLOCK_HEIGHT, COLORS, COLORS_DEFAULT } from "@/lib/constants/constant";
import { useScheduleStore } from "@/store/scheduleStore";
import LoadingLetters from "@components/ui/LoadLetters";
import { Title } from "@components/ui/Title";
import { formatearHorario } from "@helpers/timeUtils";
import { useNavigation } from "@react-navigation/native";
import * as AsyncStorage from "expo-secure-store";
import { useSQLiteContext } from "expo-sqlite";
import { isEmpty } from 'lodash';
import { useEffect, useState } from "react";
import { StyleSheet, useColorScheme, View } from "react-native";
import { TimeSlot } from "./TimeSlot";

export function TimeBlocks({ days }: { days: number[] }) {
  const navigation = useNavigation()
  const db = useSQLiteContext();
  const theme = useColorScheme();
  const { fetchSchedulesOfDay } = useScheduleStore()
  const [colors, setColors] = useState<(keyof typeof COLORS)[]>([]);
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<{
    hora: string;
    materias: ({
      id: string;
      start: string;
      end: string;
      title: string;
      teacher: string;
      duracion: number;
    } | null)[];
  }[]>([]);

  const loadColors = () => {
    AsyncStorage.getItemAsync(COLORS_DEFAULT)
      .then((stored) => {
        if (stored) {
          setColors(JSON.parse(stored));
        }
      })
  }

  useEffect(() => {
    setLoading(true);

    const loadData = async () => {
      const storedColors = await AsyncStorage.getItemAsync(COLORS_DEFAULT);
      if (storedColors) setColors(JSON.parse(storedColors));
      loadColors()
      const schedules = await fetchSchedulesOfDay(db, {
        in: days[0].toString(),
        out: days[1].toString()
      });

      setData(formatearHorario(schedules));
      setLoading(false);
    };

    loadData();

    navigation.addListener('focus', loadData);
  }, [days]);

  if (loading) return <LoadingLetters style={{
    paddingVertical: 5,
    zIndex: 10,
    width: '100%',
    overflow: 'hidden',
    justifyContent: 'center'
  }} size={15} letters={['C', 'a', 'r', 'g', 'a', 'n', 'd', 'o']} />;

  if (isEmpty(data)) return <Title title='No hay materias para estos días' variant="sm-5" style={{ textAlign: 'center', color: theme === 'light' ? COLORS.zinc[500] : COLORS.zinc[200], padding: 6 }} />

  return (
    <View
      style={{
        paddingBottom: 5,
        zIndex: 10,
        width: '100%',
        overflow: 'hidden',
        height: 'auto',
        marginTop: 7
      }}>
      {data.map(({ hora, materias }, idx) => {
        const color = COLORS[colors[idx]][200];
        return (
          <View
            key={idx}
            style={{ flexDirection: 'row', gap: '4%', marginBottom: data.length <= (idx + 1) ? 0 : 8, height: BLOCK_HEIGHT }}
          >
            <View
              style={{
                width: '16%',
                height: BLOCK_HEIGHT,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 10,
                overflow: 'hidden',
              }}
            >
              <View
                style={{
                  ...StyleSheet.absoluteFillObject,
                  backgroundColor: color,
                  opacity: theme === 'light' ? 1 : 0.4,
                }}
              />
              <Title title={hora} variant="xs-5" style={{ color: theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[200] }} />
            </View>

            <View style={{ width: '80%', flexDirection: 'row', gap: '4%', position: 'relative' }}>
              {
                materias.length <= 0 ? null : (
                  <>
                    <View style={{ position: 'relative', width: '48%' }}>
                      {materias[0] &&
                        (
                          <TimeSlot
                            color1={COLORS[colors[idx]]['300']}
                            color2={COLORS[colors[idx]]['100']}
                            TimeData={materias[0]}
                            iteracion={idx}
                          />
                        )
                      }
                    </View>
                    <View style={{ position: 'relative', width: '48%' }}>
                      {materias[1] &&
                        (
                          <TimeSlot
                            color1={COLORS[colors[idx]]['300']}
                            color2={COLORS[colors[idx]]['100']}
                            TimeData={materias[1]}
                            iteracion={idx}
                          />
                        )
                      }
                    </View>
                  </>
                )
              }
            </View>
          </View>
        )
      })}
    </View>
  );
};