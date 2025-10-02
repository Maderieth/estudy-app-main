import { categoryIcon } from '@lib/constants/constant';
import { StyleProp, ViewStyle } from 'react-native';
import { CodeIcon } from './code';
import { CompassIcon } from './compass';
import { BalanceScaleIcon } from './balanceScale';
import { BookIcon } from './book';
import { BriefcaseIcon } from './briefcase';
import { CalculatorIcon } from './calculator';
import { GlobeIcon } from './globe';
import { PaletteIcon } from './palette';
import { StethoscopeIcon } from './stethoscope';
import { UtensilsIcon } from './utensils';

const iconMap: Record<categoryIcon, React.FC<{ color: string; size: number; style?: StyleProp<ViewStyle> }>> = {
  derecho: BalanceScaleIcon,
  educacion: BookIcon,
  economia_negocios: BriefcaseIcon,
  ciencias_basicas: CalculatorIcon,
  tecnologia: CodeIcon,
  ingenieria: CompassIcon,
  sociales_humanidades: GlobeIcon,
  arte_diseno: PaletteIcon,
  salud: StethoscopeIcon,
  turismo: UtensilsIcon,
};

export const CateogoryIcon = ({ icon, color, size, style }: { icon: categoryIcon, color: string, size: number, style?: StyleProp<ViewStyle> }) => {
  const IconComponent = iconMap[icon];

  if (!IconComponent) return null;

  return <IconComponent color={ color } size = { size } style = { style } />
}