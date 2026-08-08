import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TRootStackParamList } from '../types/navigation';
import { useAuth } from '../contexts/AuthContext';
import { showSuccessToast, showErrorToast } from '../utility/toastHelpers';
import { validateRegistrationForm } from '../utility/validation';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';
import { CustomText } from '../components/customText/CustomText';
import { CustomTextInput } from '../components/input/CustomTextInput';
import { CustomButton } from '../components/button/CustomButton';
import { Routes } from '../constants/routes';
import { Eye, EyeOff, Mail, Phone, User as UserIcon } from 'lucide-react-native';

type TProps = NativeStackScreenProps<TRootStackParamList, Routes.REGISTRATION>;

export const RegistrationScreen: React.FC<TProps> = ({ navigation }) => {
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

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

    const result = await register({ name, email, phone, password });
    setLoading(false);

    if (result.success) {
      showSuccessToast('Registration successful! Welcome aboard.');
      navigation.reset({
        index: 0,
        routes: [{ name: Routes.HABIT_LIST }],
      });
    } else {
      showErrorToast(result.error || 'Email address is already registered');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerArea}>
          <CustomText variant="h1" color={colors.primary} style={styles.title}>
            Create Account
          </CustomText>
          <CustomText variant="body" color={colors.textSecondary} style={styles.subtitle}>
            Start your personal streak journey today
          </CustomText>
        </View>

        <View style={styles.formCard}>
          {/* Name Field */}
          <CustomTextInput
            label="Full Name"
            placeholder="enter your full name"
            value={name}
            onChangeText={setName}
            error={errors.name}
            rightIcon={<UserIcon color={colors.textMuted} size={20} />}
          />

          {/* Email Field */}
          <CustomTextInput
            label="Email Address"
            placeholder="enter your email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            error={errors.email}
            rightIcon={<Mail color={colors.textMuted} size={20} />}
          />

          {/* Phone Field */}
          <CustomTextInput
            label="Phone Number"
            placeholder="enter 10-digit mobile number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="number-pad"
            maxLength={10}
            error={errors.phone}
            rightIcon={<Phone color={colors.textMuted} size={20} />}
          />

          {/* Password Field */}
          <CustomTextInput
            label="Password"
            placeholder="enter password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            error={errors.password}
            rightIcon={
              showPassword ? (
                <EyeOff color={colors.textMuted} size={20} />
              ) : (
                <Eye color={colors.textMuted} size={20} />
              )
            }
            onRightIconPress={() => setShowPassword(!showPassword)}
          />

          {/* Confirm Password Field */}
          <CustomTextInput
            label="Confirm Password"
            placeholder="confirm password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showPassword}
            error={errors.confirmPassword}
          />

          <CustomButton
            title="Create Account"
            onPress={handleRegister}
            loading={loading}
            style={styles.submitBtn}
          />
        </View>

        <View style={styles.footerRow}>
          <CustomText variant="body" color={colors.textSecondary}>
            Already have an account?{' '}
          </CustomText>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate(Routes.LOGIN)}
          >
            <CustomText variant="bold" color={colors.primary}>
              Sign In
            </CustomText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
  },
  headerArea: {
    marginBottom: spacing.xl,
  },
  title: {
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 14,
  },
  formCard: {
    backgroundColor: colors.card,
    borderRadius: spacing.lg,
    padding: spacing.xl,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  submitBtn: {
    marginTop: spacing.md,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xl,
  },
});
