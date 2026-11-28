import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  Pressable,
  StyleSheet,
} from 'react-native';

const StartScreen = ({ lat, setLat, long, setLong, setCurrentScreen }) => {
  // State variables
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [autoWeather, setAutoWeather] = useState(false);

  console.log("From latitude from parent: " + lat)
  console.log("From longitude from parent: " + long)
  // Validate latitude and longitude
  const isValid =
    latitude.trim() !== '' &&
    longitude.trim() !== '' &&
    Number.isFinite(Number(latitude)) &&
    Number.isFinite(Number(longitude)) &&
    Number(latitude) >= -90 &&
    Number(latitude) <= 90 &&
    Number(longitude) >= -180 &&
    Number(longitude) <= 180;

  // Submit function
  const handleSubmit = () => {
    console.log('Latitude:', latitude);
    console.log('Longitude:', longitude);
    console.log('Auto Weather:', autoWeather);
    setLat(latitude);
    setLong(longitude);
    setCurrentScreen('homeScreen');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weather App</Text>

      <Text style={styles.label}>Latitude</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter latitude"
        keyboardType="numbers-and-punctuation"
        value={latitude}
        onChangeText={setLatitude}
      />

      <Text style={styles.label}>Longitude</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter longitude"
        keyboardType="numbers-and-punctuation"
        value={longitude}
        onChangeText={setLongitude}
      />

      <View style={styles.switchContainer}>
        <Text>Automatically Load Weather</Text>
        <Switch value={autoWeather} onValueChange={setAutoWeather} />
      </View>

      <Pressable
        style={[styles.submitButton, !isValid && styles.disabledButton]}
        disabled={!isValid}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>Submit</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 35,
    textAlign: 'center',
  },

  label: {
    fontSize: 16,
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
  },

  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  submitButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 20,
  },

  disabledButton: {
    backgroundColor: '#AAAAAA',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
export default StartScreen