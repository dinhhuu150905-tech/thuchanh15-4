import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function HomeScreen({ navigation }) {
  // Component Card cho mục Insights
  const InsightCard = ({ img, title, sub, bgColor, onPress }) => (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={[styles.iconBox, { backgroundColor: bgColor }]}>
        <Image source={img} style={styles.iconImg} />
      </View>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSub}>{sub}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.hello}>Hello 👋</Text>
          <Text style={styles.name}>Christie Doe</Text>
        </View>
        <Image
          source={require("../assets/Mask Group.png")} 
          style={styles.avatar}
        />
      </View>

      {/* Section: Your Insights */}
      <Text style={styles.sectionTitle}>Your Insights</Text>
      <View style={styles.grid}>
        <InsightCard 
          // Sửa: Trong ảnh không thấy scan.png, mình đổi theo file Group 151.png có sẵn
          img={require("../assets/Group 157.png")}
          title="Scan new"
          sub="Scanned 483"
          bgColor="#ede7f6"
          onPress={() => navigation.navigate("Scan")} 
        />

        <InsightCard 
          img={require("../assets/Frame.png")}
          title="Counterfeits"
          sub="Counterfeited 32"
          bgColor="#ffebee"
        />

        <InsightCard 
          img={require("../assets/Group 158.png")}
          title="Success"
          sub="Checkouts 8"
          bgColor="#e8f5e9"
        />

        <InsightCard 
          img={require("../assets/Group 151.png")}
          title="Directory"
          sub="History 26"
          bgColor="#e1f5fe"
        />
      </View>

      <View style={styles.exploreHeader}>
        <Text style={styles.sectionTitle}>Explore More</Text>
        <TouchableOpacity>
          <Ionicons name="arrow-forward" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <View style={styles.exploreGrid}>
          <Image 
            source={require("../assets/Rectangle 31.png")} 
            style={styles.exploreImg} 
          />
          <Image 
            source={require("../assets/Rectangle 45.png")} 
            style={styles.exploreImg} 
          />
      </View>
      
      <View style={{ height: 120 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 25, paddingTop: 60 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30
  },
  hello: { fontSize: 26, fontWeight: "800", color: "#333" },
  name: { fontSize: 16, color: "gray", marginTop: 2 },
  avatar: { width: 50, height: 50, borderRadius: 12 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#444",
    marginBottom: 15
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 25
  },
  card: {
    width: "47%",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingVertical: 25,
    paddingHorizontal: 10,
    marginBottom: 15,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2
  },
  iconBox: {
    width: 55,
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15
  },
  cardTitle: { fontSize: 17, fontWeight: "700", color: "#333" },
  cardSub: { color: "#aaa", fontSize: 13, marginTop: 4 },
  exploreHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 15
  },
  iconImg: {
    width: 28,
    height: 28,
    resizeMode: "contain"
  },
  exploreGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  exploreImg: {
    width: (width - 65) / 2,  
    height: 150,                
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    resizeMode: 'contain',    
  }
});