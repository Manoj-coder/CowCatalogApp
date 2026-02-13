/**
 * Cow Catalog App
 * React Native CLI, no Expo.
 */

import React from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {colors} from './src/theme';
import {createStackNavigator} from '@react-navigation/stack';
import type {RootStackParamList} from './src/types';
import {CowListScreen} from './src/screens/CowListScreen';
import {AddCowScreen} from './src/screens/AddCowScreen';
import {CowDetailScreen} from './src/screens/CowDetailScreen';

const Stack = createStackNavigator<RootStackParamList>();

function App(): React.JSX.Element {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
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
    </>
  );
}

export default App;
