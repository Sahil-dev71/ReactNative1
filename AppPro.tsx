import React, { JSX } from "react";
import {
SafeAreaView,
View,
Text,
useColorScheme,
StyleSheet,
} from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
 function AppPro(): JSX.Element{
    const colorScheme = useColorScheme()==="dark";
    return (
        <SafeAreaProvider>
            <View style={styles.container}>
                <Text style={colorScheme? styles.darkMode:styles.lightMode}>Hello world !!</Text>
            </View>
        </SafeAreaProvider>
    )
 }
 const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems: "center",
        justifyContent: "center"
    },
    darkMode:{
        color: "#ffffff",
        backgroundColor: "#000000"
    },
    lightMode:{
        color:"#000000",
        backgroundColor:"#f4f4f4"
    }

 })
 export default AppPro;