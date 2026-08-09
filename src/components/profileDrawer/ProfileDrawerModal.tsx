import React, { useState, useRef, useEffect } from 'react';
import {
  Modal,
  View,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../../constants/colors';
import { spacing, borderRadius } from '../../constants/spacing';
import { CustomText } from '../customText';
import { CustomButton } from '../button';
import { ConfirmationPopup } from '../popup';
import { ProfileInfoRow } from './ProfileInfoRow';
import { useAuth } from '../../contexts/AuthContext';
import { CustomScreenHeader } from '@components/screenWrapper';

export interface TProfileDrawerModalProps {
  visible: boolean;
  onClose: () => void;
}

export const getUserInitials = (name?: string): string => {
  if (!name) return 'U';
  const parts = name.trim().split(' ').filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return parts[0].substring(0, 2).toUpperCase();
};

export const ProfileDrawerModal: React.FC<TProfileDrawerModalProps> = ({
  visible,
  onClose,
}) => {
  const { user, logout } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const { width } = Dimensions.get('window');
  const slideAnim = useRef(new Animated.Value(width)).current;

  const closeModal = () => {
    Animated.timing(slideAnim, {
      toValue: width,
      duration: 280,
      useNativeDriver: true,
    }).start(() => onClose());
  };

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  if (!user) return null;

  const initials = getUserInitials(user.name);
  const formattedCreatedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
    : 'N/A';

  const handleLogoutPress = async () => {
    setShowLogoutConfirm(false);
    onClose();
    await logout();
  };

  return (
    <>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
      >
        <TouchableWithoutFeedback onPress={closeModal}>
          <View style={styles.overlay}>
            <TouchableWithoutFeedback>
              <Animated.View
                style={[
                  styles.drawerContainer,
                  { transform: [{ translateX: slideAnim }] },
                ]}
              >
                {/* Drawer Header */}
                <CustomScreenHeader onLeftPress={closeModal} title="Profile & Settings" />

                {/* Profile Avatar & Initials */}
                <View style={styles.avatarSection}>
                  <View style={styles.avatarCircle}>
                    <CustomText variant="h1" color={colors.primary} style={styles.avatarText}>
                      {initials}
                    </CustomText>
                  </View>
                  <CustomText variant="h2" style={styles.userName}>
                    {user.name}
                  </CustomText>
                  <CustomText variant="body" color={colors.textSecondary}>
                    {user.email}
                  </CustomText>
                </View>

                {/* Info List Items */}
                <View style={styles.infoSection}>
                  <ProfileInfoRow
                    iconName="person-outline"
                    label="Account Name"
                    value={user.name}
                  />
                  <ProfileInfoRow
                    iconName="call-outline"
                    label="Phone Number"
                    value={user.phone || 'Not provided'}
                  />
                  <ProfileInfoRow
                    iconName="calendar-outline"
                    label="Member Since"
                    value={formattedCreatedDate}
                  />
                </View>

                {/* Footer Section */}
                <View style={styles.footerSection}>
                  <CustomButton
                    title="Logout"
                    onPress={() => setShowLogoutConfirm(true)}
                    variant="danger"
                    icon={<Icon name="log-out-outline" color={colors.white} size={20} />}
                  />
                  <CustomText variant="caption" color={colors.textMuted} style={styles.versionText}>
                    Version 1.0.0
                  </CustomText>
                </View>
              </Animated.View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Logout Confirmation Popup */}
      <ConfirmationPopup
        visible={showLogoutConfirm}
        title="Sign Out"
        message="Are you sure you want to log out of your account?"
        onYes={handleLogoutPress}
        onNo={() => setShowLogoutConfirm(false)}
      />
    </>
  );
};

import styles from './styles';

export default ProfileDrawerModal;
