import { textStyles } from "@/components/text/styles";
import { Text as RNText, TextProps } from "react-native";

export function TextHeading({ style, ...props }: TextProps) {
  return <RNText style={[textStyles.default, textStyles.heading, style]} {...props} />;
}
