import { COLORS } from "@/lib/constants/constant";
import { useUserStore } from "@/store/userStore";
import { ButtonAnimated } from "@components/ui/ButtonAnimated";
import { Title } from "@components/ui/Title";
import { SignInConfig } from "@config/GoogleSignIn";
import { useState } from "react";

export function LogoutButton() {
  const { removeUser } = useUserStore()
  const [disabled, setDisabled] = useState(false);

  const handleLogout = () => {
    SignInConfig()
    setDisabled(true);
    removeUser()
      .then(() => setDisabled(false))
      .catch((error) => {
        console.error('Error al cerrar sesión:', error);
        setDisabled(false);
      });
  }

  return (
    <ButtonAnimated disabled={disabled} backgroundColor={COLORS.red[500]} pressBackgroundColor={COLORS.red[600]} style={{
      marginTop: 20,
      position: 'relative',
      backgroundColor: COLORS.red[500],
      borderRadius: 20,
      padding: 15,
      alignItems: 'center',
    }} onPress={handleLogout} >
      <Title title="Cerrar sesión" variant="h6" style={{ color: COLORS.primary[50] }} />
    </ButtonAnimated>
  )
}