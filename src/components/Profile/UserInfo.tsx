import { User } from "@/database/types";
import { COLORS } from "@/lib/constants/constant";
import { useUserStore } from "@/store/userStore";
import { EdithIcon } from "@assets/icons";
import { UpdatedUser } from "@components/Profile/updatedUser";
import { Title } from "@components/ui/Title";
import { useNavigation } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { Image, useColorScheme, View } from "react-native";
import { SkeletonUser } from "./skeletUserInfo";

export function UserInfo() {
  const navigation = useNavigation()
  const theme = useColorScheme();
  const [user, setUser] = useState<User>()
  const db = useSQLiteContext();
  const { fetchUser, user: id } = useUserStore();
  const [load, setLoad] = useState(true);

  const loadInfo = () => {
    fetchUser(db, id as string)
      .then((user) => setUser(user as User))
      .finally(() => setLoad(false))
  }

  useEffect(() => {
    loadInfo()

    navigation.addListener('focus', loadInfo);
  }, [id])

  if (load) return <SkeletonUser />

  return (
    <View style={{ position: 'relative', gap: 20, marginTop: 15 }} >
      {
        !/^[^-]*$/.test(user?.id as string) && <UpdatedUser data={id as string} handleReminders={loadInfo} styleButton={{ position: 'absolute', top: -68, right: 10, zIndex: 20 }} >
          <EdithIcon color="#fff" size={30} stroke={2} />
        </UpdatedUser>
      }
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
          <Image
            style={[user?.photo ? { height: 130, width: 130 } : { height: 170, width: 170 }]}
            source={user?.photo ? { uri: user.photo } : require('@/../assets/user-profile.png')}
          />
        </View>
        <View
          style={{ position: 'relative', zIndex: 4, flexDirection: 'column', justifyContent: 'space-between' }}
        >
          <View style={{ width: '90%', alignItems: 'center' }}>
            <Title title={user?.name ? user?.name : 'Sin definir'} variant="h3" style={{
              color: theme === 'light' ? '#000' : COLORS.primary[200],
              opacity: theme === 'dark' ? 0.75 : 1,
              marginBottom: 8, textAlign: 'center'
            }} />
            <Title title={user?.email as string} variant="h5" style={{
              color: COLORS.primary[100],
              opacity: theme === 'dark' ? 0.75 : 1,
              marginBottom: 5, textAlign: 'center'
            }} />
          </View>
        </View>
      </View>
    </View>
  )
}