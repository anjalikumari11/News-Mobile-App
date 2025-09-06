import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

function Slider() {
  const navigation = useNavigation();

  const categories = [
    "Business",
    "Entertainment",
    "General",
    "Health",
    "Science",
    "Sports",
    "Technology",
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Pressable style={styles.box} onPress={() => navigation.navigate("Category", { category: item })}>
            <Text style={styles.category}>{item}</Text>
          </Pressable>
        )}
        contentContainerStyle={{ gap: 10 }}
      />

     
    </View>
  );
}

export default Slider;

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  box: {
    width: 120,
    height: 40,
    backgroundColor: "#dadada",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  category: {
    fontSize: 16,
    fontWeight: "600",
  }
});
