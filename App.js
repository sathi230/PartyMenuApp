import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import MenuScreen from './screens/MenuScreen';
import IngredientDetailScreen from './screens/IngredientDetailScreen';
import SummaryScreen from './screens/SummaryScreen'; // ✅ added

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Menu" 
          component={MenuScreen} 
          options={{ title: 'Party Menu' }}
        />
        <Stack.Screen 
          name="IngredientDetail" 
          component={IngredientDetailScreen} 
          options={{ title: 'Dish Ingredients' }}
        />
        <Stack.Screen 
          name="Summary" 
          component={SummaryScreen} 
          options={{ title: 'Summary' }} // ✅ new summary screen
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
