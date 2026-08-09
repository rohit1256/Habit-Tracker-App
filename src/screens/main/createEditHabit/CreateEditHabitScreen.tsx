import React, { useState, useMemo } from 'react';
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TRootStackParamList } from '../../../types/navigation';
import { TFrequency, TWeekDays } from '../../../types/habit';
import { useHabits } from '../../../contexts/HabitContext';
import { showSuccessToast, showErrorToast } from '../../../utility/toastHelpers';
import { validateHabitForm } from '../../../utility/validation';
import { formatDateToYYYYMMDD } from '../../../utility/dateUtils';
import { colors } from '../../../constants/colors';
import { CustomText } from '../../../components/customText/CustomText';
import { CustomTextInput } from '../../../components/input/CustomTextInput';
import { CustomButton } from '../../../components/button/CustomButton';
import { WeekdayPicker } from '../../../components/weekdayPicker/WeekdayPicker';
import { Chip } from '../../../components/chip/Chip';
import { CustomDateTimePicker, DateField } from '../../../components/dateTimePicker';
import { ScreenWrapper } from '../../../components/screenWrapper';
import { Routes } from '../../../constants/routes';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';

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

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const datePickerValue = useMemo(() => {
    if (!startDate) return new Date();
    const [year, month, day] = startDate.split('-').map(Number);
    if (year && month && day) {
      return new Date(year, month - 1, day);
    }
    return new Date();
  }, [startDate]);

  const todayStartOfDay = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const handleDateChange = (selectedDate: Date) => {
    const formattedDate = formatDateToYYYYMMDD(selectedDate);
    setStartDate(formattedDate);
  };

  const handleWeekdayToggle = (day: TWeekDays) => {
    setSelectedWeekdays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleSave = async () => {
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
    <ScreenWrapper
      haveDefaultHeader
      title={isEditMode ? 'Edit Habit' : 'Create New Habit'}
      navigation={navigation}
    >
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{}}>
            {/* Habit Name */}
            <CustomTextInput
              label="Habit Name"
              placeholder="e.g. Morning Workout & Yoga"
              value={name}
              onChangeText={setName}
              maxLength={30}
              error={errors.name}
              leftIcon={<Icon name="bookmark-outline" color={colors.textMuted} size={20} />}
            />

            {/* Description */}
            <CustomTextInput
              label="Description (Optional)"
              placeholder="e.g. Build consistency and start the day with high energy"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              style={styles.textArea}
              leftIcon={<Icon name="document-text-outline" color={colors.textMuted} size={20} />}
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
                onToggleWeekday={handleWeekdayToggle}
                error={errors.selectedWeekdays}
              />
            )}

            {/* Start Date Field */}
            <DateField
              label="Start Date"
              value={startDate}
              onPress={() => setShowDatePicker(true)}
              error={errors.startDate}
            />

            <CustomDateTimePicker
              value={datePickerValue}
              setValue={handleDateChange}
              show={showDatePicker}
              setShow={setShowDatePicker}
              mode="date"
              minimumDate={todayStartOfDay}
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
              leftIcon={<Icon name="pricetag-outline" color={colors.textMuted} size={20} />}
            />
          </View>
        </ScrollView>

        {/* Floating Bottom Button Bar */}
        <View style={styles.bottomBar}>
          <CustomButton
            title={isEditMode ? 'Update Habit' : 'Save Habit'}
            onPress={handleSave}
            loading={loading}
            icon={<Icon name={isEditMode ? "checkmark" : "add"} color={colors.white} size={22} />}
            iconPosition="left"
          />
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

export default CreateEditHabitScreen;
