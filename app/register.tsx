import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { API_BASE_URL } from '../constants/data'; 

export default function RegisterScreen() {
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: ''
  });
  
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!formData.name || !formData.email || !formData.password) {
      Alert.alert("Gagal", "Nama, Email, dan Password wajib diisi!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/register.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        Alert.alert("Berhasil", "Akun berhasil dibuat! Silakan Login.", [
          { text: "OK", onPress: () => router.back() } 
        ]);
      } else {
        Alert.alert("Gagal", result.message || "Terjadi kesalahan.");
      }

    } catch (error) {
      console.error("Register Error:", error);
      Alert.alert("Error", "Gagal menghubungi server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#4E342E" />
        </TouchableOpacity>
        <Text style={styles.title}>Daftar Akun</Text>
        <Text style={styles.subtitle}>Bergabunglah dengan komunitas pecinta kopi kami</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Ionicons name="person-outline" size={20} color="#8d6e63" style={styles.icon} />
          <TextInput 
            placeholder="Nama Lengkap" 
            style={styles.input} 
            value={formData.name}
            onChangeText={(t) => setFormData({...formData, name: t})}
          />
        </View>

        <View style={styles.inputGroup}>
          <Ionicons name="mail-outline" size={20} color="#8d6e63" style={styles.icon} />
          <TextInput 
            placeholder="Email" 
            style={styles.input} 
            keyboardType="email-address"
            autoCapitalize="none"
            value={formData.email}
            onChangeText={(t) => setFormData({...formData, email: t})}
          />
        </View>

        <View style={styles.inputGroup}>
          <Ionicons name="call-outline" size={20} color="#8d6e63" style={styles.icon} />
          <TextInput 
            placeholder="Nomor HP" 
            style={styles.input} 
            keyboardType="phone-pad"
            value={formData.phone}
            onChangeText={(t) => setFormData({...formData, phone: t})}
          />
        </View>

        <View style={styles.inputGroup}>
          <Ionicons name="location-outline" size={20} color="#8d6e63" style={styles.icon} />
          <TextInput 
            placeholder="Alamat" 
            style={styles.input} 
            value={formData.address}
            onChangeText={(t) => setFormData({...formData, address: t})}
          />
        </View>

        <View style={styles.inputGroup}>
          <Ionicons name="lock-closed-outline" size={20} color="#8d6e63" style={styles.icon} />
          <TextInput 
            placeholder="Password" 
            style={styles.input} 
            secureTextEntry
            value={formData.password}
            onChangeText={(t) => setFormData({...formData, password: t})}
          />
        </View>

        <TouchableOpacity 
          style={styles.button} 
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Daftar Sekarang</Text>
          )}
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Sudah punya akun? </Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.link}>Masuk disini</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 30, paddingTop: 60, backgroundColor: '#FFF3E0' },
  backBtn: { marginBottom: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#4E342E' },
  subtitle: { fontSize: 16, color: '#8d6e63', marginTop: 5 },
  form: { padding: 30, marginTop: -20, backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, flex: 1 },
  inputGroup: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#eee', borderRadius: 12, marginBottom: 15, paddingHorizontal: 15, backgroundColor: '#FAFAFA' },
  icon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 15, fontSize: 16, color: '#333' },
  button: { backgroundColor: '#4E342E', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 20, shadowColor: '#4E342E', shadowOffset: {width: 0, height: 4}, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 30 },
  footerText: { color: '#666' },
  link: { color: '#4E342E', fontWeight: 'bold' }
});