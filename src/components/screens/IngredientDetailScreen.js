import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const IngredientDetailScreen = ({ route }) => {
  const { dish } = route.params; // Receive the dish object from navigation

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{dish.name}</Text>
      <Text style={styles.description}>{dish.description}</Text>

      <Text style={styles.sectionTitle}>Ingredients:</Text>
      {dish.ingredients && dish.ingredients.length > 0 ? (
        dish.ingredients.map((item, index) => (
          <Text key={index} style={styles.ingredientItem}>
            • {item}
          </Text>
        ))
      ) : (
        <Text style={styles.ingredientItem}>No ingredients available</Text>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 5 },
  description: { fontSize: 14, marginBottom: 15, color: '#555' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  ingredientItem: { fontSize: 14, marginLeft: 10, marginBottom: 5, color: '#333' },
});

export default IngredientDetailScreen;
