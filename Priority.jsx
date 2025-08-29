import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function Priority({
  selectedValue,
  setSelectedValue,
  selectedColour,
  setSelectedColour,
}) {
  useEffect(() => {
    {
      {/* If priority, default colour is red */}
      selectedValue === "Yes" && setSelectedColour("#db4c40");
    }
  }, [selectedValue, selectedColour]);

  return (
    <View style={styles.container}>
      {/* Dropdown menu for choosing priority/not priority */}
      <Text style={styles.text}>CHOICE: {selectedValue}</Text>
      <Picker
        selectedValue={selectedValue}
        style={styles.picker}
        onValueChange={(itemValue) => setSelectedValue(itemValue)}
      >
        <Picker.Item label="Select Priority Level" value="" />
        <Picker.Item label="Yes, this is a priority event" value="Yes" />
        <Picker.Item label="No, this is not a priority event" value="No" />
      </Picker>

      {selectedValue === "No" && (
        <View>
          {/* If not priority, dropdown menu to choose colour of event */}
          <Text>Pick a colour for the event:</Text>
          <Picker
            selectedValue={selectedColour}
            style={styles.picker}
            onValueChange={(itemValue) => setSelectedColour(itemValue)}
          >
            <Picker.Item label="Pick a Color" value="" />
            <Picker.Item label="Orange" value="#ee964b" />
            <Picker.Item label="Yellow" value="#f4d35e" />
            <Picker.Item label="Green" value="#c5d86d" />
            <Picker.Item label="Blue" value="#00b2ca" />
            <Picker.Item label="Purple" value="#ab87ff" />
          </Picker>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#38a3a5",
  },
  text: {
    fontSize: 24,
    color: "white",
    marginBottom: 10,
  },
  picker: {
    height: 50,
    width: 300,
    color: "black",
  },
  selectedColorText: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
  },
});
