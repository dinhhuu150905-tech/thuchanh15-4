import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert, Dimensions, Platform, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { addToCart } from "../utils/storage";
import { useCart } from "../context/CartContext";

const { width, height } = Dimensions.get("window");

export default function ScanScreen({ navigation }) {
  const { refreshCart } = useCart();

  const handleAdd = async () => {
    try {
      await addToCart({ 
        id: 1, 
        name: "Orange Juice", 
        price: 149,
        image: require("../assets/Rectangle 15.png") 
        });
        await refreshCart();
      
      if (Platform.OS === 'web') {
        window.alert("Thành công: Đã thêm vào giỏ hàng!");
      } else {
        Alert.alert("Thành công", "Đã thêm vào giỏ hàng!");
      }
    } catch (error) {
      console.log("Lỗi:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={24} color="#5c6bc0" />
      </TouchableOpacity>

      <View style={styles.responsiveWrapper}>
        
        <View style={styles.mainContent}>
          <View style={styles.scanArea}>
            <Image 
              source={require("../assets/ScanScreen.png")} 
              style={styles.mainImage} 
            />
            <View style={styles.scannerOverlay}>
              <View style={[styles.corner, styles.tl]} />
              <View style={[styles.corner, styles.tr]} />
              <View style={[styles.corner, styles.bl]} />
              <View style={[styles.corner, styles.br]} />
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.productCard}>
            <View style={styles.thumbContainer}>
              <Image 
                source={require("../assets/Rectangle 15.png")} 
                style={styles.thumbImage} 
              />
            </View>
            
            <View style={styles.infoContainer}>
              <Text style={styles.brandTitle}>Lauren's</Text>
              <Text style={styles.productTitle}>Orange Juice</Text>
            </View>

            <TouchableOpacity style={styles.plusButton} onPress={handleAdd}>
              <Ionicons name="add" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FDF1E6", 
    position: 'relative',
  },
  responsiveWrapper: {
    flex: 1,
    width: Platform.OS === 'web' ? 450 : '100%', 
    maxWidth: '100%',
    alignSelf: 'center', 
    position: 'relative',
  },
  backBtn: { 
    position: 'absolute', 
    top: 40, 
    left: 20, 
    zIndex: 99, 
    backgroundColor: '#fff', 
    width: 42,
    height: 42,
    borderRadius: 12, 
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
  scanArea: {
    width: width > 600 ? 300 : width * 0.75, 
    aspectRatio: 0.8,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mainImage: { 
    width: '80%', 
    height: '80%', 
    resizeMode: "contain" 
  },
  scannerOverlay: { 
    position: "absolute", 
    width: '100%', 
    height: '100%',
  },
  corner: { 
    position: 'absolute', 
    width: 45, 
    height: 45, 
    borderColor: '#fff', 
    borderWidth: 4,
  },
  tl: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 35 },
  tr: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 35 },
  bl: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 35 },
  br: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 35 },

  footer: {
    paddingHorizontal: 20,
    paddingBottom: 120, 
    alignItems: 'center',
  },
  productCard: { 
    width: '100%',
    backgroundColor: "#fff", 
    padding: 10, 
    borderRadius: 20, 
    flexDirection: "row", 
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 5
  },
  thumbContainer: {
    backgroundColor: '#f8f8f8',
    padding: 5,
    borderRadius: 12,
  },
  thumbImage: { 
    width: 45, 
    height: 45, 
    resizeMode: 'contain'
  },
  infoContainer: { 
    flex: 1, 
    marginLeft: 12 
  },
  brandTitle: { 
    color: '#bbb', 
    fontSize: 12,
    fontWeight: '500'
  },
  productTitle: { 
    fontWeight: "700", 
    fontSize: 16, 
    color: '#333' 
  },
  plusButton: { 
    backgroundColor: "#5c6bc0", 
    width: 48, 
    height: 48, 
    borderRadius: 14, 
    justifyContent: 'center', 
    alignItems: 'center' 
  }
});