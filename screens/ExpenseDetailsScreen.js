import React, { useState, useEffect } from "react";
import {View, Text} from "react-native";
import api from "../services/api";

export default function ExpenseDetailsScreen({ route }) {
    const { id } = route.params;
    const [expense, setExpense] = useState({});
    const loadExpense = async () => {
        const res = await api.get(`/expenses/${id}`);
        setExpense(res.data);
    };
    useEffect(() => {
        loadExpense();
    }, []);

    return(
        <View style={{ padding: 30 }}>
        <Text>Name: {expense.name}</Text>
        <Text>Amount: {expense.amount}</Text>
        <Text>Description: {expense.description}</Text>
        <Text>Category: {expense.category}</Text>
        <Text>Date: {expense.date}</Text>
        </View>
    )
}