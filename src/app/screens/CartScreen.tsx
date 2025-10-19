import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import BottomNav from "../screens/components/BottomNav";
import { menu } from "../screens/data/menu";

export default function CartScreen({ navigation }:any) {
  const cartItems = [
    { ...menu[0], qty: 1 },
    { ...menu[1], qty: 2 },
  ];

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>PEDIDO</Text>
      </View>

      {cartItems.map((item, i) => (
        <View key={i} style={styles.itemRow}>
          <Image source={item.image} style={styles.image} />
          <Text style={styles.qty}>{item.qty}</Text>
          <Text style={styles.price}>R$ {item.price.toFixed(2)}</Text>
        </View>
      ))}

      <Text style={styles.total}>TOTAL: R$ {total.toFixed(2)}</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>FAZER PEDIDO</Text>
      </TouchableOpacity>

      <BottomNav navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f0f0" },
  header: { backgroundColor: "#d59a2a", paddingVertical: 30, alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    marginVertical: 10,
  },
  image: { width: 80, height: 60, borderRadius: 10 },
  qty: { fontWeight: "bold" },
  price: { fontWeight: "bold" },
  total: { textAlign: "center", fontSize: 18, marginVertical: 20 },
  button: {
    backgroundColor: "#d59a2a",
    marginHorizontal: 40,
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
