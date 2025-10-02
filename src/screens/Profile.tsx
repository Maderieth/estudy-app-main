import { COLORS } from "@/lib/constants/constant";
import { LogoutButton } from "@components/ButtonLogout";
import { Preference } from "@components/Profile/preference";
import { UserInfo } from "@components/Profile/UserInfo";
import { StatusBar as StatBar } from "expo-status-bar";
import { StatusBar, useColorScheme, View } from "react-native";

export function ProfileScreen() {
  const theme = useColorScheme();

  return (<>
    <View style={{ padding: 20, paddingVertical: 10, gap: 33, flex: 1, paddingBottom: 25 }}>
      <StatBar style="light" />
      <StatusBar backgroundColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[900]} />

      <UserInfo />

      <Preference />

      <LogoutButton />

    </View>
  </>
  );
}