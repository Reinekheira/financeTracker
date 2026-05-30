import React, {useState} from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import api from "../services/api";


export default function LoginScreen({ navigation }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const loginUser=async()=>{
        if(!username || !password){
            Alert.alert("All fields required");
            return;
        }

        try{
            const res = await api.get(
                `/users?username=${username}`
            );

            if(res.data.length === 0){
                Alert.alert("User not found");
                return;
            }

            let user = res.data[0];
            if(user.password === password){
                Alert.alert("Login Success");

                navigation.replace("Dashboard", { user: user });

            } else {
                Alert.alert("Wrong password");
            }
        } catch (error) {
            Alert.alert("Network Error");
        }
    };

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Finance Tracker Login</Text>
            <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input}/>
            <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input}/>
            <Button title="Login" onPress={loginUser}/>
        </View>
    );
}

    const styles = StyleSheet.create({
        container: {
            flex:1,
            justifyContent:"center",
            padding:20
        },
        title: {
            fontSize:28,
            fontWeight:"bold",
            marginBottom:30
        },
        input: {
            borderWidth:1,
            padding:12,
            marginBottom:20
        }
    });