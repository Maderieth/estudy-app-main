import { BLOCK_HEIGHT, COLORS } from "@/lib/constants/constant";
import { ArrowUpRightIcon } from "@assets/icons";
import { ButtonAnimated } from "@components/ui/ButtonAnimated";
import { Title } from "@components/ui/Title";
import { toHours, toMinutes } from "@helpers/timeUtils";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, useColorScheme, View } from "react-native";
import { CopilotStep, walkthroughable } from "react-native-copilot";

const CopilotView = walkthroughable(View);

export function TimeSlot({ TimeData: { id, teacher, title, end, start }, color1, color2, iteracion }: TimeSlotType) {
  const theme = useColorScheme();
  const { navigate } = useNavigation();
  const duracion = toHours(toMinutes(end) - toMinutes(start)) + 1;

  return (
    <CopilotStep text="Aquí puedes ver cada una de tus materias. Al tocar una, se mostrará su información y las actividades asociadas." order={6} name="course-slot">
      <CopilotView>
        <ButtonAnimated backgroundColor={''} pressBackgroundColor={''}
          onPress={() => navigate('DetailSchedule', { id })}
          borderRadius={10}
          style={{
            height: ((BLOCK_HEIGHT * (duracion)) + (duracion * 5.5)),
            position: 'relative',
            borderRadius: 10,
            overflow: 'hidden',
            width: '100%',
            justifyContent: 'space-between',
            paddingVertical: 13,
            paddingHorizontal: 10,
          }}
        >
          <LinearGradient
            colors={[color1, color2]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{
              ...StyleSheet.absoluteFillObject,
              opacity: theme === 'light' ? 1 : 0.5

            }}
          />
          <View
            style={{
              alignSelf: 'flex-start',
              justifyContent: 'center',
              paddingHorizontal: 12,
              paddingVertical: 3,
            }}
          >
            <View style={{
              ...StyleSheet.absoluteFillObject,
              backgroundColor: '#fff',
              borderRadius: 100,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.8,
              shadowRadius: 10,
              elevation: 5,
              opacity: theme === 'dark' ? 0.7 : 1
            }} />
            <Title title={title} variant="xs-5" style={{ color: COLORS.primary[600] }} />
          </View>
          <Title title={teacher} weight="normal" variant="sm" style={{ color: theme === 'light' ? COLORS.zinc[600] : COLORS.zinc[200] }} />
          <ArrowUpRightIcon size="18" style={{ position: 'absolute', top: 10, right: 10, }} color={theme === 'light' ? COLORS.primary[600] : COLORS.primary[300]} />
        </ButtonAnimated>
      </CopilotView>
    </CopilotStep>
  );
}