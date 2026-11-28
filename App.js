/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import StartScreen from './components/StartScreen';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  Button,
  TextInput,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import CreateEditProfile from './components/CreateEditProfile';

const ScreenNames = {
  homeScreen: 'homeScreen',
  startScreen: 'startScreen',
  createEditProfileScreen: 'createEditProfileScreen',
};

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  
  console.log('Hey there');
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <MainContainer />
    </SafeAreaProvider>
  );
}

function MainContainer() {
  const safeAreaInsets = useSafeAreaInsets();
  const [inputValue, setInputValue] = useState('');
  const [counter, setCounter] = useState(0);
  const [currentScreen, setCurrentScreen] = useState('startScreen');
  const [longitude, setLong] = useState(0.0);
  const [latitude, setLat] = useState(0.0);
  const isUserCreated = false;

  const buttonPressed = () => {
    console.log('Button pressed: ' + counter);

    setCounter(counter + 1);
  };

  function anotherButtonPressed() {
    console.log('Another button pressed');
  }

  return (
    <View style={styles.container}>
      {inputValue !== '' && <Text style={styles.text}>{inputValue}</Text>}
      {currentScreen === ScreenNames.homeScreen ? (
        <HomeScreen />
      ) : currentScreen === ScreenNames.startScreen ? (
        <StartScreen lat={latitude} setLat={setLatitude} long={longitude} setLong={setLongitude}
        setCurrentScreen={setCurrentScreen}/>
      ) : (
        <CreateEditProfile/>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'red',
  },
});

export default App;

