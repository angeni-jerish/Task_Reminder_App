import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

//route ( from online research) used to refernence event object on both screens using navigation
export default function ThirdScreen({ route }) {
  const { event } = route.params || {};

  // If no event haas been selected, displays default message
  if (!event) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>No Event Selected!</Text>
        <Text style={styles.text}>Click on one of the Reminders on the Events Page to view details here!</Text>
      </View>
    );
  }

  //otherwise returns information about selected event, and 'N/A' in the case it isnt provided (extra check)
  return (
    <View style={[styles.container, { backgroundColor: event.colour }]}>
      <Text style={styles.title}>Name: {event.name || 'N/A'}</Text>
      <Text style={styles.text}>Date: {event.date || 'N/A'}</Text>
      <Text style={styles.text}>Time: {event.time || 'N/A'}</Text>
      <Text style={styles.text}>Priority: {event.priority || 'N/A'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:'#000000'
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'white',
  },
  text: {
    fontSize: 20,
    color: 'white',
    marginVertical: 5,
  },
});