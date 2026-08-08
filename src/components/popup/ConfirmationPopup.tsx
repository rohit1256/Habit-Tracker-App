import React from 'react';
import { Modal, View, TouchableWithoutFeedback } from 'react-native';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import { CustomButton } from '../button';
import styles from './styles';

export interface TConfirmationPopupProps {
  visible: boolean;
  title?: string;
  message: string;
  onYes: () => void;
  onNo: () => void;
  loading?: boolean;
}

export const ConfirmationPopup: React.FC<TConfirmationPopupProps> = ({
  visible,
  title,
  message,
  onYes,
  onNo,
  loading = false,
}) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onNo}
    >
      <TouchableWithoutFeedback onPress={onNo}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={styles.modalCard}>
              {title && (
                <CustomText variant="h3" style={styles.title}>
                  {title}
                </CustomText>
              )}

              <CustomText variant="body" color={colors.textSecondary} style={styles.message}>
                {message}
              </CustomText>

              <View style={styles.buttonRow}>
                <CustomButton
                  title="No"
                  variant="outline"
                  onPress={onNo}
                  disabled={loading}
                  style={styles.btnFlex}
                />

                <View style={styles.btnSpacer} />

                <CustomButton
                  title="Yes"
                  variant="danger"
                  onPress={onYes}
                  loading={loading}
                  style={styles.btnFlex}
                />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ConfirmationPopup;
