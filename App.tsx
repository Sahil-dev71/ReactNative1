import React from "react";
import { 
  SafeAreaView,
  Text,
  View,
  TextInput,
  StyleSheet
} from "react-native";
function App(){
  const [text,onChangeText] = React.useState("Type Something...")
  return (
    <SafeAreaView>
  <View>
    <Text style={styles.darkMode}>Hellooo world!!!</Text>
    <TextInput
    onChangeText={onChangeText}
    value={text}
    keyboardType="numeric"
    />
  </View>
</SafeAreaView>
  )
}
const styles =StyleSheet.create({
   darkMode:{
        color: "#ffffff",
        backgroundColor: "#000000"
    },
})

export default App;