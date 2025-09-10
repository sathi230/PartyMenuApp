import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import dishesData from '../data/dishesh';

const SummaryScreen = ({ route }) => {
  const { selectedDishes } = route.params;

  // Get only selected dishes
  const selectedData = dishesData.filter(d => selectedDishes.includes(d.id));

  // Group by category
  const grouped = selectedData.reduce((acc, dish) => {
    if (!acc[dish.mealType]) acc[dish.mealType] = [];
    acc[dish.mealType].push(dish);
    return acc;
  }, {});

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Selected Dishes</Text>

      {Object.keys(grouped).map(category => (
        <View key={category} style={styles.categoryBlock}>
          <Text style={styles.categoryTitle}>{category}</Text>
          <FlatList
            data={grouped[category]}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <Text style={styles.dishItem}>• {item.name}</Text>
            )}
          />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  categoryBlock: { marginBottom: 20 },
  categoryTitle: { fontSize: 18, fontWeight: '600', marginBottom: 6 },
  dishItem: { fontSize: 16, color: '#333', marginLeft: 10 },
});

export default SummaryScreen;
