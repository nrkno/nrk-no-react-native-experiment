import { textStyles } from "@/components/text/styles";
import { Text as RNText, TextProps } from "react-native";

export function TextLarge({ style, ...props }: TextProps) {
  return <RNText style={[textStyles.default, textStyles.large, style]} {...props} />;
}
