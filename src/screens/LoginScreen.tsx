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
import { validateLoginForm } from '../utility/validation';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';
import { CustomText } from '../components/customText/CustomText';
import { CustomTextInput } from '../components/input/CustomTextInput';
import { CustomButton } from '../components/button/CustomButton';
import { Routes } from '../constants/routes';
import { Eye, EyeOff, Mail } from 'lucide-react-native';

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
            Welcome Back
          </CustomText>
          <CustomText variant="body" color={colors.textSecondary} style={styles.subtitle}>
            Sign in to continue tracking your habits
          </CustomText>
        </View>

        <View style={styles.formCard}>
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

          <CustomButton
            title="Sign In"
            onPress={handleLogin}
            loading={loading}
            style={styles.submitBtn}
          />
        </View>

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
    marginBottom: spacing.xxl,
  },
  title: {
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 15,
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
    marginTop: spacing.xxl,
  },
});
