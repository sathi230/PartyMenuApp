import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const DishCard = ({ dish, isSelected, onAddRemove, onViewIngredients }) => {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {dish.description} <Text style={styles.readMore}>... Read more</Text>
        </Text>

        {/* Ingredient link */}
        <TouchableOpacity onPress={() => onViewIngredients(dish)}>
          <Text style={styles.ingredient}>📙 Ingredient</Text>
        </TouchableOpacity>
      </View>

      {/* Dish Image */}
      <View>
        <Image
          source={
            dish.image
              ? { uri: dish.image }
              : require('../assets/placeholder.png')
          }
          style={styles.image}
        />

        {/* Add / Remove button */}
        <TouchableOpacity
          style={[styles.actionButton, isSelected ? styles.removeBtn : styles.addBtn]}
          onPress={() => onAddRemove(dish.id)}
        >
          <Text style={isSelected ? styles.removeText : styles.addText}>
            {isSelected ? 'Remove' : 'Add +'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  name: { fontSize: 16, fontWeight: '600' },
  desc: { fontSize: 14, color: '#555', marginVertical: 4 },
  readMore: { color: '#999', fontSize: 13 },
  ingredient: { color: '#f57c00', fontWeight: 'bold', marginTop: 4 },
  image: { width: 80, height: 80, borderRadius: 10 },
  actionButton: {
    marginTop: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  addBtn: { backgroundColor: '#e8f5e9' },
  removeBtn: { backgroundColor: '#ffebee' },
  addText: { color: 'green', fontWeight: 'bold' },
  removeText: { color: 'red', fontWeight: 'bold' },
});

export default DishCard;
