import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CurrentDate({ formattedDate }) {
  const date = new Date(formattedDate); 
  date.setHours(date.getHours() + 24); //fix timezone issue
  console.log('Formatted Date:', formattedDate); //debugging
  console.log('Date Object:', date); //debugging

  

  // Check if date is invalid
  if (isNaN(date.getTime())) {
    return (
      <View style={styles.container}>
        <Text style={styles.dateText}>Click a Date!</Text>
      </View>
    );
  }

  //prints out date in formatted way like in wireframe
  const strDate = date.toDateString();
  const len = strDate.length;
  const newDate = strDate.substring(0, len - 5);
  const newYear = strDate.substring(len - 4);
  return (
    <View style={styles.container}>
      <Text style={styles.dateText}>{newDate}</Text>
      <Text style={styles.yearText}>{newYear}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-end',
  },
  dateText: {
    marginTop: 10,
    fontSize: 40,
    color: 'white',
  },
  yearText: {
    fontSize: 40,
    color: 'white',
  },
});