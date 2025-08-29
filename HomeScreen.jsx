{/* Imports */}
import React, { useState, useCallback, useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View, TextInput, Pressable } from 'react-native'; 
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { storeData, getData } from '../js files/storage'; 
import ChooseDate from '../submethods/ChooseDate';
import CurrentDate from '../submethods/CurrentDate';
import TaskOrRemind from '../submethods/TaskOrRemind';
import Repeat from '../submethods/Repeat';
import Priority from '../submethods/Priority';

export default function HomeScreen() {
  {/* Navigation and state vars */}
  const navigation = useNavigation();
  const [inputValue, setInputValue] = useState('');
  const [formattedDate, setFormattedDate] = useState('');
  const [val, setVal] = useState(0);
  const [selectedType, setSelectedType] = useState('');
  const [selectedDays, setSelectedDays] = useState([]);
  const [selectedValue, setSelectedValue] = useState('');
  const [selectedColour, setSelectedColour] = useState('#FFFFFF');

  const [currentEvents, setCurrentEvents] = useState([]);

  {/* Debugging current events (I was checking if the state was updating correctly) */}
  useEffect(() => {
    console.log('Current Events:', currentEvents);
  }, [currentEvents]);

  const handlePress = useCallback(async () => {
    {/* If time is 0, = all day, otherwise it is a val*/}
    let time = val === 0 ? "all day" : val;
  
    {/* Creating a new event object */}
    const newEvent = {
      name: inputValue,
      type: selectedType,
      date: formattedDate,
      time: time,
      repeat: selectedDays,
      priority: selectedValue,
      colour: selectedColour,
    };
  
    {/* adds the previous events and sets currentEvents array to that value */}
    try {
      const existingEvents = await getData('events') || [];
      existingEvents.push(newEvent);
      await storeData('events', existingEvents);
      setCurrentEvents(existingEvents); 
      console.log('Updated Events:', existingEvents); // Debugging
      navigation.navigate('SecondScreen'); //Automatically navigates to SecondScreen
      
    } catch (error) {
    }
  }, [inputValue, selectedType, formattedDate, selectedDays, selectedValue, selectedColour, val, navigation]);

  {/* Reset button function, all values set to default */}
  const resetForm = () => {
    setInputValue('');
    setFormattedDate('');
    setVal(0);
    setSelectedType('');
    setSelectedDays([]);
    setSelectedValue('');
    setSelectedColour('#FFFFFF');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.viewStyles}>
        <Text style={styles.textStyles}>TITLE:</Text>
        <TextInput
          placeholder="Enter the Task"
          style={styles.textInputStyles}
          value={inputValue}
          onChangeText={text => setInputValue(text)}
        />
      </View>
      <View style={styles.viewStyles}>
        <ChooseDate setFormattedDate={setFormattedDate} />
      </View>
      <View style={styles.viewStyles}>
        <CurrentDate formattedDate={formattedDate} />
      </View>
      <View style={styles.viewStyles}>
        <Text style={styles.textStyles}>Task or Reminder?:</Text>
        <TaskOrRemind selectedType={selectedType} setSelectedType={setSelectedType} val={val} setVal={setVal} />
      </View>
      <View style={styles.viewStyles}>
        <Text style={styles.textStyles}>Repeat?:</Text>
        <Repeat selectedDays={selectedDays} setSelectedDays={setSelectedDays} />
      </View>
      <View style={styles.viewStyles}>
        <Text style={styles.textStyles}>Priority?:</Text>
        <Priority selectedValue={selectedValue} setSelectedValue={setSelectedValue} selectedColour={selectedColour} setSelectedColour={setSelectedColour}/>
      </View>
      <View style={styles.viewStyles}>
        <Pressable style={styles.resetStyles} onPress={resetForm}>
            <Text style={styles.buttonText}>Reset Form!</Text>
          </Pressable>
      </View>

      {inputValue !== '' && formattedDate !== '' && selectedType !== '' && selectedColour !== '#FFFFFF' && selectedValue !== '' && (
        <View style={styles.viewStyles}>
          <Pressable style={styles.buttonStyles} onPress={handlePress}>
            <Text style={styles.buttonText}>Add Event!</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#38a3a5',
    flex: 1,
    paddingVertical: 10,
  },
  viewStyles: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginHorizontal: 10, 
    marginBottom: 20, 
  },
  textStyles: {
    fontSize: 18,
    color: 'white',
  },
  textInputStyles: {
    width: '100%',
    backgroundColor: 'white',
    borderWidth: 2,
    padding: 10,
    borderRadius: 5,
    color: 'grey',
  },
  buttonStyles: {
    width: '100%', 
    backgroundColor: '#000000', 
    padding: 15, 
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  resetStyles: {
    width: '100%', 
    backgroundColor: '#db4c40', 
    padding: 15, 
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  }
});