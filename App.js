import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
  Image,
  RefreshControl,
  Platform,
  StatusBar,
  TextInput, // Ditambahkan untuk fitur Search Bar
} from 'react-native';

import axios from 'axios';

// 1. Deklarasi Styles di atas agar aman dari hoisting error di Expo Snack
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#0a2e0a',
    marginBottom: 10,
  },
  searchBar: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginHorizontal: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    fontSize: 15,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  infoText: {
    fontSize: 15,
    color: '#555',
    marginTop: 12,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#e74c3c',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryBtn: {
    backgroundColor: '#00b894',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 3, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: 80,
    height: 80,
    backgroundColor: '#fff',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  cardPrice: {
    fontSize: 16,
    color: '#00b894',
    fontWeight: 'bold',
    marginTop: 6,
  },
  cardRating: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
});

// 2. Komponen Card Teroptimasi
const ProductCard = React.memo(({ item }) => {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.cardImage}
        resizeMode="contain"
      />

      <View style={styles.cardInfo}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {item.title}
        </Text>

        <Text style={styles.cardPrice}>${item.price}</Text>

        <Text style={styles.cardRating}>
          ⭐ {item.rating?.rate ?? '0'} ({item.rating?.count ?? 0})
        </Text>
      </View>
    </View>
  );
});

// 3. Komponen Utama App
export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState(''); // State untuk menyimpan query pencarian

  async function fetchProducts(isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const response = await axios.get('https://fakestoreapi.com/products');
      setProducts(response.data);
    } catch (err) {
      setError('Gagal memuat produk. Periksa koneksi internetmu.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  // FITUR LEVEL 2: Filter Data Secara Lokal (Client-side Filter) berdasarkan teks input
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  const renderItem = useCallback(({ item }) => <ProductCard item={item} />, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🛒 ShopCatalog</Text>

      {/* FITUR LEVEL 2: Search Bar Input */}
      {!loading && !error && (
        <TextInput
          style={styles.searchBar}
          placeholder="Cari produk di sini..."
          value={searchQuery}
          onChangeText={(text) => setSearchQuery(text)}
          clearButtonMode="while-editing"
        />
      )}

      {/* LOADING UTAMA */}
      {loading && !refreshing && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#00b894" />
          <Text style={styles.infoText}>Memuat produk...</Text>
        </View>
      )}

      {/* ERROR */}
      {!loading && error && (
        <View style={styles.center}>
          <Text style={styles.errorText}>😢 {error}</Text>
          <TouchableOpacity
            style={styles.retryBtn}
            onPress={() => fetchProducts(false)}
          >
            <Text style={styles.retryText}>🔄 Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* SUKSES (Merender daftar produk berdasarkan hasil filter pencarian) */}
      {!loading && !error && filteredProducts.length > 0 && (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ padding: 12 }}
          renderItem={renderItem}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => fetchProducts(true)}
              colors={['#00b894']}
            />
          }
        />
      )}

      {/* FITUR LEVEL 2: Empty State (Muncul saat hasil pencarian tidak ditemukan) */}
      {!loading && !error && filteredProducts.length === 0 && (
        <View style={styles.center}>
          <Text style={styles.errorText}>🔍 Produk tidak ditemukan</Text>
          <Text style={styles.infoText}>Coba masukkan kata kunci pencarian yang lain.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}