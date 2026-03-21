import React from "react";
import { View, StyleSheet, Image } from "react-native"; // Thêm Image vào đây
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import ScanScreen from "../screens/ScanScreen";
import CartScreen from "../screens/CartScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 80,
          position: "absolute",
          bottom: 25,
          left: 20,
          right: 20,
          borderRadius: 30,
          backgroundColor: "#fff",
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 15,
          elevation: 8,
          borderTopWidth: 0,
        },
        tabBarIcon: ({ focused }) => {
          let iconSource;
          let iconColor = focused ? "#5c6bc0" : "#b0b0b0";

          // Gán ảnh tương ứng từ assets
          if (route.name === "Home") {
            iconSource = require("../assets/Group 152.png");
          } else if (route.name === "Scan") {
            iconSource = require("../assets/Vector.png");
          } else if (route.name === "Cart") {
            iconSource = require("../assets/Group 161.png");
          } else if (route.name === "Notification") {
            iconSource = require("../assets/Group 153.png");
          } else if (route.name === "History") {
            iconSource = require("../assets/Group 154.png");
          }

          return (
            <View style={[
              styles.iconWrapper, 
              focused && styles.activeIconWrapper
            ]}>
              <Image 
                source={iconSource} 
                style={{ 
                  width: 24, 
                  height: 24, 
                  tintColor: iconColor // Giữ cái này nếu bạn muốn icon đổi màu xanh/xám
                }} 
                resizeMode="contain"
              />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Notification" component={HomeScreen} /> 
      <Tab.Screen name="Scan" component={ScanScreen} />
      <Tab.Screen name="History" component={HomeScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={Tabs} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  iconWrapper: {
    padding: 10,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeIconWrapper: {
    backgroundColor: "#f0f4ff", // Màu nền nhẹ khi icon được chọn
  }
});