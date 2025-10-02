import { useActivityStore } from "@/store/activityStore"
import { WarningIcon } from "@assets/icons"
import { CateogoryIcon } from "@assets/icons/categories"
import { ButtonAnimated } from "@components/ui/ButtonAnimated"
import { Title } from "@components/ui/Title"
import { categoryIcon, COLORS, Status } from "@const/constant"
import { FechaEstado } from "@helpers/timeUtils"
import { LinearGradient } from "expo-linear-gradient"
import { useSQLiteContext } from "expo-sqlite"
import { useState } from "react"
import { PixelRatio, StyleSheet, TextStyle, useColorScheme, Vibration, View } from "react-native"
import { CopilotStep, walkthroughable } from "react-native-copilot"
import {
  ConfirmDialog
} from 'react-native-simple-dialogs'
import { UpdateActivity } from "./UpdateActivity"

const CopilotView = walkthroughable(View);

const textDecoration: Record<Status, TextStyle['textDecorationLine']> = {
  complete: 'line-through',
  missed: 'none',
  pending: 'none'
};
const textColor: Record<Status, TextStyle['color']> = {
  complete: COLORS['Persian-Green'][600],
  missed: COLORS.red[600],
  pending: COLORS.primary[600]
};

export function ActivitySlot(
  { data: { id, status, fecha, push, materia: { abreviatura, color, category }, title }, handleLoad }:
    {
      data: {
        id: string, status: string, push: string | undefined, title: string, fecha: string, materia:
        { abreviatura: string, color: string, category: string }
      }, handleLoad: () => void
    }
) {
  const db = useSQLiteContext()
  const { deleteActivity } = useActivityStore()
  const theme = useColorScheme();
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  return (<>
    <CopilotStep text="Aquí puedes visualizar tus actividades. Toca una para editarla o mantén presionado si deseas eliminarla."
      order={14}
      name="activity-slot">
      <CopilotView>
        <ButtonAnimated
          onLongPress={() => { Vibration.vibrate([0, 50]), setShowConfirm(true) }}
          backgroundColor={theme === 'light' ? '#fff' : '#1a1c2c'}
          pressBackgroundColor={theme === 'light' ? '#fff' : '#1a1c2c'}
          onPress={() => setShowUpdateModal(true)}
          style={{
            display: 'flex',
            flexDirection: 'row',
            padding: 14,
            margin: 1,
            borderRadius: 15,
            boxShadow: [{ offsetX: 0, offsetY: 1, color: theme === 'light' ? COLORS.zinc[300] : '#21273d', blurRadius: 2, spreadDistance: 0 }],
          }}
        >
          <View style={{
            borderRadius: 15,
            borderColor: COLORS[color as keyof typeof COLORS][500],
            borderWidth: 1,
            opacity: theme === 'dark' ? 0.7 : 1,
            overflow: 'hidden',
            width: 50,
            height: 50,
          }}>
            <LinearGradient
              colors={[COLORS[color as keyof typeof COLORS][400], COLORS[color as keyof typeof COLORS][700]]}
              style={{ ...StyleSheet.absoluteFillObject }} />
            <CateogoryIcon icon={category as categoryIcon} size={20} color="#fff" style={{ margin: 'auto' }} />
          </View>
          <View style={{ display: 'flex', flexDirection: 'column', paddingHorizontal: 12, justifyContent: 'space-between' }}>
            <Title title={title} variant="h6" style={{ color: theme === 'light' ? (status === 'complete' ? COLORS.zinc[600] : COLORS.zinc[800]) : COLORS.zinc[100], textDecorationLine: textDecoration[status as Status] }} />
            <Title title={FechaEstado(fecha)} variant="sm" style={{ color: theme === 'light' ? (status === 'missed' ? COLORS.red[600] : COLORS.zinc[400]) : COLORS.zinc[200], marginBottom: 5 }} />
            {status === 'missed' && <WarningIcon type="stroke" color="#ffce00" size={20} style={{ position: 'absolute', left: -15, bottom: -5 }} />}
          </View>
          <View
            style={{
              alignSelf: 'flex-start',
              justifyContent: 'center',
              paddingHorizontal: 11,
              paddingVertical: 5,
              position: 'absolute',
              right: 15,
              top: 15
            }}
          >
            <View style={{
              ...StyleSheet.absoluteFillObject,
              backgroundColor: theme === 'light' ? COLORS.zinc[100] : '#222e43',
              borderRadius: 100,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.8,
              shadowRadius: 10,
              opacity: theme === 'dark' ? 0.7 : 1
            }} />
            <Title title={abreviatura.toLocaleUpperCase()} variant="sm" style={{ color: textColor[status as Status] }} />
          </View>
        </ButtonAnimated>
      </CopilotView>
    </CopilotStep>
    <ConfirmDialog
      title="¿Eliminar actividad?"
      message={`Esta acción eliminará permanentemente la actividad "${title}"`}
      onTouchOutside={() => setShowConfirm(false)}
      visible={showConfirm}
      onRequestClose={() => setShowConfirm(false)}
      contentInsetAdjustmentBehavior="never"
      animationType="fade"
      statusBarTranslucent
      titleStyle={{
        fontFamily: 'arial-rounded-bold',
        color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200],
        margin: 0,
        padding: 0,
        paddingTop: 20,
        paddingHorizontal: 20,
        fontSize: 15.5 / PixelRatio.getFontScale()
      }}
      contentStyle={{
        marginVertical: 'auto', padding: 0, paddingHorizontal: 20
      }}
      messageStyle={{ fontFamily: 'arial-rounded', fontSize: 13.5 / PixelRatio.getFontScale() }}
      dialogStyle={{
        backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c',
        borderRadius: 20,
        padding: 8,
      }}
      negativeButton={{
        title: 'Cancelar',
        disabled: deleting,
        onPress: () => setShowConfirm(false),
        titleStyle: {
          fontSize: 14 / PixelRatio.getFontScale(),
          color: theme === 'light' ? COLORS.zinc[400] : '#11121C',
          colorDisabled: theme === 'light' ? COLORS.zinc[200] : COLORS.zinc[100],
        },
        style: {
          backgroundColor: 'transparent',
          backgroundColorDisabled: 'transparent',
        },
      }}
      positiveButton={{
        title: 'Eliminar',
        disabled: deleting,
        onPress: async () => {
          setDeleting(true)
          deleteActivity(db, id, push as string)
            .finally(() => { handleLoad(); setDeleting(false); setShowConfirm(false) })
        },
        titleStyle: {
          fontSize: 15 / PixelRatio.getFontScale(),
          fontFamily: 'arial-rounded-extrabold',
          color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[900],
          colorDisabled: theme === 'light' ? COLORS.primary[300] : COLORS.primary[200]
        }
      }}
    />
    {showUpdateModal && (
      <UpdateActivity id={id} visible={showUpdateModal} handleLoad={handleLoad} handleVisible={() => setShowUpdateModal(false)} />
    )}
  </>
  )
}