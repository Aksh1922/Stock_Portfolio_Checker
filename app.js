import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
 Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  TextInput,
  StatusBar,
} from 'react-native';

export default function App() {
  const [stocks, setStocks] = useState([
    {
      id: '1',
      company: 'Tata Consultancy Services',
      quantity: 10,
      buyPrice: 3200,
      currentPrice: 3780,
    },
    {
      id: '2',
      company: 'Infosys Ltd.',
      quantity: 15,
      buyPrice: 1450,
      currentPrice: 1620,
    },
  ]);

  const [company, setCompany] = useState('');
  const [quantity, setQuantity] = useState('');
  const [buyPrice, setBuyPrice] = useState('');
  const [currentPrice, setCurrentPrice] = useState('');

  const analytics = useMemo(() => {
    let invested = 0;
    let current = 0;

    stocks.forEach((stock) => {
      invested += stock.buyPrice * stock.quantity;
      current += stock.currentPrice * stock.quantity;
    });

    const pnl = current - invested;

    return {
      invested,
      current,
      pnl,
      percentage:
        invested > 0
          ? ((pnl / invested) * 100).toFixed(2)
          : 0,
    };
  }, [stocks]);

  const addStock = () => {
    if (
      !company ||
      !quantity ||
      !buyPrice ||
      !currentPrice
    ) {
      alert('Fill all fields');
      return;
    }

    const newStock = {
      id: Date.now().toString(),
      company,
      quantity: Number(quantity),
      buyPrice: Number(buyPrice),
      currentPrice: Number(currentPrice),
    };

    setStocks((prev) => [...prev, newStock]);

    setCompany('');
    setQuantity('');
    setBuyPrice('');
    setCurrentPrice('');
  };

  const deleteStock = (id) => {
    setStocks((prev) =>
      prev.filter((stock) => stock.id !== id)
    );
  };

  const renderStock = ({ item }) => {
    const invested =
      item.buyPrice * item.quantity;

    const current =
      item.currentPrice * item.quantity;

    const pnl = current - invested;

    const positive = pnl >= 0;

    return (
      <View style={styles.stockCard}>
        <View style={styles.stockHeader}>
          <View>
            <Text style={styles.stockName}>
              {item.company}
            </Text>

            <Text style={styles.stockSub}>
              Qty {item.quantity}
            </Text>
          </View>

          <View
            style={[
              styles.statusChip,
              {
                backgroundColor: positive
                  ? '#dcfce7'
                  : '#fee2e2',
              },
            ]}
          >
            <Text
              style={{
                color: positive
                  ? '#16a34a'
                  : '#dc2626',
                fontWeight: '800',
              }}
            >
              {positive ? '+' : ''}₹
              {pnl.toFixed(0)}
            </Text>
          </View>
        </View>

        <View style={styles.stockInfoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>
              Buy
            </Text>

            <Text style={styles.infoValue}>
              ₹{item.buyPrice}
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>
              Current
            </Text>

            <Text style={styles.infoValue}>
              ₹{item.currentPrice}
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>
              Value
            </Text>

            <Text style={styles.infoValue}>
              ₹{current.toFixed(0)}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => deleteStock(item.id)}
        >
          <Text style={styles.deleteText}>
            Remove Holding
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>
              Welcome Back
            </Text>

            <Text style={styles.title}>
              WealthFlow
            </Text>
          </View>

          <View style={styles.profileCircle}>
            <Text style={styles.profileText}>
              A
            </Text>
          </View>
        </View>

        {/* Portfolio Card */}
        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>
            Total Portfolio Value
          </Text>

          <Text style={styles.heroValue}>
            ₹{analytics.current.toFixed(0)}
          </Text>

          <View style={styles.pnlRow}>
            <Text style={styles.gainText}>
              +₹{analytics.pnl.toFixed(0)}
            </Text>

            <Text style={styles.percentText}>
              {analytics.percentage}%
            </Text>
          </View>
        </View>

        {/* Insight */}
        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>
            Smart Insight
          </Text>

          <Text style={styles.insightText}>
            Your portfolio is showing strong
            performance in the technology sector.
            Diversifying into banking or energy may
            reduce volatility.
          </Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>
              Holdings
            </Text>

            <Text style={styles.statValue}>
              {stocks.length}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>
              Invested
            </Text>

            <Text style={styles.statValue}>
              ₹{analytics.invested.toFixed(0)}
            </Text>
          </View>
        </View>

        {/* Add Form */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>
            Add New Stock
          </Text>

          <TextInput
            placeholder="Company Name"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            value={company}
            onChangeText={setCompany}
          />

          <TextInput
            placeholder="Quantity"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            keyboardType="numeric"
            value={quantity}
            onChangeText={setQuantity}
          />

          <TextInput
            placeholder="Buy Price"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            keyboardType="numeric"
            value={buyPrice}
            onChangeText={setBuyPrice}
          />

          <TextInput
            placeholder="Current Price"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            keyboardType="numeric"
            value={currentPrice}
            onChangeText={setCurrentPrice}
          />

          <TouchableOpacity
            style={styles.addButton}
            onPress={addStock}
          >
            <Text style={styles.addButtonText}>
              Add to Portfolio
            </Text>
          </TouchableOpacity>
        </View>

        {/* Holdings */}
        <Text style={styles.sectionTitle}>
          Portfolio Holdings
        </Text>

        <FlatList
          data={stocks}
          keyExtractor={(item) => item.id}
          renderItem={renderStock}
          scrollEnabled={false}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },

  header: {
    paddingTop: 50,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  welcome: {
    color: '#64748b',
    fontSize: 15,
  },

  title: {
    color: '#0f172a',
    fontSize: 34,
    fontWeight: '800',
    marginTop: 4,
  },

  profileCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 18,
  },

  heroCard: {
    backgroundColor: '#2563eb',
    margin: 24,
    borderRadius: 32,
    padding: 30,
  },

  heroLabel: {
    color: '#dbeafe',
    fontSize: 16,
  },

  heroValue: {
    color: '#fff',
    fontSize: 44,
    fontWeight: '800',
    marginTop: 10,
  },

  pnlRow: {
    flexDirection: 'row',
    marginTop: 14,
  },

  gainText: {
    color: '#dcfce7',
    fontWeight: '800',
    marginRight: 16,
  },

  percentText: {
    color: '#dcfce7',
    fontWeight: '800',
  },

  insightCard: {
    backgroundColor: '#fff',
    marginHorizontal: 24,
    borderRadius: 28,
    padding: 24,
    elevation: 2,
  },

  insightTitle: {
    color: '#0f172a',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 10,
  },

  insightText: {
    color: '#475569',
    lineHeight: 24,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginTop: 24,
  },

  statCard: {
    backgroundColor: '#fff',
    width: '48%',
    borderRadius: 26,
    padding: 22,
    elevation: 2,
  },

  statLabel: {
    color: '#64748b',
  },

  statValue: {
    color: '#0f172a',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 8,
  },

  formCard: {
    backgroundColor: '#fff',
    margin: 24,
    borderRadius: 30,
    padding: 24,
    elevation: 2,
  },

  formTitle: {
    color: '#0f172a',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 20,
  },

  input: {
    backgroundColor: '#f1f5f9',
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
    color: '#0f172a',
  },

  addButton: {
    backgroundColor: '#2563eb',
    padding: 18,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 8,
  },

  addButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
  },

  sectionTitle: {
    color: '#0f172a',
    fontSize: 24,
    fontWeight: '800',
    marginHorizontal: 24,
    marginBottom: 16,
  },

  stockCard: {
    backgroundColor: '#fff',
    marginHorizontal: 24,
    borderRadius: 28,
    padding: 24,
    marginBottom: 18,
    elevation: 2,
  },

  stockHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  stockName: {
    color: '#0f172a',
    fontSize: 22,
    fontWeight: '800',
  },

  stockSub: {
    color: '#64748b',
    marginTop: 6,
  },

  statusChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    alignSelf: 'flex-start',
  },

  stockInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  infoBox: {
    backgroundColor: '#f8fafc',
    width: '31%',
    borderRadius: 18,
    padding: 14,
  },

  infoLabel: {
    color: '#64748b',
    marginBottom: 6,
  },

  infoValue: {
    color: '#0f172a',
    fontWeight: '800',
  },

  deleteBtn: {
    backgroundColor: '#fee2e2',
    padding: 14,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 22,
  },

  deleteText: {
    color: '#dc2626',
    fontWeight: '800',
  },
});
