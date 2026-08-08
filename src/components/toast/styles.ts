import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import { spacing } from '../../constants/spacing';

export default StyleSheet.create({
  toastCard: {
    width: '92%',
    backgroundColor: colors.white,
    borderRadius: 8,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
    paddingVertical: 14,
    paddingHorizontal: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 6,
  },
  iconWrapper: {
    marginRight: 12,
    marginTop: 1,
  },
  textContainer: {
    flex: 1,
  },
  titleText: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 4,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  closeBtn: {
    marginLeft: 12,
    padding: 2,
    marginTop: 2,
  },
});
