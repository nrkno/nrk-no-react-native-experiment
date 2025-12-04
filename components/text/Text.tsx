import { textStyles } from "@/components/text/styles";
import { Text as RNText, TextProps } from "react-native";

export function Text({ style, ...props }: TextProps) {
  return <RNText style={[textStyles.default, style]} {...props} />;
}
