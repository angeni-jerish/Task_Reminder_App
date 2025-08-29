{/* Imports */}
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Pressable, CheckBox } from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import { getData, removeData } from '../js files/storage';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function SecondScreen() {
  {/* Navigation used, state variables*/}
  const navigation = useNavigation();
  const [currentEvents, setCurrentEvents] = useState([]);
  const [selectedTasks, setSelectedTasks] = useState(new Set());

  {/* used callback to get previous events and store in fetchEvents */}
  const fetchEvents = useCallback(async () => {
    try {
      const retrievedEvents = await getData('events') || []; 
      console.log('Retrieved events:', retrievedEvents); //debugging
      setCurrentEvents(retrievedEvents);
    } catch (e) {
    }
  }, []);

  useEffect(() => {
    console.log('Fetching events...'); //debugging
    fetchEvents(); 
  }, [fetchEvents]);

  {/* Clearing all events */}
  const handleClearAll = async () => {
    try {
      await removeData('events');
      setCurrentEvents([]); // set back to blank arrray
    } catch (error) {
    }
  };

  {/* For refresh button */}
  const handleRefresh = () => {
    fetchEvents(); // Call fetchEvents again refresh data
  };

  // Handle checkbox changes
  const handleCheckBoxChange = useCallback((taskId) => {
    setSelectedTasks(prevSelectedTasks => {
      const updatedSelection = new Set(prevSelectedTasks);
      if (updatedSelection.has(taskId)) {
        updatedSelection.delete(taskId);
      } else {
        updatedSelection.add(taskId);
      }
      return updatedSelection;
    });
  }, []);

  // Update events and storage based on selected tasks
  useEffect(() => {
    const updateEventsAndStorage = async () => {
      try {
        setCurrentEvents(prevEvents => {
          const updatedEvents = prevEvents.filter(event => !selectedTasks.has(event.id));
          console.log('Updated events:', updatedEvents);
          return updatedEvents;
        });

        for (const taskId of selectedTasks) {
          await removeData(taskId); // Remove selected task(taken from for loop) from storage
        }
      } catch (e) {
        console.error('Error updating events:', e);
      }
    };

    {/* if there are selected tasks */}
    if (selectedTasks.size > 0) {
      updateEventsAndStorage();
    }
  }, [selectedTasks]);

  {/* Navigates to Third Screen when a reminder is clicked */}
  const handlePress = (event) => {
    if (event.type === 'Reminder') {
      navigation.navigate('ThirdScreen', { event });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.viewStyles}>
        <Text style={styles.eventNameText}>Events:</Text>
      </View>
      <View style={styles.viewStyles}>
        <Pressable style={styles.clearAllButton} onPress={handleClearAll}>
          <Text style={styles.buttonText}>Clear All Events</Text>
        </Pressable>
        <Pressable style={styles.refreshButton} onPress={handleRefresh}>
          <Text style={styles.buttonText}>Refresh Events</Text>
        </Pressable>
      </View>
      <View style={styles.eventsContainer}>
        {/* If there are events, display, else a "no events" message displayed */}
        {currentEvents.length > 0 ? (
          currentEvents.map((event) => (
            <Pressable
              key={event.id}
              style={[styles.button, { backgroundColor: event.colour }]}
              onPress={() => handlePress(event)}
            >
              {/* Displays differently based on task or reminder*/}
              {event.type === 'Reminder' && (
                <View>
                  <View style={styles.topContainer}>
                    <View style={styles.priorityRepeatContainer}>
                      {event.priority === 'Yes' && (
                        <Text style={styles.priorityText}>PRIORITY</Text>
                      )}
                      {event.repeat.length !== 0 && (
                        <Text style={styles.dateTimeText}>{event.repeat.join(", ")}</Text>
                      )}
                    </View>
                    <View style={styles.dateTimeContainer}>
                      <Text style={styles.dateTimeText}>{event.date}</Text>
                      <Text style={styles.dateTimeText}>
                        {event.time !== 'all day' ? `${event.time}:00` : event.time}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.middleContainer}>
                    <Text style={styles.eventNameText}>{event.name}</Text>
                  </View>
                </View>
              )}
  
              {event.type === 'Task' && (
                <View>
                  <View style={styles.topContainer}>
                    <View style={styles.priorityRepeatContainer}>
                      {event.priority === 'Yes' && (
                        <Text style={styles.priorityText}>PRIORITY</Text>
                      )}
                      {event.repeat.length !== 0 && (
                        <Text style={styles.dateTimeText}>{event.repeat.join(", ")}</Text>
                      )}
                    </View>
                    <View style={styles.dateTimeContainer}>
                      <Text style={styles.dateTimeText}>{event.date}</Text>
                    </View>
                  </View>
                  <View style={styles.taskContainer}>
                    <CheckBox
                      value={selectedTasks.has(event.id)}
                      onValueChange={() => handleCheckBoxChange(event.id)}
                      style={styles.checkbox}
                    />
                    <Text style={styles.taskName}>{event.name}</Text>
                  </View>
                </View>
              )}
            </Pressable>
          ))
        ) : (
          <Text style={styles.noEventsText}>No events available</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#36454F',
  },
  viewStyles: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventsContainer: {
    flexDirection: 'column',
    flexWrap: 'wrap',
  },
  checkbox: {
    marginRight: 15,
    width: 50,
    height: 50,
  },
  button: {
    width: '100%',
    height: 140,
    borderRadius: 15,
    marginVertical: 10,
    padding: 10,
  },
  clearAllButton: {
    width: '25%', 
    backgroundColor: '#db4c40', 
    padding: 15, 
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  refreshButton: {
    width: '25%', 
    backgroundColor: '#1EB1FC', 
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginTop: 10,
  },
  topContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priorityRepeatContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  dateTimeContainer: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  middleContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventNameText: {
    color: 'white',
    fontSize: 24, 
    fontWeight: 'bold',
  },
  taskName: {
    color: 'white',
    fontSize: 24, 
    marginLeft: 15,
    fontWeight: 'bold',
  },
  dateTimeText: {
    color: 'white',
    fontSize: 16,
  },
  priorityText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  noEventsText: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});