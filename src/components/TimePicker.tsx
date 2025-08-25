import React, { useState } from 'react';
import TimePicker from 'react-time-picker';
import 'react-time-picker/dist/TimePicker.css';

type TimePickerProps = {
  value: string;
  onChange: (value: string) => void;
};

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange }) => {
  return (
    <TimePicker
      onChange={onChange}
      value={value}
      className="border p-2 rounded"
      aria-label="Select a time"
    />
  );
};

export default CustomTimePicker;