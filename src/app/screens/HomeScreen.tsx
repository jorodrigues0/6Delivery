import React from "react";
import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import BottomNav from "../screens/components/BottomNav";
import { menu } from "../screens/data/menu";

export default function HomeScreen({ navigation }:any) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>6DELIVERY</Text>
      </View>

      <Text style={styles.sectionTitle}>DESTAQUES DO DIA</Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate("Product", { product: item })}>
            <View style={styles.itemCard}>
              <Image source={item.image} style={styles.image} />
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>R$ {item.price.toFixed(2)}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <BottomNav navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f0f0" },
  header: {
    backgroundColor: "#d59a2a",
    paddingVertical: 30,
    alignItems: "center",
  },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff", fontFamily: "serif" },
  sectionTitle: {
    alignSelf: "center",
    marginVertical: 10,
    fontWeight: "bold",
    color: "#7a4c00",
  },
  itemCard: { alignItems: "center", marginVertical: 10 },
  image: { width: 250, height: 150, borderRadius: 10 },
  itemName: { marginTop: 5, fontWeight: "bold" },
  itemPrice: { color: "#000" },
});
