import { COLORS } from "@/lib/constants/constant";
import { ClassSummary } from "@components/home/ClassSummary";
import { Reminders } from "@components/home/Reminders/Reminders";
import { Schedule } from "@components/home/Schedule/Schedule";
import { StatusBar as StatBar } from "expo-status-bar";
import { ScrollView, StatusBar, useColorScheme } from "react-native";

export function HomeScreen() {
  const theme = useColorScheme();

  return (<>
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{
        position: 'relative',
        flexDirection: 'column',
        gap: 50,
        paddingHorizontal: 20,
        paddingBottom: 10,
        zIndex: 999
      }}>
      <StatBar style="light" />
      <StatusBar backgroundColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]} />
      <ClassSummary />
      <Schedule />
      <Reminders />
    </ScrollView >
  </>
  );
}