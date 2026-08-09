import React, { useState } from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import { useAuth } from '../../contexts/AuthContext';
import { getUserInitials, ProfileDrawerModal } from '../profileDrawer';
import { showInfoToast } from '../../utility/toastHelpers';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';

export const CustomBusinessHeader: React.FC = () => {
  const { user } = useAuth();
  const [modalVisible, setModalVisible] = useState(false);

  const initials = getUserInitials(user?.name);

  return (
    <>
      <View style={styles.businessHeaderContainer}>

        <View style={styles.brandContainer}>
          <Image
            source={require('../../assets/Logo.png')}
            style={styles.headerLogoImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.iconBtn}
            onPress={() => showInfoToast('Notifications', 'No new notifications')}
          >
            <Icon name="notifications-outline" color={colors.textSecondary} size={22} />
            <View style={styles.notificationBadgeDot} />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.profileBadge}
            onPress={() => setModalVisible(true)}
          >
            <CustomText variant="bold" color={colors.primary} style={styles.initialsText}>
              {initials}
            </CustomText>
          </TouchableOpacity>
        </View>
      </View>

      <ProfileDrawerModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
};

export default CustomBusinessHeader;
