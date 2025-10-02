import { CheckMarkIcon, ErrorIcon, InfoIcon, WifiIcon } from "@assets/icons";
import { Title } from "@components/ui/Title";
import { COLORS, TITLE } from "@const/constant";
import { BlurView } from "expo-blur";
import { Text, View } from "react-native";
import { ToastConfig } from "react-native-toast-message";

export const toastConfig: ToastConfig = {
  SuccessToast: ({ text1, text2 }) => (
    <BlurView intensity={85} style={{
      width: '90%',
      paddingHorizontal: 15,
      paddingVertical: 20,
      flexDirection: 'row',
      alignItems: 'center',
      overflow: 'hidden',
      borderRadius: 20,
      gap: 15,
      zIndex: 999
    }} tint='systemChromeMaterial' >
      <CheckMarkIcon color="green" size={28} />
      <View>
        <Title title={text1 as string} variant="md" style={{ color: '#000' }} />
        {
          text2 && <Title title={text1 as string} variant="xs-5" style={{ color: '#bbb' }} />
        }
      </View>
    </BlurView>
  ),
  ErrorToast: ({ text1, text2 }) => (
    <BlurView intensity={85} style={{
      width: '90%',
      paddingHorizontal: 15,
      paddingVertical: 20,
      flexDirection: 'row',
      alignItems: 'center',
      overflow: 'hidden',
      borderRadius: 20,
      gap: 15,
      zIndex: 999
    }} tint='systemChromeMaterial' >
      <ErrorIcon color="red" size={28} />
      <View>
        <Title title={text1 as string} variant="md" style={{ color: '#000' }} />
        {
          text2 && <Title title={text1 as string} variant="xs-5" style={{ color: '#bbb' }} />
        }
      </View>
    </BlurView>
  ),
  InfoToast: ({ text1, text2 }) => (
    <BlurView intensity={85} style={{
      width: '90%',
      paddingHorizontal: 15,
      paddingVertical: 20,
      flexDirection: 'row',
      alignItems: 'center',
      overflow: 'hidden',
      borderRadius: 20,
      gap: 15,
      zIndex: 999
    }} tint='systemChromeMaterial' >
      <InfoIcon color={COLORS.primary[600]} size={28} />
      <View>
        <Title title={text1 as string} variant="md" style={{ color: '#000' }} />
        {
          text2 && <Title title={text1 as string} variant="xs-5" style={{ color: '#bbb' }} />
        }
      </View>
    </BlurView>
  ),
  NotWifi: ({ text1, text2 }) => (
    <BlurView intensity={85} style={{
      width: '90%',
      paddingHorizontal: 15,
      paddingVertical: 20,
      flexDirection: 'row',
      alignItems: 'center',
      overflow: 'hidden',
      borderRadius: 20,
      gap: 15,
      zIndex: 999
    }} tint='systemChromeMaterial' >
      <WifiIcon color={'red'} size={'28'} type="off" />
      <View>
        <Title title={text1 as string} variant="md" style={{ color: '#000' }} />
        {
          text2 && <Title title={text1 as string} variant="xs-5" style={{ color: '#bbb' }} />
        }
      </View>
    </BlurView>
  ),
  Wifi: ({ text1, text2 }) => (
    <BlurView intensity={85} style={{
      width: '90%',
      paddingHorizontal: 15,
      paddingVertical: 20,
      flexDirection: 'row',
      alignItems: 'center',
      overflow: 'hidden',
      borderRadius: 20,
      gap: 15,
      zIndex: 999
    }} tint='systemChromeMaterial' >
      <WifiIcon color={COLORS.primary[600]} size={'28'} type="on" />
      <View>
        <Title title={text1 as string} variant="md" style={{ color: '#000' }} />
        {
          text2 && <Title title={text1 as string} variant="xs-5" style={{ color: '#bbb' }} />
        }
      </View>
    </BlurView>
  )
};