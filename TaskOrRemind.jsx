import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import Time from "./Time";

export default function TaskOrRemind({
  selectedType,
  setSelectedType,
  val,
  setVal,
}) {
  useEffect(() => {}, [selectedType, val]);

  return (
    <View style={styles.container}>
      {/* Dropdown menu for task/reminder choice */}
      <Text style={styles.text}>CHOICE: {selectedType}</Text>
      <Picker
        selectedValue={selectedType}
        style={styles.picker}
        onValueChange={(itemValue) => setSelectedType(itemValue)}
      >
        <Picker.Item label="Choose an Event Type" value="" />
        <Picker.Item label="Task" value="Task" />
        <Picker.Item label="Reminder" value="Reminder" />
      </Picker>
      {/* If event is a reminder, the time of day can be chosen */}
      {selectedType === "Reminder" && <Time val={val} setVal={setVal} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  text: {
    marginTop: 10,
    marginBottom: 10,
    fontSize: 24,
    color: "white",
  },
  picker: {
    height: 35,
    width: 300,
  },
});
