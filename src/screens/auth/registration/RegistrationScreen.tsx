import React, { useState } from 'react';
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Image,
} from 'react-native';
import { ScreenWrapper } from '../../../components/screenWrapper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TRootStackParamList } from '../../../types/navigation';
import { useAuth } from '../../../contexts/AuthContext';
import { showSuccessToast, showErrorToast } from '../../../utility/toastHelpers';
import { validateRegistrationForm } from '../../../utility/validation';
import { colors } from '../../../constants/colors';
import { CustomText } from '../../../components/customText/CustomText';
import { CustomTextInput } from '../../../components/input/CustomTextInput';
import { CustomButton } from '../../../components/button/CustomButton';
import { Routes } from '../../../constants/routes';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';

type TProps = NativeStackScreenProps<TRootStackParamList, Routes.REGISTRATION>;

export const RegistrationScreen: React.FC<TProps> = ({ navigation }) => {
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const validation = validateRegistrationForm({
      name,
      email,
      phone,
      password,
      confirmPassword,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    const result = await register({
      name,
      email,
      phone,
      password,
    });
    setLoading(false);

    if (result.success) {
      showSuccessToast('Registration successful!');
      navigation.reset({
        index: 0,
        routes: [{ name: Routes.HABIT_LIST }],
      });
    } else {
      showErrorToast(result.error || 'Registration failed. Please try again.');
    }
  };

  return (
    <ScreenWrapper haveDefaultHeader={false}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.formCard}>
            {/* Logo Image */}
            <View style={styles.logoContainer}>
              <Image
                source={require('../../../assets/Logo.png')}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>

            {/* Header Text */}
            <View style={styles.headerArea}>
              <CustomText variant="h1" color={colors.text} style={styles.title}>
                Create Account
              </CustomText>
              <CustomText variant="subtitle" color={colors.textSecondary} style={styles.subtitle}>
                Start your personal streak journey today
              </CustomText>
            </View>

            {/* Name Field */}
            <CustomTextInput
              label="Full Name"
              placeholder="John Doe"
              value={name}
              onChangeText={setName}
              error={errors.name}
              leftIcon={<Icon name="person-outline" color={colors.textMuted} size={20} />}
            />

            {/* Email Field */}
            <CustomTextInput
              label="Email Address"
              placeholder="user@example.com"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              error={errors.email}
              leftIcon={<Icon name="mail-outline" color={colors.textMuted} size={20} />}
            />

            {/* Phone Field */}
            <CustomTextInput
              label="Phone Number"
              placeholder="9876543210"
              value={phone}
              onChangeText={setPhone}
              keyboardType="number-pad"
              maxLength={10}
              error={errors.phone}
              leftIcon={<Icon name="call-outline" color={colors.textMuted} size={20} />}
            />

            {/* Password Field */}
            <CustomTextInput
              label="Password"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              error={errors.password}
              leftIcon={<Icon name="lock-closed-outline" color={colors.textMuted} size={20} />}
              rightIcon={
                showPassword ? (
                  <Icon name="eye-off-outline" color={colors.textMuted} size={20} />
                ) : (
                  <Icon name="eye-outline" color={colors.textMuted} size={20} />
                )
              }
              onRightIconPress={() => setShowPassword(!showPassword)}
            />

            {/* Confirm Password Field */}
            <CustomTextInput
              label="Confirm Password"
              placeholder="••••••••"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
              error={errors.confirmPassword}
              leftIcon={<Icon name="lock-closed-outline" color={colors.textMuted} size={20} />}
              rightIcon={
                showConfirmPassword ? (
                  <Icon name="eye-off-outline" color={colors.textMuted} size={20} />
                ) : (
                  <Icon name="eye-outline" color={colors.textMuted} size={20} />
                )
              }
              onRightIconPress={() => setShowConfirmPassword(!showConfirmPassword)}
            />

            <CustomButton
              title="Create Account"
              onPress={handleRegister}
              loading={loading}
              style={styles.submitBtn}
            />

            <View style={styles.footerRow}>
              <CustomText variant="body" color={colors.textSecondary}>
                Already have an account?{' '}
              </CustomText>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate(Routes.LOGIN)}
              >
                <CustomText variant="bold" color={colors.primary}>
                  Login
                </CustomText>
              </TouchableOpacity>
            </View>
          </View>

          {/* App Version Tag */}
          <CustomText variant="caption" color={colors.textMuted} style={styles.versionText}>
            APP VERSION 1.0.0
          </CustomText>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

export default RegistrationScreen;
