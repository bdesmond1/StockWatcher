import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

function CreateEditProfile({ isUserCreated }) {
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    dateOfBirth: '',
    gender: '',
  });

  // Runs on every keystroke in any profile input
  useEffect(() => {
    console.log('useEffect ran!');
  }, [userData]);

  // Update a specific property in userData
  const updateField = (field, value) => {
    setUserData({
      ...userData,
      [field]: value,
    });
  };

  // Validate required fields
  const isValid =
    userData.firstName.trim() !== '' &&
    userData.lastName.trim() !== '' &&
    userData.email.trim() !== '' &&
    userData.phoneNumber.trim() !== '' &&
    userData.dateOfBirth.trim() !== '' &&
    userData.gender.trim() !== '';

  const handleSubmit = () => {
    console.log(userData);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        {isUserCreated ? 'Edit Profile' : 'User Registration'}
      </Text>

      <Text style={styles.label}>First Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter first name"
        value={userData.firstName}
        onChangeText={text => updateField('firstName', text)}
      />

      <Text style={styles.label}>Last Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter last name"
        value={userData.lastName}
        onChangeText={text => updateField('lastName', text)}
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={userData.email}
        onChangeText={text => updateField('email', text)}
      />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter phone number"
        keyboardType="phone-pad"
        value={userData.phoneNumber}
        onChangeText={text => updateField('phoneNumber', text)}
      />

      <Text style={styles.label}>Date of Birth</Text>
      <TextInput
        style={styles.input}
        placeholder="MM/DD/YYYY"
        value={userData.dateOfBirth}
        onChangeText={text => updateField('dateOfBirth', text)}
      />

      <Text style={styles.label}>Gender</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter gender"
        value={userData.gender}
        onChangeText={text => updateField('gender', text)}
      />

      <Pressable
        style={[styles.submitButton, !isValid && styles.disabledButton]}
        disabled={!isValid}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>Submit</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    paddingTop: 50,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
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

export default CreateEditProfile;
