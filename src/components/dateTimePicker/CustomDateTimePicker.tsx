import React from 'react';
import { View, StyleSheet } from 'react-native';
import DatePicker from 'react-native-date-picker';

export interface TCustomDateTimePickerProps {
  value: Date;
  setValue: (val: Date) => void;
  show: boolean;
  setShow: (visible: boolean) => void;
  mode?: 'date' | 'time';
  minimumDate?: Date;
  maximumDate?: Date;
}

export const CustomDateTimePicker: React.FC<TCustomDateTimePickerProps> = ({
  value,
  setValue,
  show,
  setShow,
  mode = 'date',
  minimumDate,
  maximumDate,
}) => {
  return (
    <View style={styles.container}>
      <DatePicker
        modal
        open={show}
        date={value}
        mode={mode}
        locale="en-GB"
        is24hourSource="locale"
        onConfirm={(selectedDate: Date) => {
          setShow(false);
          setValue(selectedDate);
        }}
        onCancel={() => {
          setShow(false);
        }}
        maximumDate={maximumDate}
        minimumDate={minimumDate}
      />
    </View>
  );
};

export default CustomDateTimePicker;

const styles = StyleSheet.create({
  container: {
    // modal wrapper
  },
});
