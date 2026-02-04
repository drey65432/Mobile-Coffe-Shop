import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { useCart } from '../../context/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { formatRupiah, getLocalImage } from '../../constants/data';

export default function CartScreen() {
  const router = useRouter();
  
  const { items, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  const total = getTotalPrice();

  return (
    <View style={styles.container}>
      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={80} color="#ccc" />
          <Text style={styles.emptyText}>Keranjang masih kosong</Text>
          <TouchableOpacity onPress={() => router.push('/menu')} style={styles.shopButton}>
            <Text style={styles.shopButtonText}>Mulai Pesan</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContainer}
            renderItem={({ item }) => (
              <View style={styles.cartItem}>
                <Image source={getLocalImage(item.image_name)} style={styles.itemImage} />
                
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>{formatRupiah(item.price)}</Text>

                  <View style={styles.quantityContainer}>
                    <TouchableOpacity 
                      onPress={() => updateQuantity(item.id, item.quantity - 1)}
                      style={styles.qtyButton}
                    >
                      <Ionicons name="remove" size={20} color="#8d6e63" />
                    </TouchableOpacity>
                    
                    <Text style={styles.qtyText}>{item.quantity}</Text>
                    
                    <TouchableOpacity 
                      onPress={() => updateQuantity(item.id, item.quantity + 1)}
                      style={styles.qtyButton}
                    >
                      <Ionicons name="add" size={20} color="#8d6e63" />
                    </TouchableOpacity>
                  </View>
                </View>
                
                <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.deleteButton}>
                  <Ionicons name="trash-outline" size={24} color="#FF5252" />
                </TouchableOpacity>
              </View>
            )}
          />

          <View style={styles.footer}>
            <View style={styles.totalContainer}>
              <Text style={styles.totalLabel}>Total:</Text>
              <Text style={styles.totalPrice}>{formatRupiah(total)}</Text>
            </View>
 
            <TouchableOpacity 
              style={styles.checkoutButton}
              onPress={() => router.push('/modal')} 
            >
              <Text style={styles.checkoutButtonText}>Lanjut Pembayaran</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9F9' },
  listContainer: { padding: 20 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { marginTop: 10, fontSize: 16, color: '#888' },
  shopButton: { marginTop: 20, backgroundColor: '#8d6e63', padding: 12, borderRadius: 8 },
  shopButtonText: { color: '#fff', fontWeight: 'bold' },
  cartItem: { flexDirection: 'row', backgroundColor: '#fff', padding: 10, borderRadius: 12, marginBottom: 15, alignItems: 'center', elevation: 2 },
  itemImage: { width: 70, height: 70, borderRadius: 10, backgroundColor: '#eee' },
  itemDetails: { flex: 1, marginLeft: 15 },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  itemPrice: { color: '#8d6e63', fontWeight: '600' },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  qtyButton: { backgroundColor: '#f0f0f0', padding: 4, borderRadius: 6 },
  qtyText: { marginHorizontal: 12, fontWeight: 'bold' },
  deleteButton: { padding: 10 },
  footer: { padding: 20, backgroundColor: '#fff', elevation: 10, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  totalContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  totalLabel: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  totalPrice: { fontSize: 18, fontWeight: 'bold', color: '#8d6e63' },
  checkoutButton: { backgroundColor: '#8d6e63', padding: 16, borderRadius: 12, alignItems: 'center' },
  checkoutButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});