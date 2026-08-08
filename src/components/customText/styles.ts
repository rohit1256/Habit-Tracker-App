import { StyleSheet } from 'react-native';
import { fontFamily, fontSize } from '../../constants/fonts';

export default StyleSheet.create({
  h1: {
    fontFamily: fontFamily.RalewayBold,
    fontSize: fontSize.thirty,
    lineHeight: 36,
  },
  h2: {
    fontFamily: fontFamily.RalewayBold,
    fontSize: fontSize.twentyFour,
    lineHeight: 30,
  },
  h3: {
    fontFamily: fontFamily.RalewaySemiBold,
    fontSize: fontSize.twenty,
    lineHeight: 26,
  },
  subtitle: {
    fontFamily: fontFamily.RalewayMedium,
    fontSize: fontSize.sixteen,
    lineHeight: 22,
  },
  bold: {
    fontFamily: fontFamily.RalewaySemiBold,
    fontSize: fontSize.fourteen,
    lineHeight: 20,
  },
  caption: {
    fontFamily: fontFamily.RalewayRegular,
    fontSize: fontSize.twelve,
    lineHeight: 16,
  },
  body: {
    fontFamily: fontFamily.RalewayRegular,
    fontSize: fontSize.fourteen,
    lineHeight: 20,
  },
});
