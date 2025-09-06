import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, Linking, Pressable } from "react-native";

function DetailsScreen({ route }) {
  const { detail } = route.params; 

  return (
    <ScrollView style={styles.container}>
      {detail.urlToImage && (
        <Image source={{ uri: detail.urlToImage }} style={styles.image} />
      )}
      <Text style={styles.title}>{detail.title}</Text>
      <Text style={styles.author}>
        {detail.author ? `By ${detail.author}` : "Unknown Author"}
      </Text>
      <Text style={styles.date}>{new Date(detail.publishedAt).toDateString()}</Text>
      <Text style={styles.description}>{detail.description}</Text>
      <Text style={styles.content}>{detail.content}</Text>

      <Pressable onPress={() => Linking.openURL(detail.url)} style={styles.readMoreBtn}>
        <Text style={styles.readMoreText}>Read Full Article</Text>
      </Pressable>
    </ScrollView>
  );
}

export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15,
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 10,
    marginBottom: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  author: {
    fontSize: 14,
    fontStyle: "italic",
    marginBottom: 5,
    color: "#555",
  },
  date: {
    fontSize: 14,
    color: "#777",
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    marginBottom: 10,
  },
  content: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 20,
  },
  readMoreBtn: {
    backgroundColor: "#007BFF",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  readMoreText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
