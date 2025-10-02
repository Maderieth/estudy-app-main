import { COLORS } from "@/lib/constants/constant";
import BounceAnimated from "@components/ui/Bounce";
import { Title } from "@components/ui/Title";
import { useColorScheme, View } from "react-native";

export function SkeletonUser() {
  const theme = useColorScheme();
  return (
    <View style={{ position: 'relative', gap: 20, marginTop: 15 }} >
      <View
        style={{
          flexDirection: 'column',
          width: '100%',
          gap: 25,
          alignItems: 'center'
        }}>
        <View
          style={{
            top: -10,
            inset: '50%',
            transform: [
              { translateX: -75 },  // mueve hacia izquierda la mitad del ancho
            ],
            height: 150,
            backgroundColor: theme === 'light' ? COLORS.primary[700] : COLORS.primary[950],
            opacity: 0.6,
            width: 150,
            borderRadius: 99,
            position: 'absolute',
            zIndex: 1
          }}
        />
        <View style={{
          marginHorizontal: 'auto',
          height: 130,
          width: 130,
          borderRadius: 99,
          position: 'relative',
          zIndex: 2,
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden'
        }}>
          <BounceAnimated
            style={{ height: 130, width: 130 }}
          />
        </View>
        <View
          style={{ position: 'relative', zIndex: 4, flexDirection: 'column', justifyContent: 'space-between' }}
        >
          <View style={{ width: '100%', alignItems: 'center',  }}>
            <BounceAnimated
              style={{ height: 27, marginBottom: 8, width: 250, borderRadius: 99 }}
            />
            <BounceAnimated
              style={{ height: 18, marginBottom: 5, width: 150, borderRadius: 99 }}
            />
          </View>
        </View>
      </View>
    </View>
  )
}