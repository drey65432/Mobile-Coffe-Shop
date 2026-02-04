import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../constants/data';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Perhatian", "Email dan Password tidak boleh kosong.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (result.success) {
        await AsyncStorage.setItem('user_session', JSON.stringify(result.data));
        
        router.replace('/(tabs)'); 
      } else {
        Alert.alert("Gagal Masuk", result.message || "Email atau password salah.");
      }

    } catch (error) {
      console.error("Login Error:", error);
      Alert.alert("Error", "Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="cafe" size={80} color="#4E342E" />
        <Text style={styles.appName}>CoffeeShop</Text>
        <Text style={styles.welcome}>Selamat Datang Kembali!</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Ionicons name="mail" size={20} color="#8d6e63" style={styles.icon} />
          <TextInput 
            placeholder="Email Anda" 
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputGroup}>
          <Ionicons name="lock-closed" size={20} color="#8d6e63" style={styles.icon} />
          <TextInput 
            placeholder="Password" 
            style={styles.input}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity style={styles.forgotBtn}>
          <Text style={styles.forgotText}>Lupa Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.button} 
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Masuk</Text>
          )}
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Belum punya akun? </Text>
          <TouchableOpacity onPress={() => router.push('/register')}>
            <Text style={styles.link}>Daftar disini</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF3E0', justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 40 },
  appName: { fontSize: 28, fontWeight: 'bold', color: '#4E342E', marginTop: 10 },
  welcome: { fontSize: 16, color: '#8d6e63', marginTop: 5 },
  form: { backgroundColor: '#fff', marginHorizontal: 30, padding: 30, borderRadius: 25, elevation: 10, shadowColor: '#000', shadowOffset: {width: 0, height: 5}, shadowOpacity: 0.1, shadowRadius: 10 },
  inputGroup: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#eee', marginBottom: 20, paddingBottom: 10 },
  icon: { marginRight: 15 },
  input: { flex: 1, fontSize: 16, color: '#333' },
  forgotBtn: { alignSelf: 'flex-end', marginBottom: 20 },
  forgotText: { color: '#8d6e63', fontSize: 12 },
  button: { backgroundColor: '#4E342E', padding: 15, borderRadius: 12, alignItems: 'center', marginBottom: 20 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center' },
  footerText: { color: '#666', fontSize: 14 },
  link: { color: '#4E342E', fontWeight: 'bold', fontSize: 14 }
});