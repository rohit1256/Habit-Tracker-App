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
import { TFrequency, TWeekDays } from '../types/habit';
import { useHabits } from '../contexts/HabitContext';
import { showSuccessToast, showErrorToast } from '../utility/toastHelpers';
import { validateHabitForm } from '../utility/validation';
import { formatDateToYYYYMMDD } from '../utility/dateUtils';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';
import { CustomText } from '../components/customText/CustomText';
import { CustomTextInput } from '../components/input/CustomTextInput';
import { CustomButton } from '../components/button/CustomButton';
import { WeekdayPicker } from '../components/weekdayPicker/WeekdayPicker';
import { Chip } from '../components/chip/Chip';
import { Routes } from '../constants/routes';
import { ArrowLeft, Calendar, Hash } from 'lucide-react-native';

type TProps = NativeStackScreenProps<TRootStackParamList, Routes.ADD_EDIT_HABIT>;

export const CreateEditHabitScreen: React.FC<TProps> = ({ navigation, route }) => {
  const existingHabit = route.params?.habit;
  const isEditMode = !!existingHabit;

  const { createHabit, updateHabit } = useHabits();

  const [name, setName] = useState(existingHabit?.name || '');
  const [description, setDescription] = useState(existingHabit?.description || '');
  const [frequency, setFrequency] = useState<TFrequency>(
    existingHabit?.frequency || TFrequency.DAILY
  );
  const [selectedWeekdays, setSelectedWeekdays] = useState<TWeekDays[]>(
    existingHabit?.selectedWeekdays || []
  );
  const [startDate, setStartDate] = useState(
    existingHabit?.startDate || formatDateToYYYYMMDD()
  );
  const [timesPerDay, setTimesPerDay] = useState(
    existingHabit?.timesPerDay ? String(existingHabit.timesPerDay) : '1'
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const toggleWeekday = (day: TWeekDays) => {
    setSelectedWeekdays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = async () => {
    const validation = validateHabitForm({
      name,
      description,
      frequency,
      selectedWeekdays,
      startDate,
      timesPerDay,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setLoading(true);

    const parsedTimesPerDay = timesPerDay ? parseInt(timesPerDay, 10) : 1;

    try {
      if (isEditMode && existingHabit) {
        await updateHabit({
          ...existingHabit,
          name: name.trim(),
          description: description.trim() || undefined,
          frequency,
          selectedWeekdays: frequency === TFrequency.WEEKLY ? selectedWeekdays : [],
          startDate: startDate.trim(),
          timesPerDay: parsedTimesPerDay,
        });
        showSuccessToast('Habit updated successfully');
      } else {
        await createHabit({
          name: name.trim(),
          description: description.trim() || undefined,
          frequency,
          selectedWeekdays: frequency === TFrequency.WEEKLY ? selectedWeekdays : [],
          startDate: startDate.trim(),
          timesPerDay: parsedTimesPerDay,
        });
        showSuccessToast('Habit created successfully');
      }
      navigation.goBack();
    } catch (err) {
      showErrorToast('An error occurred while saving');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header Bar */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <ArrowLeft color={colors.text} size={22} />
        </TouchableOpacity>
        <CustomText variant="h2" style={styles.headerTitle}>
          {isEditMode ? 'Edit Habit' : 'Create New Habit'}
        </CustomText>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          {/* Habit Name */}
          <CustomTextInput
            label="Habit Name"
            placeholder="e.g. Morning Workout"
            value={name}
            onChangeText={setName}
            maxLength={30}
            error={errors.name}
          />

          {/* Description (Optional) */}
          <CustomTextInput
            label="Description (Optional)"
            placeholder="Why do you want to build this habit?"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
            style={styles.textArea}
          />

          {/* Frequency Select (Daily / Weekly) */}
          <View style={styles.fieldSection}>
            <CustomText variant="bold" style={styles.sectionLabel}>
              Frequency
            </CustomText>
            <View style={styles.frequencyRow}>
              <Chip
                label="Daily"
                selected={frequency === TFrequency.DAILY}
                onPress={() => setFrequency(TFrequency.DAILY)}
                style={styles.freqChip}
              />
              <Chip
                label="Weekly"
                selected={frequency === TFrequency.WEEKLY}
                onPress={() => setFrequency(TFrequency.WEEKLY)}
                style={styles.freqChip}
              />
            </View>
            {!!errors.frequency && (
              <CustomText variant="caption" color={colors.danger} style={styles.errorText}>
                {errors.frequency}
              </CustomText>
            )}
          </View>

          {/* Weekday Multi-Select (shown only when Frequency is Weekly) */}
          {frequency === TFrequency.WEEKLY && (
            <WeekdayPicker
              selectedWeekdays={selectedWeekdays}
              onToggleWeekday={toggleWeekday}
              error={errors.selectedWeekdays}
            />
          )}

          {/* Start Date Field */}
          <CustomTextInput
            label="Start Date"
            placeholder="YYYY-MM-DD"
            value={startDate}
            onChangeText={setStartDate}
            error={errors.startDate}
            rightIcon={<Calendar color={colors.textMuted} size={20} />}
          />

          {/* Target Times Per Day */}
          <CustomTextInput
            label="Times Per Day"
            placeholder="Default: 1 (Max 10)"
            value={timesPerDay}
            onChangeText={setTimesPerDay}
            keyboardType="number-pad"
            maxLength={2}
            error={errors.timesPerDay}
            rightIcon={<Hash color={colors.textMuted} size={20} />}
          />

          {/* Submit Button */}
          <CustomButton
            title={isEditMode ? 'Update Habit' : 'Save Habit'}
            onPress={handleSubmit}
            loading={loading}
            style={styles.submitBtn}
          />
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
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {
    padding: spacing.xs,
  },
  headerTitle: {
    fontSize: 18,
  },
  headerSpacer: {
    width: 24,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: spacing.lg,
    padding: spacing.xl,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  textArea: {
    height: 70,
    textAlignVertical: 'top',
  },
  fieldSection: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    marginBottom: spacing.xs,
  },
  frequencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  freqChip: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    marginTop: spacing.xs,
    marginLeft: spacing.xs,
  },
  submitBtn: {
    marginTop: spacing.md,
  },
});
