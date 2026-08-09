import { StyleSheet } from 'react-native';
import { fontFamily, fontSize } from '../../constants/fonts';

export default StyleSheet.create({
  h1: {
    fontFamily: fontFamily.RalewayExtraBold,
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.4,
  },
  h2: {
    fontFamily: fontFamily.RalewayBold,
    fontSize: fontSize.twentyFour,
    lineHeight: 32,
    letterSpacing: -0.3,
  },
  h3: {
    fontFamily: fontFamily.RalewayBold,
    fontSize: fontSize.twenty,
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  subtitle: {
    fontFamily: fontFamily.RalewaySemiBold,
    fontSize: fontSize.sixteen,
    lineHeight: 24,
  },
  bold: {
    fontFamily: fontFamily.RalewayBold,
    fontSize: fontSize.fourteen,
    lineHeight: 20,
  },
  caption: {
    fontFamily: fontFamily.RalewayMedium,
    fontSize: fontSize.twelve,
    lineHeight: 16,
  },
  body: {
    fontFamily: fontFamily.RalewayRegular,
    fontSize: fontSize.fourteen,
    lineHeight: 22,
  },
});
