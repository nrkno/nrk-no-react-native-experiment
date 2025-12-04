import { textStyles } from "@/components/text/styles";
import { Text as RNText, TextProps } from "react-native";

export function TextBold({ style, ...props }: TextProps) {
  return <RNText style={[textStyles.default, textStyles.bold, style]} {...props} />;
}
