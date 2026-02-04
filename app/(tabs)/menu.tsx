import { View, Text, StyleSheet, TextInput, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { api, MenuItem, Category, formatRupiah, getLocalImage } from '../../constants/data';
import { useCart } from '../../context/CartContext';

export default function MenuScreen() {
  const { addToCart } = useCart();
  
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    fetchMenu();
  }, [selectedCategory, searchQuery]);

  const getIconName = (categoryName: string): keyof typeof Ionicons.glyphMap => {
    const name = categoryName.toLowerCase();
    if (name.includes('coffee')) return 'cafe'; 
    if (name.includes('snack') || name.includes('food')) return 'fast-food'; 
    if (name.includes('non')) return 'water'; 
    if (name === 'all') return 'grid'; 
    return 'restaurant'; 
  };

  const loadInitialData = async () => {
    try {
      const cats = await api.getCategories();
  
      setCategories([{ id: 0, name: 'All', icon: '' }, ...cats]);
      await fetchMenu();
    } catch (error) {
      console.error(error);
    }
  };

  const fetchMenu = async () => {
    setLoading(true);
    try {
      const catParam = selectedCategory === 'All' ? 'all' : selectedCategory;
      const data = await api.getMenuItems(catParam, searchQuery);
      setMenuItems(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const renderCategoryItem = ({ item }: { item: Category }) => {
    const isActive = 
      (selectedCategory === 'all' && item.name === 'All') || 
      (selectedCategory === item.name);

    return (
      <TouchableOpacity 
        style={[styles.catItem, isActive && styles.catItemActive]}
        onPress={() => setSelectedCategory(item.name === 'All' ? 'all' : item.name)}
      >

        <Ionicons 
          name={getIconName(item.name)} 
          size={18} 
          color={isActive ? '#fff' : '#666'} 
        />
        <Text style={[styles.catText, isActive && styles.catTextActive]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderMenuItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.menuCard}>
      <Image source={getLocalImage(item.image_name)} style={styles.menuImage} />
      <View style={styles.menuInfo}>
        <View>
          <Text style={styles.menuTitle}>{item.name}</Text>
          <Text style={styles.menuDesc} numberOfLines={2}>{item.description}</Text>
        </View>
        <View style={styles.menuFooter}>
          <Text style={styles.menuPrice}>{formatRupiah(item.price)}</Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => addToCart(item)}
          >
            <Ionicons name="add" size={16} color="#fff" />
            <Text style={styles.addButtonText}>Tambah</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.headerArea}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Cari menu favoritmu..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        {/* Categories List */}
        <View>
          <FlatList
            horizontal
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item.id.toString()}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catList}
          />
        </View>
      </View>

      {/* Menu List */}
      {loading ? (
        <ActivityIndicator size="large" color="#8d6e63" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={menuItems}
          renderItem={renderMenuItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.menuList}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
               <Ionicons name="cafe-outline" size={60} color="#ddd" />
               <Text style={styles.emptyText}>Menu tidak ditemukan :(</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9F9' },
  headerArea: { backgroundColor: '#fff', paddingBottom: 15, paddingTop: 40, borderBottomLeftRadius: 20, borderBottomRightRadius: 20, elevation: 4 },
  
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', marginHorizontal: 20, marginBottom: 15, paddingHorizontal: 15, borderRadius: 12, height: 45 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: '#333' },
  
  catList: { paddingHorizontal: 20 },
  catItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 25, marginRight: 10 },
  catItemActive: { backgroundColor: '#4E342E' },
  catText: { marginLeft: 8, color: '#666', fontWeight: '600', fontSize: 13 },
  catTextActive: { color: '#fff' },
  
  menuList: { padding: 20, paddingBottom: 100 },
  menuCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, marginBottom: 16, padding: 12, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
  menuImage: { width: 100, height: 100, borderRadius: 12, backgroundColor: '#eee' },
  menuInfo: { flex: 1, marginLeft: 15, justifyContent: 'space-between' },
  menuTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  menuDesc: { fontSize: 12, color: '#888', marginTop: 2 },
  menuFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  menuPrice: { fontSize: 16, fontWeight: 'bold', color: '#8d6e63' },
  addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#8d6e63', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
  addButtonText: { color: '#fff', fontSize: 12, fontWeight: 'bold', marginLeft: 4 },
  
  emptyContainer: { alignItems: 'center', marginTop: 80 },
  emptyText: { textAlign: 'center', marginTop: 15, color: '#999', fontSize: 16 },
});