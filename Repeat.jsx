import React, { useEffect } from "react";
import { View, StyleSheet, Pressable, Text } from "react-native";
import DaySelection from "./DaySelection";

export default function Repeat({ setSelectedDays, selectedDays }) {
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  useEffect(() => {}, [selectedDays]);
  const getBackgroundColor = (dayIndex) => {
    const currentDay = daysOfWeek[dayIndex];
    if (selectedDays.includes(currentDay)) {
      return "#1EB1FC";
    } else {
      return "#9a8c98";
    }
  };

  return (
    <View>
      <View style={styles.container}>
        {/* Displays the circular buttons with the days of the week */}
        {daysOfWeek.map((day, index) => (
          <Pressable
            key={index}
            style={[
              styles.button,
              { backgroundColor: getBackgroundColor(index) },
            ]}
            onPress={() => DaySelection(index, selectedDays, setSelectedDays)}
          >
            <Text style={styles.buttonText}>{day}</Text>
          </Pressable>
        ))}
      </View>
      <View>
        {/* Displays the repeating days if selected */}
        {selectedDays.length !== 0 && (
          <Text style={styles.subheaderStyles}>
            Selected Days: {selectedDays.join(", ")}
          </Text>
        )}
        {selectedDays.length === 0 && (
          <Text style={styles.subheaderStyles}>Selected Days: No</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 5,
  },
  subheaderStyles: {
    fontSize: 18,
    marginTop: 5,
    marginBottom: 5,
    color: "white",
  },
  buttonText: {
    fontSize: 24,
    color: "white",
    fontWeight: "bold",
  },
});
