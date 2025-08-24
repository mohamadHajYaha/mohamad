// App.js
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';

const App = () => {
  const [userData, setUserData] = useState(null);

  const getData = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
      const data = await response.json();
      setUserData(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Button title="Requast Data" onPress={getData} color="#0759f0ff" />

      {userData && (
        <View style={styles.card}>
          <Text style={styles.title}>Data</Text>
          <Text>Name : {userData.name}</Text>
          <Text>User name: {userData.username}</Text>
          <Text>Mail: {userData.email}</Text>
          <Text>Phone Number: {userData.phone}</Text>
          <Text>Website: {userData.website}</Text>
          <Text>The company: {userData.company.name}</Text>
          <Text>Catch Phrase: {userData.company.catchPhrase}</Text>
          <Text>Bs: {userData.company.bs}</Text>
          <Text>Address:</Text>
          <Text>Street: {userData.address.street}</Text>
          <Text>Suite: {userData.address.suite}</Text>
          <Text>City: {userData.address.city}</Text>
          <Text>Zipcode: {userData.address.zipcode}</Text>
          <Text>Geo:</Text>
          <Text>Lat: {userData.address.geo.lat}</Text>
          <Text>Lng: {userData.address.geo.lng}</Text>
          
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  card: {
    marginTop: 20,
    padding: 20,
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});

export default App;
