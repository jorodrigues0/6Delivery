import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import BottomNav from "../screens/components/BottomNav";

export default function ProductScreen({ route, navigation }:any) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>6DELIVERY</Text>
      </View>

      <Image source={product.image} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>R$ {product.price.toFixed(2)}</Text>
      <Text style={styles.desc}>{product.desc}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Cart", { product })}
      >
        <Text style={styles.buttonText}>ADICIONAR AO PEDIDO</Text>
      </TouchableOpacity>

      <BottomNav navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f0f0" },
  header: { backgroundColor: "#d59a2a", paddingVertical: 30, alignItems: "center" },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff" },
  image: { width: "90%", height: 200, alignSelf: "center", borderRadius: 10, marginTop: 20 },
  name: { textAlign: "center", fontWeight: "bold", fontSize: 18, marginTop: 10 },
  price: { textAlign: "center", fontSize: 16, color: "#000" },
  desc: { margin: 20, textAlign: "center" },
  button: {
    backgroundColor: "#d59a2a",
    marginHorizontal: 40,
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
