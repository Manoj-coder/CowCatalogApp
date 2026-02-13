/**
 * Cow Catalog App - Main Entry Point
 * React Native CLI (no Expo)
 */

import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {CowListScreen} from './src/screens/CowListScreen';
import {AddCowScreen} from './src/screens/AddCowScreen';
import {CowDetailScreen} from './src/screens/CowDetailScreen';

export type RootStackParamList = {
  CowList: undefined;
  AddCow: undefined;
  CowDetail: {cowId: string};
};

const Stack = createStackNavigator<RootStackParamList>();

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="CowList"
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="CowList" component={CowListScreen} />
        <Stack.Screen name="AddCow" component={AddCowScreen} />
        <Stack.Screen name="CowDetail" component={CowDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
