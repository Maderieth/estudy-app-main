import { WarningIcon } from "@assets/icons";
import { COLORS } from "@const/constant";
import { useEffect, useState } from "react";
import { PixelRatio, StyleProp, TextInput, TextStyle, useColorScheme, View } from "react-native";
import { Title } from "./Title";

type Validator = (value: string) => string | null;

interface InputTextProps {
  style?: StyleProp<TextStyle>;
  value: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  textArea?: boolean;
  isSecure?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters' | undefined;
  isRequired?: boolean;
  validators?: Validator[];
  onErrorChange?: (hasError: boolean) => void;
}

export function InputText({
  style,
  value,
  autoCapitalize = "sentences",
  onChangeText,
  placeholder = '',
  readOnly = false,
  textArea = false,
  isSecure = false,
  isRequired = false,
  validators = [],
  onErrorChange
}: InputTextProps) {
  const theme = useColorScheme();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    validate(value);
  }, [value]);

  const validate = (text: string) => {
    if (isRequired && text.trim() === '') {
      setError('Campo obligatorio.');
      onErrorChange?.(true);
      return;
    }

    for (const validator of validators) {
      const result = validator(text);
      if (result) {
        setError(result);
        onErrorChange?.(true);
        return;
      }
    }

    setError(null);
    onErrorChange?.(false);
  };

  const handleChange = (text: string) => {
    if (onChangeText) onChangeText(text);
    validate(text);
  };

  const borderColor = error
    ? theme === 'light' ? '#E20000' : '#A70000'
    : theme === 'light' ? COLORS.zinc[300] : COLORS.zinc[950];

  return (
    <View style={{ marginBottom: 13, position: 'relative' }}>
      <TextInput
        autoCapitalize={isSecure ? undefined : autoCapitalize}
        secureTextEntry={isSecure}
        value={value}
        multiline={textArea}
        numberOfLines={textArea ? 10 : 1}
        style={[{
          height: textArea ? 70 : 'auto',
          paddingHorizontal: 9,
          fontSize: 12 / PixelRatio.getFontScale(),
          paddingVertical: textArea ? 10 : 15,
          overflow: 'hidden',
          borderWidth: 1.3,
          borderRadius: 12,
          textAlignVertical: textArea ? 'top' : 'center',
          fontFamily: 'arial-rounded-bold',
          borderColor,
          backgroundColor: theme === 'light' ? COLORS.primary[50] : '#080B12',
          color: theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[500],
        }, style]}
        onChangeText={handleChange}
        readOnly={readOnly}
        placeholder={placeholder}
        placeholderTextColor={theme === 'light' ? COLORS.zinc[300] : COLORS.zinc[500]}
      />
      {!!error && (
        <>
          <WarningIcon color={theme === 'light' ? '#E20000' : '#A70000'} size={18} style={{ position: 'absolute', top: 13, right: 14, }} />
          <Title title={error} variant="xs-5" style={{
            fontFamily: 'arial-rounded-bold', color: theme === 'light' ? '#E20000' : '#A70000',
            marginLeft: 10, marginTop: 5
          }} />
        </>
      )}
    </View>
  );
}
