import React from 'react';
import { Stack } from 'expo-router';
import { HeaderShownContext } from '@react-navigation/elements';




export default function RootLayout() {


  return (
    
      <Stack screenOptions={{headerShown:false}}>
       <Stack.Screen name='index'/>
       <Stack.Screen name='Login'/>
       <Stack.Screen name='SignUp'/>
      </Stack>
   
  );
}
