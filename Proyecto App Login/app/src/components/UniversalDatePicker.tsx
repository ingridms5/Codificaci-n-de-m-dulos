import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function DatePickerExpo({
  value,
  onChange,
}: {
  value: Date | null;
  onChange: (d: Date) => void;
}) {
  const [open, setOpen] = useState(false);

 

  // 📱 MOBILE VERSION
  return (
    <View>
      <TouchableOpacity style={styles.mobileInput} onPress={() => setOpen(true)}>
        <Text style={{ color: value ? "#000" : "#9E9E9E" }}>
          {value ? value.toLocaleDateString() : "seleccionar"}
        </Text>
      </TouchableOpacity>

      {open && (
        <DateTimePicker
          value={value || new Date()}
          mode="date"
          display="spinner"
          onChange={(_, selectedDate) => {
            setOpen(false);
            if (selectedDate) onChange(selectedDate);
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  mobileInput: {
    backgroundColor: "#EAEAEA",
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 26,
    fontSize: 16,
  },
  webInput: {
    backgroundColor: "#EAEAEA",
    paddingVertical: 13,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 26,
    fontSize: 16,
    borderWidth: 0,
    width: "100%",
  },
});
