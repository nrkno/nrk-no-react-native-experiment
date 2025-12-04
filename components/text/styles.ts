import { fontSizes, fontWeights } from "@/config/typography";
import { StyleSheet } from "react-native";

export const textStyles = StyleSheet.create({
  default: {
    fontFamily: "NRKSans-Variable",
    fontSize: fontSizes.base,
    fontWeight: fontWeights.regular,
  },
  bold: {
    fontWeight: fontWeights.bold,
  },
  heading: {
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.bold,
  },
  small: {
    fontSize: fontSizes.sm,
  },
  large: {
    fontSize: fontSizes.lg,
  },
});
