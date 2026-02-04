import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  api,
  formatRupiah,
  getLocalImage,
  MenuItem,
} from "../../constants/data";
import { useCart } from "../../context/CartContext";

export default function HomeScreen() {
  const router = useRouter();
  const { addToCart } = useCart();

  const [specials, setSpecials] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [userName, setUserName] = useState("Drey");

  const avatarUrl = `https://ui-avatars.com/api/?name=${userName}&background=8d6e63&color=fff&size=128`;

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  const loadData = async () => {
    try {
      const session = await AsyncStorage.getItem("user_session");
      if (session) {
        const user = JSON.parse(session);
        setUserName(user.name);
        setUserName("Guest");
      }

      const data = await api.getSpecialItems();
      setSpecials(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const QuickCategory = ({
    name,
    icon,
  }: {
    name: string;
    icon: keyof typeof Ionicons.glyphMap;
  }) => (
    <TouchableOpacity
      style={styles.catWrapper}
      onPress={() => router.push("/menu")}
    >
      <View style={styles.catIconBg}>
        <Ionicons name={icon} size={24} color="#8d6e63" />
      </View>
      <Text style={styles.catLabel}>{name}</Text>
    </TouchableOpacity>
  );

  const renderSpecialItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.card}>
      <Image source={getLocalImage(item.image_name)} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.cardDesc} numberOfLines={1}>
          {item.description}
        </Text>
        <View style={styles.cardFooter}>
          <Text style={styles.cardPrice}>{formatRupiah(item.price)}</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => addToCart(item)}
          >
            <Ionicons name="add" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderPopularItem = (item: MenuItem, index: number) => (
    <View key={index} style={styles.popCard}>
      <Image source={getLocalImage(item.image_name)} style={styles.popImage} />
      <View style={styles.popInfo}>
        <Text style={styles.popTitle}>{item.name}</Text>
        <Text style={styles.popDesc} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.popPrice}>{formatRupiah(item.price)}</Text>
      </View>
      <TouchableOpacity
        style={styles.popAddBtn}
        onPress={() => addToCart(item)}
      >
        <Text style={styles.popAddText}>Beli</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Selamat Pagi,</Text>
          <Text style={styles.username}>{userName}</Text>
        </View>
        <TouchableOpacity onPress={() => router.push("/(tabs)/profile")}>
          <Image source={{ uri: avatarUrl }} style={styles.avatar} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.banner}>
          <View style={styles.bannerTextContainer}>
            <Text style={styles.bannerTitle}>Diskon 50%</Text>
            <Text style={styles.bannerSubtitle}>
              Khusus pembelian pertama hari ini!
            </Text>
          </View>
          <Ionicons
            name="cafe"
            size={70}
            color="#5D4037"
            style={{ opacity: 0.8 }}
          />
        </View>

        <View style={styles.quickCatContainer}>
          <Text style={styles.sectionTitle}>Mau minum apa?</Text>
          <View style={styles.catRow}>
            <QuickCategory name="Kopi" icon="cafe" />
            <QuickCategory name="Non Kopi" icon="water" />
            <QuickCategory name="Snack" icon="fast-food" />
            <QuickCategory name="Semua" icon="grid" />
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Rekomendasi Spesial</Text>
          <TouchableOpacity onPress={() => router.push("/menu")}>
            <Text style={styles.seeAll}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#8d6e63" />
        ) : (
          <FlatList
            horizontal
            data={specials}
            renderItem={renderSpecialItem}
            keyExtractor={(item) => item.id.toString()}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
          />
        )}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Paling Laris</Text>
        </View>

        <View style={styles.popList}>
          {specials.map((item, index) => renderPopularItem(item, index))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9F9",
    paddingTop: 40,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  greeting: { fontSize: 14, color: "#666" },
  username: { fontSize: 22, fontWeight: "bold", color: "#4E342E" },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#fff",
  },
  banner: {
    backgroundColor: "#D7CCC8",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
    elevation: 2,
  },
  bannerTextContainer: { flex: 1 },
  bannerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4E342E",
    marginBottom: 5,
  },
  bannerSubtitle: { fontSize: 13, color: "#5D4037" },
  quickCatContainer: { marginBottom: 25 },
  catRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  catWrapper: { alignItems: "center" },
  catIconBg: {
    width: 55,
    height: 55,
    backgroundColor: "#fff",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    elevation: 1,
  },
  catLabel: { fontSize: 12, color: "#555", fontWeight: "600" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    marginTop: 10,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#333" },
  seeAll: { color: "#8d6e63", fontWeight: "bold" },
  listContainer: { paddingBottom: 10 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    width: 200,
    marginRight: 15,
    padding: 10,
    elevation: 2,
  },
  cardImage: {
    width: "100%",
    height: 120,
    borderRadius: 12,
    backgroundColor: "#eee",
    marginBottom: 10,
  },
  cardContent: { paddingHorizontal: 5 },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 2,
  },
  cardDesc: { fontSize: 12, color: "#888", marginBottom: 10 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardPrice: { fontSize: 15, fontWeight: "bold", color: "#8d6e63" },
  addButton: { backgroundColor: "#8d6e63", padding: 8, borderRadius: 10 },
  popList: { marginTop: 5 },
  popCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 12,
    marginBottom: 15,
    alignItems: "center",
    elevation: 1,
  },
  popImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: "#eee",
  },
  popInfo: { flex: 1, marginLeft: 15 },
  popTitle: { fontSize: 16, fontWeight: "bold", color: "#333" },
  popDesc: { fontSize: 12, color: "#888", marginVertical: 4 },
  popPrice: { fontSize: 15, fontWeight: "bold", color: "#8d6e63" },
  popAddBtn: {
    backgroundColor: "#FFF3E0",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  popAddText: { color: "#8d6e63", fontWeight: "bold", fontSize: 12 },
});
