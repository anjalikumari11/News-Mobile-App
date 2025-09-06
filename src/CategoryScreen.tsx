import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native'

function CategoryScreen({ route }) {
  const { category } = route.params;
  const [news, setNews] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get(
          `https://newsapi.org/v2/top-headlines`,
          {
            params: {
              category: category.toLowerCase(),
              country: "us",
              apiKey: "8ea7bdce07674c379d694b9c620d86ad",
            },
          }
        );
        setNews(response.data.articles || []);
      } catch (error) {
        console.error(error);
      }
    }
    fetchNews();
  }, [])
  return (
    <>
      <Text style={styles.heading}>{category} News</Text>
      <FlatList
        data={news}
        renderItem={({ item }) => (
          <View style={styles.newsDiv}>
            <View style={styles.newsBoxContainer}>
              <Text style={styles.mainHeading}>{item.source.name}</Text>
              <Pressable onPress={()=> navigation.navigate("Details", { detail: item })}>
                {item.urlToImage && (
                  <Image source={{ uri: item.urlToImage }} style={styles.newsImage} />
                )}
              </Pressable>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.paragraph}>{item.description}</Text>
            </View>
          </View>
        )}
      />
    </>

  )
}

export default CategoryScreen

const styles = StyleSheet.create({
  heading: {
    fontSize: 30,
    backgroundColor: "#d6ceceff",
    padding: 10, color: "#443c3cff",
    fontWeight: 600
  },
  newsDiv: {
    padding: 10,
    marginTop: 5
  },
  mainHeading: {
    fontSize: 20,
    fontWeight: 700,
    paddingVertical: 10
  },
  newsImage: {
    height: 300,
    width: "100%",
    padding: 10,
    borderRadius: 5
  },
  newsBoxContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 600,
    marginVertical: 10
  },
  paragraph: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 10,
  },
})
