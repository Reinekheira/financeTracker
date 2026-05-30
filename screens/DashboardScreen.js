import React, { useState,useEffect } from "react";

import { View, FlatList, Button, Text, TouchableOpacity } from "react-native";
import api from "../services/api";

export default function DashboardScreen({ navigation}) {
    const [expenses, setExpenses] = useState([]);
    const getExpenses = async () => {
        try{
            const res = await api.get("/expenses");
            setExpenses(res.data);
        } catch{
            alert("Failed loading expenses");
        }
        }

        useEffect(() => {
            getExpenses();
        }, []);

        const deleteExpense = async (id) => {
            await api.delete(`/expenses/${id}`);
            getExpenses();
        }

        return(
            <View style={{ flex: 1, padding: 20 }}>
                <Button title="Add Expense" onPress={() => navigation.navigate("AddExpense")} />
                    <FlatList data={expenses}
                    keyExtractor ={(item)=>item.id}
                    renderItem={({item})=>(
                        <TouchableOpacity onPress={() => navigation.navigate("ExpenseDetails", { id:item.id })}>
                            <View style={{ padding: 15, marginTop: 15, backgroundColort:"#eee" }}>
                                <Text>{item.name}</Text>
                                <Text>
                                    Amount : {item.amount}
                                </Text>
                                <Button title="Delete" onPress={() => deleteExpense(item.id)} />
                            </View>
                        </TouchableOpacity>
                    )}
                    />
            </View>
        );
    }
     