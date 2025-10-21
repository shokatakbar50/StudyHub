import React from "react";
import { router, Stack } from "expo-router";
import Details from './Details';
import Icon from 'react-native-vector-icons/Ionicons';


const AppLayout = () => {
  return (
      <Stack screenOptions={{headerShown: false}}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="Details" options={{headerShown : true , headerTitle :  "" , headerLeft : ()=> (<Icon name="arrow-back" size={24} color="#DB8606" style={{ marginRight: 10 }} onPress={() => router.back() } />)}}/>
      </Stack>
  );
};

export default AppLayout;
