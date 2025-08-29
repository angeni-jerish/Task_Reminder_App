import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import Slider from "@react-native-community/slider";

export default function Time({ val, setVal }) {
  const [selectedValue, setSelectedValue] = useState("all day");

  return (
    <View style={styles.container}>
      {/* Chosen time is displayed as slider is adjusted */}
      <Text style={styles.text}>
        CHOICE:
        {selectedValue === "spec" && <>{val}:00</>}
      </Text>
      {/* User can choose between all day or specific time with the dropdown */}
      <Picker
        selectedValue={selectedValue}
        style={styles.picker}
        onValueChange={(itemValue) => setSelectedValue(itemValue)}
      >
        <Picker.Item label="All Day" value="all day" />
        <Picker.Item label="Specific Time" value="spec" />
      </Picker>
      {selectedValue === "spec" && (
        <>
          {/* Slider used for time selection */}
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={24}
            step={1}
            value={val}
            onValueChange={(sliderValue) => setVal(sliderValue)}
            minimumTrackTintColor="#1EB1FC"
            maximumTrackTintColor="#000000"
            thumbTintColor="#1EB1FC"
          />
          <Text style={styles.timeLabel}>Selected Time: {val}:00</Text>
          <Text style={styles.timeLabel}>
            *Please Choose 24:00 if indicating midnight*
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-end",
  },
  text: {
    marginTop: 30,
    fontSize: 24,
    color: "white",
  },
  picker: {
    height: 50,
    width: 300,
    color: "black",
  },
  slider: {
    width: 300,
    height: 40,
  },
  timeLabel: {
    fontSize: 15,
    color: "white",
  },
});
