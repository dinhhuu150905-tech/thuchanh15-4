import React, { useEffect, useState } from "react";

import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { getCart, updateQuantity } from "../utils/storage";



export default function CartScreen({ navigation }) {

  const [cart, setCart] = useState([]);



  const load = async () => {

    setCart(await getCart());

  };



  useEffect(() => { load(); }, []);



  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);



  return (

    <View style={styles.container}>

      {/* Nút Back */}

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>

        <Ionicons name="chevron-back" size={24} color="#f28c52" />

      </TouchableOpacity>



      <Text style={styles.title}>Your Cart 👍</Text>



      <FlatList

        data={cart}

        contentContainerStyle={{ paddingBottom: 100 }}

        keyExtractor={(i) => i.id.toString()}

        renderItem={({ item }) => (

          <View style={styles.item}>

            <Image 

              source={require("../assets/Rectangle 15.png")} 

              style={styles.exploreImg} 

            />

            

            <View style={styles.info}>

              <Text style={styles.brand}>Lauren's</Text>

              <Text style={styles.itemName}>{item.name}</Text>

              <Text style={styles.price}>₹ {item.price}</Text>

            </View>



            <View style={styles.qtyContainer}>

              <TouchableOpacity onPress={() => updateQuantity(item.id, "dec").then(load)}>

                <Text style={styles.qtyBtn}>—</Text>

              </TouchableOpacity>

              <Text style={styles.qtyText}>{item.quantity}</Text>

              <TouchableOpacity onPress={() => updateQuantity(item.id, "inc").then(load)}>

                <Text style={[styles.qtyBtn, { color: "#f28c52" }]}>+</Text>

              </TouchableOpacity>

            </View>

          </View>

          

        )}

      />



      <View style={styles.footer}>

        <View style={styles.totalRow}>

          <Text style={styles.totalLabel}>Total</Text>

          <Text style={styles.totalPrice}>₹ {total}</Text>

        </View>



        <TouchableOpacity style={styles.checkoutBtn}>

          <Text style={styles.checkoutText}>Proceed to checkout</Text>

        </TouchableOpacity>

      </View>

    </View>

  );

}



const styles = StyleSheet.create({

  container: { flex: 1, padding: 25, backgroundColor: "#fbfbfb" },

  backBtn: { width: 40, height: 40, backgroundColor: '#fff', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 20, elevation: 2 },

  title: { fontSize: 24, fontWeight: "700", marginBottom: 30 },

  item: {

    flexDirection: "row",

    backgroundColor: "#fff",

    padding: 15,

    borderRadius: 22,

    marginBottom: 15,

    alignItems: "center",

    elevation: 1,

  },

  itemImg: { width: 60, height: 60, borderRadius: 15, backgroundColor: '#f0f0f0' },

  info: { flex: 1, marginLeft: 15 },

  brand: { color: "#aaa", fontSize: 12 },

  itemName: { fontWeight: "600", fontSize: 15, marginVertical: 2 },

  price: { color: "#f28c52", fontWeight: "700" },

  qtyContainer: { 

    flexDirection: "row", 

    alignItems: "center", 

    backgroundColor: "#f8f8f8", 

    borderRadius: 10, 

    padding: 5 

  },

  qtyBtn: { paddingHorizontal: 10, fontSize: 18, color: "#ccc" },

  qtyText: { fontWeight: "700", marginHorizontal: 5 },

  footer: { position: 'absolute', bottom: 100, left: 25, right: 25 },

  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },

  totalLabel: { fontSize: 18, fontWeight: '600' },

  totalPrice: { fontSize: 18, fontWeight: '700', color: '#f28c52' },

  checkoutBtn: { backgroundColor: "#f28c52", padding: 18, borderRadius: 20, alignItems: "center" },

  checkoutText: { color: "#fff", fontWeight: "700", fontSize: 16 }

});