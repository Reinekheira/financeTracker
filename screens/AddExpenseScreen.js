import React, {useState} from "react";
import { View, TextInput, Button, Alert } from "react-native";
import api from "../services/api";

export default function AddExpenseScreen({ navigation }) {
    const [name, setName] = useState("");  
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");

    const saveExpense = async () => {
        if(!name || !amount){
            Alert.alert("Name and Amount are required");
            return;
        }

        try{
            await api.post("/expenses", {
                name, 
                amount,
                description
            });
            Alert.alert("Expense added");
            navigation.goBack();
        } catch{
            Alert.alert("Failed to save");
        }
    };
    return(
        <View style={{ padding: 20 }}>
            <TextInput placeholder="Expense Name" value={name} onChangeText={setName} />
            <TextInput placeholder="Amount" value={amount} onChangeText={setAmount} keyboardType="numeric" />
            <TextInput placeholder="Description" value={description} onChangeText={setDescription} />
            <Button title="Save Expense" onPress={saveExpense} />
        </View>
    );
}
