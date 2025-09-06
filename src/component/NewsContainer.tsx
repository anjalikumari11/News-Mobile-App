import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

function NewsContainer() {
    const [articles, setArticles] = useState([]);
    const navigation = useNavigation();
    const [inputText, setinputText] = useState("");


    const getNews = async (query = "") => {
        try {
            const res = await axios.get("https://newsapi.org/v2/top-headlines", {
                params: {
                    country: "us",
                    q: query,
                    apiKey: "8ea7bdce07674c379d694b9c620d86ad",
                },
            });
            setArticles(res.data.articles);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getNews();
    }, []);

    return (
        <>
            <View style={styles.searchBox}>
                <TextInput
                    style={styles.searchInput}
                    placeholder='Search...'
                    placeholderTextColor="#888"
                    onChangeText={text => setinputText(text)}
                    value={inputText}
                    onSubmitEditing={() => getNews(inputText)}
                />
                <Pressable style={styles.searchBtn} onPress={() => getNews(inputText)}>
                    <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>Search</Text>
                </Pressable>
            </View>
            <FlatList
                data={articles}
                renderItem={({ item }) => (
                    <View style={styles.newsDiv}>
                        <View style={styles.newsBoxContainer}>
                            <Text style={styles.mainHeading}>{item.source.name}</Text>
                            <Pressable onPress={() => navigation.navigate("Details", { detail: item })}>
                                {item.urlToImage && (
                                    <Image source={{ uri: item.urlToImage }} style={styles.newsImage} />
                                )}
                            </Pressable>
                             <Text style={styles.date}>{new Date(item.publishedAt).toDateString()}</Text>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.paragraph}>{item.description}</Text>
                        </View>
                    </View>
                )}
            />

        </>

    )
}

export default NewsContainer

const styles = StyleSheet.create({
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
    date:{
        marginTop:5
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
    searchBox: {
        marginTop: 15,
        paddingHorizontal: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#ccc",
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: "#fff"
    },
    searchBtn: {
        backgroundColor: "green",
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center"
    }
})
