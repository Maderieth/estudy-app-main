import dayjs from 'dayjs';
import 'dayjs/locale/es';
import relativeTime from 'dayjs/plugin/relativeTime';
import timezone from 'dayjs/plugin/timezone';
import updateLocale from 'dayjs/plugin/updateLocale';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(relativeTime);
dayjs.extend(updateLocale);
dayjs.locale('es');


dayjs.updateLocale('es', {
  relativeTime: {
    future: 'en %s',
    past: 'hace %s',
    s: 'unos segundos',
    m: 'un minuto',
    mm: '%d minutos',
    h: 'una hora',
    hh: '%d horas',
    d: 'un día',
    dd: '%d días',
    M: 'un mes',
    MM: '%d meses',
    y: 'un año',
    yy: '%d años',
  },
});

export const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

export const toHours = (minutes: number) => minutes / 60;

export const formatTime = (date: Date) => {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const hh = hours < 10 ? `0${hours}` : hours;
  const mm = minutes < 10 ? `0${minutes}` : minutes;
  return `${hh} : ${mm}`;
};

export function formatDateTimeToString(date: Date) {
  return capitalizeFirstLetter(new Intl.DateTimeFormat('es-EC', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false // usa 24 horas
  }).format(date))
}

export function capitalizeFirstLetter(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function getNextWeekday(day: number) {
  if (day > 0 && day < 6) return day; // lunes a Viernes
  return 1; // resto de días (viernes a domingo) se considera lunes
}
export function getDaysWeeks() {
  const today = getNextWeekday((new Date()).getDay())
  return [today, getNextWeekday(today + 1)]
}

type Horario = {
  id: string;
  abreviature: string;
  name: string;
  docente: string;
  check_in_time: string;  // ejemplo: "14:00:00 GMT-0500"
  check_out_time: string; // ejemplo: "16:00:00 GMT-0500"
  day_week: string;
};

type MateriaFormateada = {
  id: string;
  start: string;     // "14:00"
  end: string;       // "16:00"
  title: string;     // abreviature
  teacher: string;
  duracion: number;  // en horas
};

export type HorarioFormateado = {
  hora: string; // "14:00"
  materias: (MateriaFormateada | null)[];
};

export function formatearHorario(data: Horario[]): HorarioFormateado[] {
  // Obtener días únicos ordenados
  const days = Array.from(new Set(data.map(d => d.day_week))).sort();

  // Funciones para convertir tiempo <-> minutos
  function toMinutes(time: string) {
    const [h, m] = time.split(' ')[0].split(':').map(Number);
    return h * 60 + m;
  }
  function toHHMM(minutes: number) {
    const h = Math.floor(minutes / 60).toString().padStart(2, '0');
    const m = (minutes % 60).toString().padStart(2, '0');
    return `${h}:${m}`;
  }

  // Obtener todas las horas (en minutos) cubiertas por los rangos horarios
  const allHoursSet = new Set<number>();

  data.forEach(({ check_in_time, check_out_time }) => {
    const start = toMinutes(check_in_time);
    const end = toMinutes(check_out_time);
    for (let time = start; time <= end; time += 60) {
      allHoursSet.add(time);
    }
  });

  const allHoursSorted = Array.from(allHoursSet).sort((a, b) => a - b);

  // Para cada hora, crear el objeto con materias (según día y si empieza esa hora)
  const formatted: HorarioFormateado[] = allHoursSorted.map(mins => {
    const hora = toHHMM(mins);
    const materias = days.map(day => {
      // Buscar materia que empiece justo a esta hora y día
      const materia = data.find(
        d => d.day_week === day && toMinutes(d.check_in_time) === mins
      );
      if (!materia) return null;

      const duracion = (toMinutes(materia.check_out_time) - toMinutes(materia.check_in_time)) / 60;

      return {
        id: materia.id,
        start: toHHMM(toMinutes(materia.check_in_time)),
        end: toHHMM(toMinutes(materia.check_out_time)),
        title: materia.abreviature,
        teacher: materia.docente,
        duracion,
      };
    });

    return { hora, materias };
  });

  return formatted;
}

export function FechaEstado(fechaLimite: string) {
  const ahora = dayjs(); // 👈 Asegúrate de usar la zona horaria configurada
  const fin = dayjs(fechaLimite);

  if (ahora.isBefore(fin)) {
    return `Finaliza en ${ahora.to(fin, true)}`; // "Finaliza en 2 horas"
  } else {
    return `Finalizó hace ${fin.to(ahora, true)}`; // "Finalizó hace 2 días"
  }
}