import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from "../../constants/data";

const localProfilePic = require("../../assets/images/profile.png");

export default function ProfileScreen() {
  const router = useRouter();

  const [userData, setUserData] = useState<any>(null);
  const [orderCount, setOrderCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadProfileData();
    }, []),
  );

  const loadProfileData = async () => {
    try {
      setLoading(true);

      const session = await AsyncStorage.getItem('user_session');
      
      if (session) {
        const user = JSON.parse(session);
        setUserData(user);
        const orders = await api.getOrders(user.id); 
        
        if (Array.isArray(orders)) {
          setOrderCount(orders.length);
        }
      } else {
        router.replace('/login');
      }

    } catch (error) {
      console.error("Gagal ambil data profil:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fungsi Logout
  const handleLogOut = async () => {
    Alert.alert("Konfirmasi", "Apakah kamu yakin ingin keluar?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Ya, Keluar",
        onPress: async () => {
          try {
            await AsyncStorage.removeItem('user_session');
            router.replace('/login'); 
          } catch (e) {
            console.error("Gagal logout", e);
          }
        },
      },
    ]);
  };

  const renderMenuItem = (
    icon: keyof typeof Ionicons.glyphMap,
    label: string,
    isLogout = false,
    onPress?: () => void
  ) => (
    <TouchableOpacity 
      style={[styles.menuItem, isLogout && styles.logoutItem]}
      onPress={onPress}
    >
      <View style={[styles.iconBox, isLogout && styles.logoutIconBox]}>
        <Ionicons
          name={icon}
          size={22}
          color={isLogout ? "#FF5252" : "#8d6e63"}
        />
      </View>
      <Text style={[styles.menuText, isLogout && styles.logoutText]}>
        {label}
      </Text>
      {!isLogout && <Ionicons name="chevron-forward" size={20} color="#ccc" />}
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={[styles.container, {justifyContent:'center', alignItems:'center'}]}>
        <ActivityIndicator size="large" color="#4E342E" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4E342E" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER AREA */}
        <View style={styles.header}>
          <View style={styles.profileInfo}>
            
            {/* FOTO PROFIL */}
            <View style={styles.avatarContainer}>
              <Image source={localProfilePic} style={styles.avatar} />
              <View style={styles.editIcon}>
                <Ionicons name="checkmark-circle" size={16} color="#fff" />
              </View>
            </View>

            {/* DATA USER (DINAMIS) */}
            <Text style={styles.name}>{userData?.name || "User"}</Text>
            <Text style={styles.email}>{userData?.email || ""}</Text>
            <Text style={styles.subInfo}>{userData?.phone || userData?.address || ""}</Text>

            <TouchableOpacity style={styles.editProfileBtn}>
              <Text style={styles.editProfileText}>Edit Profile</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* STATS CARD */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{orderCount}</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Reviews</Text>
          </View>
        </View>

        {/* MENU OPTIONS */}
        <View style={styles.menuContainer}>
          <Text style={styles.menuHeader}>Akun Saya</Text>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.push("/(tabs)/order-history")}
          >
            <View style={styles.iconBox}>
              <Ionicons name="receipt-outline" size={22} color="#8d6e63" />
            </View>
            <Text style={styles.menuText}>Riwayat Pesanan</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>

          {renderMenuItem("heart-outline", "Menu Favorit")}
          {renderMenuItem("settings-outline", "Pengaturan Akun")}

          <Text style={[styles.menuHeader, { marginTop: 20 }]}>Lainnya</Text>
          {renderMenuItem("help-circle-outline", "Bantuan & Support")}

          <View style={{ marginTop: 20, marginBottom: 40 }}>
            {/* TOMBOL LOGOUT */}
            {renderMenuItem("log-out-outline", "Keluar", true, handleLogOut)}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9F9",
  },
  header: {
    backgroundColor: "#4E342E",
    paddingTop: 60,
    paddingBottom: 50,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: "center",
  },
  profileInfo: {
    alignItems: "center",
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: "#fff",
    backgroundColor: "#ddd",
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#4CAF50",
    padding: 6,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#fff",
    elevation: 2,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 5,
  },
  email: {
    fontSize: 14,
    color: "#D7CCC8",
    marginBottom: 5,
  },
  subInfo: {
    fontSize: 12,
    color: "#D7CCC8",
    marginBottom: 15,
    fontStyle: "italic",
  },
  editProfileBtn: {
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D7CCC8",
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  editProfileText: {
    color: "#D7CCC8",
    fontSize: 12,
    fontWeight: "600",
  },
  statsCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: -35,
    borderRadius: 15,
    padding: 20,
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4E342E",
  },
  statLabel: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 30,
    backgroundColor: "#eee",
  },
  menuContainer: {
    padding: 20,
  },
  menuHeader: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
    marginLeft: 5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
  },
  logoutItem: {
    backgroundColor: "#FFEBEE",
  },
  iconBox: {
    width: 35,
    height: 35,
    borderRadius: 8,
    backgroundColor: "#EFEBE9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  logoutIconBox: {
    backgroundColor: "#FFCDD2",
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    color: "#333",
    fontWeight: "500",
  },
  logoutText: {
    color: "#D32F2F",
    fontWeight: "bold",
  },
});