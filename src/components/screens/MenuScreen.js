import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import DishCard from '../components/DishCard';
import dishesData from '../data/dishesh';

const categories = ['Starter', 'Main Course', 'Dessert', 'Sides'];

const MenuScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('Starter');
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [vegFilter, setVegFilter] = useState(true);
  const [nonVegFilter, setNonVegFilter] = useState(true);

  const handleAddRemove = (dishId) => {
    setSelectedDishes(prev =>
      prev.includes(dishId)
        ? prev.filter(id => id !== dishId)
        : [...prev, dishId]
    );
  };

  const handleViewIngredients = (dish) => {
    navigation.navigate('IngredientDetail', { dish });
  };

  // filtering logic
  const filteredDishes = dishesData
    .filter(dish => dish.mealType.toLowerCase() === selectedCategory.toLowerCase())
    .filter(
      dish =>
        (vegFilter && dish.type.toUpperCase() === 'VEG') ||
        (nonVegFilter && dish.type.toUpperCase() === 'NON-VEG')
    )
    .filter(dish => dish.name.toLowerCase().includes(searchText.toLowerCase()));

  return (
    <View style={styles.container}>
      {/* Category Tabs */}
      <View style={styles.tabs}>
        {categories.map(cat => {
          const count = dishesData.filter(
            d => d.mealType.toLowerCase() === cat.toLowerCase() && selectedDishes.includes(d.id)
          ).length;

          return (
            <TouchableOpacity
              key={cat}
              style={[styles.tab, selectedCategory === cat && styles.selectedTab]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={selectedCategory === cat ? styles.selectedTabText : styles.tabText}>
                {cat} {count > 0 ? `(${count})` : ''}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Search Bar */}
      <TextInput
        style={styles.search}
        placeholder="Search dish for your party..."
        value={searchText}
        onChangeText={setSearchText}
      />

      {/* Veg / Non-Veg Filters */}
      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[styles.filterButton, vegFilter && styles.activeVeg]}
          onPress={() => setVegFilter(!vegFilter)}
        >
          <Text style={vegFilter ? styles.activeFilterText : styles.filterText}>Veg</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, nonVegFilter && styles.activeNonVeg]}
          onPress={() => setNonVegFilter(!nonVegFilter)}
        >
          <Text style={nonVegFilter ? styles.activeFilterText : styles.filterText}>
            Non-Veg
          </Text>
        </TouchableOpacity>
      </View>

      {/* Dish List */}
      <FlatList
        data={filteredDishes}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            isSelected={selectedDishes.includes(item.id)}
            onAddRemove={handleAddRemove}
            onViewIngredients={handleViewIngredients}
          />
        )}
      />

      {/* Summary */}
      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          Total Selected: {selectedDishes.length}
        </Text>

        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => navigation.navigate('Summary', { selectedDishes })}
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#fafafa' },

  // Tabs
  tabs: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 8,
    marginBottom: 6,
  },
  selectedTab: {
    backgroundColor: '#f57c00',
    borderColor: '#f57c00',
  },
  tabText: { fontSize: 14, color: '#333' },
  selectedTabText: { fontSize: 14, fontWeight: 'bold', color: '#fff' },

  // Search
  search: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
  },

  // Filters
  filterRow: { flexDirection: 'row', marginBottom: 12 },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    marginRight: 10,
  },
  activeVeg: { backgroundColor: '#4caf50', borderColor: '#4caf50' },
  activeNonVeg: { backgroundColor: '#f44336', borderColor: '#f44336' },
  filterText: { fontSize: 14, color: '#333', fontWeight: '500' },
  activeFilterText: { fontSize: 14, color: '#fff', fontWeight: 'bold' },

  // Summary
  summary: {
    padding: 12,
    borderTopWidth: 1,
    borderColor: '#ccc',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  summaryText: { fontSize: 16, fontWeight: 'bold' },
  continueButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#f57c00',
    borderRadius: 25,
  },
  continueText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});

export default MenuScreen;
