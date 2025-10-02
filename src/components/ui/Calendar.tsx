import { Calendar as Ca, LocaleConfig } from "react-native-calendars";

import { COLORS } from "@const/constant";
import { capitalizeFirstLetter } from "@lib/helpers/timeUtils";
import { useNavigation } from "@react-navigation/native";
import { Pressable, useColorScheme, Vibration, View } from "react-native";
import { DayProps } from "react-native-calendars/src/calendar/day";
import { DateData, MarkedDates } from "react-native-calendars/src/types";
import {
  CopilotStep,
  walkthroughable
} from "react-native-copilot";
import Popover from "react-native-popover-view";
import { Title } from "./Title";

LocaleConfig.locales['es-EC'] = {
  monthNames: [
    'ENERO',
    'FEBRERO',
    'MARZO',
    'ABRIL',
    'MAYO',
    'JUNIO',
    'JULIO',
    'AGOSTO',
    'SEPTIEMBRE',
    'OCTUBRE',
    'NOVIEMBRE',
    'DICIEMBRE'
  ],
  monthNamesShort: ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'],
  dayNames: ['DOMINGO', 'LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO'],
  dayNamesShort: ['DO', 'LU', 'MA', 'MI', 'JU', 'VI', 'SÁ'],
  today: "HOY"
};
LocaleConfig.defaultLocale = 'es-EC';

const CopilotView = walkthroughable(View);

export function Calendar({ dates }: { dates: MarkedDates }) {
  const theme = useColorScheme();
  return <Ca
    hideExtraDays={true}
    enableSwipeMonths={true}
    key={'10'}
    hideArrows={true}
    markingType={'multi-dot'}
    markedDates={dates}
    renderHeader={(date?: LocaleConfig) => {
      const fecha = new Date(date);
      return <Title weight="extrabold" title={fecha.toLocaleString('es-EC', { month: 'long' })} variant="h4" style={{ marginBottom: 2, textAlign: 'left', width: '100%', textTransform: 'capitalize', color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300] }} />
    }}
    customHeaderTitle={<></>}
    dayComponent={DayComponent}
    theme={{
      textDayFontFamily: 'arial-rounded',
      textDayHeaderFontFamily: 'arial-rounded-bold',
      todayButtonFontFamily: 'arial-rounded',
      backgroundColor: 'transparent',
      calendarBackground: 'transparent',
      textSectionTitleColor: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300],
      textMonthFontSize: 17,
      textDayHeaderFontSize: 12.5,
      textDayFontSize: 12,
      textDayStyle: {
        marginTop: 1,
      },
      weekVerticalMargin: 0,
      stylesheet: {
        calendar: {
          header: {
            margin: 0,
            padding: 0,
          },
          main: {
            marginTop: 0,
          }
        }
      }
    }}
  />
}

function DayComponent({ date, state, marking }: DayProps & { date?: DateData }) {
  const theme = useColorScheme();
  const fecha = new Date(date?.year ?? 1999, date?.month ? date?.month - 1 : 1, date?.day);
  const { navigate } = useNavigation();

  if (date?.day === 18) {
    return <CopilotStep text="Mantén presionada una fecha para ver un resumen rápido de la actividad y su materia. Toca una fecha para ver los detalles completos." order={3} name="calendar-day-quick-view">
      <CopilotView>
        <Popover
          popoverStyle={{
            padding: 15,
            borderRadius: 10,
            backgroundColor: theme === 'light' ? COLORS.primary[100] : '#0C101B'
          }}
          backgroundStyle={{
            backgroundColor: theme === 'light' ? COLORS.primary[100] : '#0C101B',
            opacity: 0.05
          }}
          from={(sourceRef, showPopover) => (
            <Pressable
              onPress={() => navigate('DetailsScheduleDate', { date: date?.dateString })}
              onLongPress={() => { showPopover(); Vibration.vibrate(40); }}
              style={{ width: 25, height: 22, justifyContent: 'center', alignItems: 'center', position: 'relative' }}
            >
              <Title weight={state !== 'today' ? "light" : 'extrabold'} style={state !== 'today' ? {
                color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[100]
              } : {
                color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300]
              }} title={date?.day ? date?.day.toString() : ''} variant="sm-5" />
              <View
                style={{
                  position: 'absolute',
                  bottom: 1.25,
                  width: '100%',
                  display: 'flex',
                  gap: 2,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                {
                  marking?.dots && marking.dots.length >= 1 &&
                  marking.dots.map(({ color, key }) => <View
                    key={key}
                    style={{
                      backgroundColor: COLORS[color as keyof typeof COLORS][500],
                      height: 3,
                      width: 3,
                      borderRadius: 99
                    }} />)
                }
              </View>
            </Pressable>
          )}>
          <View style={{ flexDirection: 'column', width: 'auto' }}>
            <Title title={capitalizeFirstLetter(new Intl.DateTimeFormat('es-EC', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            }).format(fecha))} variant="sm-5" style={{ color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[200] }} />
            <View style={{ marginTop: 5 }}>
              {
                marking?.dots ? marking.dots.length >= 1 &&
                  marking.dots.map(({ color, key, }) => <View
                    key={key}
                    style={{
                      paddingLeft: 5,
                      flexDirection: 'row',
                      gap: 8,
                      alignItems: 'center'
                    }}>
                    <View style={{
                      width: 7, height: 7, backgroundColor: COLORS[color as keyof typeof COLORS][500],
                      borderRadius: 99
                    }} />
                    <Title weight="normal" title={key ? capitalizeFirstLetter(key) : ''} variant="xs-5" style={{ color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[200] }} />
                  </View>)
                  : <Title weight="normal" style={{ color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[200] }} title={'Sin actividades'} variant="xs-5" />
              }
            </View>
          </View>
        </Popover>
      </CopilotView>
    </CopilotStep>
  }

  return <Popover
    popoverStyle={{
      padding: 15,
      borderRadius: 10,
      backgroundColor: theme === 'light' ? COLORS.primary[100] : '#0C101B'
    }}
    backgroundStyle={{
      backgroundColor: theme === 'light' ? COLORS.primary[100] : '#0C101B',
      opacity: 0.05
    }}
    from={(sourceRef, showPopover) => (
      <Pressable
        onPress={() => navigate('DetailsScheduleDate', { date: date?.dateString })}
        onLongPress={() => { showPopover(); Vibration.vibrate(40); }}
        style={{ width: 25, height: 22, justifyContent: 'center', alignItems: 'center', position: 'relative' }}
      >
        <Title weight={state !== 'today' ? "light" : 'extrabold'} style={state !== 'today' ? {
          color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[100]
        } : {
          color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300]
        }} title={date?.day ? date?.day.toString() : ''} variant="sm-5" />
        <View
          style={{
            position: 'absolute',
            bottom: 1.25,
            width: '100%',
            display: 'flex',
            gap: 2,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          {
            marking?.dots && marking.dots.length >= 1 &&
            marking.dots.map(({ color, key }) => <View
              key={key}
              style={{
                backgroundColor: COLORS[color as keyof typeof COLORS][500],
                height: 3,
                width: 3,
                borderRadius: 99
              }} />)
          }
        </View>
      </Pressable>
    )}>
    <View style={{ flexDirection: 'column', width: 'auto' }}>
      <Title title={capitalizeFirstLetter(new Intl.DateTimeFormat('es-EC', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }).format(fecha))} variant="sm-5" style={{ color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[200] }} />
      <View style={{ marginTop: 5 }}>
        {
          marking?.dots ? marking.dots.length >= 1 &&
            marking.dots.map(({ color, key, }) => <View
              key={key}
              style={{
                paddingLeft: 5,
                flexDirection: 'row',
                gap: 8,
                alignItems: 'center'
              }}>
              <View style={{
                width: 7, height: 7, backgroundColor: COLORS[color as keyof typeof COLORS][500],
                borderRadius: 99
              }} />
              <Title weight="normal" title={key ? capitalizeFirstLetter(key) : ''} variant="xs-5" style={{ color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[200] }} />
            </View>)
            : <Title weight="normal" style={{ color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[200] }} title={'Sin actividades'} variant="xs-5" />
        }
      </View>
    </View>
  </Popover >
}