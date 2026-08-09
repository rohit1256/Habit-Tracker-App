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
import { validateLoginForm } from '../../../utility/validation';
import { colors } from '../../../constants/colors';
import { CustomText } from '../../../components/customText/CustomText';
import { CustomTextInput } from '../../../components/input/CustomTextInput';
import { CustomButton } from '../../../components/button/CustomButton';
import { Routes } from '../../../constants/routes';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';

type TProps = NativeStackScreenProps<TRootStackParamList, Routes.LOGIN>;

export const LoginScreen: React.FC<TProps> = ({ navigation }) => {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const validation = validateLoginForm({ email, password });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      showSuccessToast('Welcome back!');
      navigation.reset({
        index: 0,
        routes: [{ name: Routes.HABIT_LIST }],
      });
    } else {
      showErrorToast(result.error || 'Login failed. Please check your credentials.');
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
                Welcome Back!
              </CustomText>
              <CustomText variant="subtitle" color={colors.textSecondary} style={styles.subtitle}>
                Sign in to continue tracking your habits
              </CustomText>
            </View>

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

            {/* Submit Button */}
            <CustomButton
              title="Sign In"
              onPress={handleLogin}
              loading={loading}
              style={styles.submitBtn}
            />

            {/* Register Footer inside/below Card */}
            <View style={styles.footerRow}>
              <CustomText variant="body" color={colors.textSecondary}>
                Don't have an account?{' '}
              </CustomText>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate(Routes.REGISTRATION)}
              >
                <CustomText variant="bold" color={colors.primary}>
                  Register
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

export default LoginScreen;
