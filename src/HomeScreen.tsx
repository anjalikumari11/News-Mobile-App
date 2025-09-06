import React from 'react'
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import Slider from './component/slider'
import NewsContainer from './component/NewsContainer'

function HomeScreen() {
    return (
        <ScrollView >
            <Slider />
            <NewsContainer />
        </ScrollView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    nav: {
        fontSize: 30,
        marginHorizontal: 20,
        padding: 10,
        fontWeight: 500
    },

})