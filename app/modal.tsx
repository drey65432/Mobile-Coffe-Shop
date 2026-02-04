import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; 
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { api, formatRupiah } from '../constants/data';

type PaymentMethod = 'Tunai' | 'Transfer Bank' | 'E-Wallet';

export default function ModalScreen() {
  const router = useRouter();

  const { items, getTotalPrice, clearCart, getDeliveryFee } = useCart();
  
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Tunai');
  const [paymentNumber, setPaymentNumber] = useState(''); 
  const [isProcessing, setIsProcessing] = useState(false);

  const total = getTotalPrice();
  const deliveryFee = getDeliveryFee();
  const grandTotal = total + deliveryFee;

  const handleCheckout = async () => {
    if (items.length === 0) {
      Alert.alert('Keranjang Kosong', 'Yuk pesan kopi dulu!');
      return;
    }

    if (paymentMethod !== 'Tunai' && paymentNumber.trim() === '') {
      Alert.alert('Peringatan', `Mohon isi ${paymentMethod === 'Transfer Bank' ? 'Nomor Rekening' : 'Nomor HP'} Anda.`);
      return;
    }

    setIsProcessing(true);
    try {
      const result = await api.createOrder(items, grandTotal, deliveryFee);
      
      if (result.success || result.order_id) {
        clearCart();
        Alert.alert('Berhasil', 'Pesanan diterima! Mohon tunggu sebentar.', [
          { text: 'OK', onPress: () => router.replace('/(tabs)/order-history') } 
        ]);
      } else {
        Alert.alert('Gagal', result.message || 'Gagal membuat pesanan.');
      }
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Gagal menghubungi server backend.');
    } finally {
      setIsProcessing(false);
    }
  };

  const renderPaymentOption = (type: PaymentMethod, icon: keyof typeof Ionicons.glyphMap, label: string) => (
    <TouchableOpacity 
      style={[styles.paymentOption, paymentMethod === type && styles.selectedOption]}
      onPress={() => {
        setPaymentMethod(type);
        setPaymentNumber('');
      }}
    >
      <Ionicons name={icon} size={24} color={paymentMethod === type ? '#8d6e63' : '#666'} />
      <Text style={[styles.paymentText, paymentMethod === type && styles.selectedText]}>{label}</Text>
      {paymentMethod === type && <Ionicons name="checkmark-circle" size={20} color="#8d6e63" />}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Checkout & Pembayaran</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ringkasan Biaya</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Total Harga ({items.length} item)</Text>
            <Text style={styles.value}>{formatRupiah(total)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Ongkos Kirim</Text>
            <Text style={styles.value}>{formatRupiah(deliveryFee)}</Text>
          </View>
          <View style={[styles.row, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total Bayar</Text>
            <Text style={styles.totalValue}>{formatRupiah(grandTotal)}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pilih Pembayaran</Text>
          {renderPaymentOption('Tunai', 'cash-outline', 'Tunai (COD)')}
          {renderPaymentOption('Transfer Bank', 'card-outline', 'Transfer Bank')}
          {renderPaymentOption('E-Wallet', 'wallet-outline', 'E-Wallet (GoPay/OVO)')}
        </View>

        {paymentMethod !== 'Tunai' && (
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>
              {paymentMethod === 'Transfer Bank' ? 'Nomor Rekening Bank' : 'Nomor HP E-Wallet'}
            </Text>
            <TextInput
              style={styles.textInput}
              placeholder={paymentMethod === 'Transfer Bank' ? 'Contoh: 1234567890' : 'Contoh: 0812-3456-7890'}
              keyboardType="number-pad"
              value={paymentNumber}
              onChangeText={setPaymentNumber}
            />
            <Text style={styles.hint}>
              *Masukkan nomor yang valid untuk konfirmasi.
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.checkoutButton, isProcessing && styles.disabledButton]} 
          onPress={handleCheckout}
          disabled={isProcessing}
        >
          {isProcessing ? (
             <ActivityIndicator color="#fff" />
          ) : (
             <Text style={styles.checkoutButtonText}>Bayar Sekarang</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    backgroundColor: '#4E342E',
    padding: 20,
    paddingTop: 50, 
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  content: { flex: 1, padding: 15 },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    elevation: 2, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  totalRow: { borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 10, marginTop: 5 },
  label: { color: '#666' },
  value: { color: '#333', fontWeight: '500' },
  totalLabel: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: '#8d6e63' },
  
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 10,
  },
  selectedOption: { borderColor: '#8d6e63', backgroundColor: '#FFF8F6' },
  paymentText: { marginLeft: 10, flex: 1, color: '#333', fontSize: 15 },
  selectedText: { color: '#8d6e63', fontWeight: 'bold' },
  
  inputContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    elevation: 2,
  },
  inputLabel: { fontSize: 14, color: '#666', marginBottom: 8 },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#FAFAFA',
  },
  hint: { fontSize: 12, color: '#999', marginTop: 5, fontStyle: 'italic' },

  footer: { padding: 20, backgroundColor: '#fff', elevation: 10 },
  checkoutButton: {
    backgroundColor: '#8d6e63',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  disabledButton: { backgroundColor: '#BCAaa4' },
  checkoutButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});