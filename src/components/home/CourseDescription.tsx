import { ChipSingle } from "@components/Chip";
import { Title } from "@components/ui/Title";
import { COLORS, StatusActivity } from "@const/constant";
import { useColorScheme, View } from "react-native";
import { CopilotStep, walkthroughable } from "react-native-copilot";

const CopilotView = walkthroughable(View);

export function CourseDescription({ count, selected, handleChange }: { count: number, selected: string, handleChange: (st: string) => void }) {
  const theme = useColorScheme()

  return (
    <CopilotStep text="Aquí puedes ver rápidamente el total de actividades que has registrado." order={8} name="summary-activity">
      <CopilotView style={{ position: 'relative', gap: 20 }}
      >
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            gap: 13,
            display: 'flex',
            flexWrap: "wrap",
            position: 'relative',
          }}>
          <View
            style={{
              top: -5,
              left: -5,
              height: 100,
              backgroundColor: theme === 'light' ? COLORS.primary[100] : '#1a1c2c',
              opacity: 0.4,
              width: 100,
              borderRadius: 99,
              position: 'absolute',
              zIndex: 1
            }}
          />
          <View style={{
            height: 90,
            width: 90,
            backgroundColor: theme === 'light' ? COLORS.primary[50] : '#1a1c2c',
            borderRadius: 99,
            position: 'relative',
            zIndex: 2,
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Title title={`${count}`} variant="h2/5" style={{ marginBottom: 5, color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200] }} />
          </View>
          <View
            style={{ paddingLeft: 2, position: 'relative', zIndex: 4, flexDirection: 'column', justifyContent: 'space-between', width: '72%' }}
          >
            <View>
              <Title title={'Total'} variant="h3" style={{ marginBottom: 8, color: theme === 'light' ? '#000' : COLORS.primary[300] }} />
              <Title title={'Actividades académicas'} variant="h5" style={{ color: theme === 'light' ? COLORS.primary[100] : COLORS.primary[200], marginBottom: 2 }} />
            </View>

            <CopilotStep text="Aquí puedes filtrar las actividades según su estado: completadas, pendientes o incumplidas."
              order={9}
              name="details-status-activity"
            >
              <CopilotView style={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', flexDirection: 'row', gap: 3.5, position: 'relative' }}>
                {
                  StatusActivity
                    .map(({ value, label }) =>
                      <ChipSingle fontSize={'xs-5'} key={value} id={value} name={label} handleChange={handleChange} selected={selected === value} />
                    )
                }
              </CopilotView>
            </CopilotStep>
          </View>
        </View>
      </CopilotView>
    </CopilotStep>
  )
}