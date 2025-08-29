import AsyncStorage from '@react-native-async-storage/async-storage';

{/* Taken from Expo AsyncStorage Docs, get Data is tweaked a bit to return [] if not parsed correctly*/}
export const storeData = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
  }
};

export const getData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    return [];
  }
};

export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
  }
};


export const clearStorage = async () => {
  try {
    await AsyncStorage.clear();
  } catch (e) {
  }
};