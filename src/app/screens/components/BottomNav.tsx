import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function BottomNav({ navigation }:any) {
  return (
    <View style={styles.nav}>
      <TouchableOpacity onPress={() => navigation.navigate("Home")}>
        <Ionicons name="home" size={24} color="#000" />
      </TouchableOpacity>
      <Ionicons name="search" size={24} color="#000" />
      <TouchableOpacity onPress={() => navigation.navigate("Cart")}>
        <Ionicons name="list" size={24} color="#000" />
      </TouchableOpacity>
      <Ionicons name="person" size={24} color="#000" />
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 15,
    backgroundColor: "#d59a2a",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
});
