import { useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const FOODS = [
  { id: '1', name: 'Adobo' },
  { id: '2', name: 'Bicol Express' },
  { id: '3', name: 'Lechon' },
  { id: '4', name: 'Black Coffee' },
  { id: '5', name: 'Chicken Curry' },
];

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  // Theme colors change with the Switch
  const theme = darkMode
    ? {
        bg: '#111111',
        text: '#e6e6e6',
        muted: '#9a9a9a',
        border: '#3a3a3a',
        card: '#1c1c1c',
        placeholder: '#666666',
        pressable: '#4338ca',
        pressablePressed: '#6366f1',
      }
    : {
        bg: '#ffffff',
        text: '#1a1a1a',
        muted: '#555555',
        border: '#c8c8c8',
        card: '#f2f2f2',
        placeholder: '#9a9a9a',
        pressable: '#4f46e5',
        pressablePressed: '#818cf8',
      };

  const header = (
    <View>
      <Text style={[styles.title, { color: theme.text }]}>Input Lab</Text>

      {/* 1. TextInput + greeting */}
      <Text style={[styles.label, { color: theme.muted }]}>Your name</Text>
      <TextInput
        style={[styles.input, { borderColor: theme.border, color: theme.text }]}
        value={name}
        onChangeText={setName}
        placeholder="Type your name"
        placeholderTextColor={theme.placeholder}
      />
      <Text style={[styles.greeting, { color: theme.text }]}>
        Hello, {name}!
      </Text>

      {/* 2. TextInput props: placeholder + keyboardType */}
      <Text style={[styles.label, { color: theme.muted }]}>
        Age (numeric keyboard)
      </Text>
      <TextInput
        style={[styles.input, { borderColor: theme.border, color: theme.text }]}
        value={age}
        onChangeText={setAge}
        placeholder="e.g. 19"
        placeholderTextColor={theme.placeholder}
        keyboardType="numeric"
      />

      {/* 3. Counter using the built-in Button */}
      <Text style={[styles.label, { color: theme.muted, marginTop: 14 }]}>
        Counter
      </Text>
      <View style={styles.counterRow}>
        <View style={styles.counterButton}>
          <Button
            title="-"
            color="#4f46e5"
            onPress={() => setCount(count - 1)}
          />
        </View>
        <Text style={[styles.count, { color: theme.text }]}>{count}</Text>
        <View style={styles.counterButton}>
          <Button
            title="+"
            color="#4f46e5"
            onPress={() => setCount(count + 1)}
          />
        </View>
      </View>

      {/* 4. Pressable: color changes while pressed, tap resets counter */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressable,
          {
            backgroundColor: pressed
              ? theme.pressablePressed
              : theme.pressable,
          },
        ]}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* 5. Switch: Dark Mode */}
      <View style={styles.switchRow}>
        <Text style={[styles.switchLabel, { color: theme.text }]}>
          Dark Mode
        </Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: '#d1d5db', true: '#6366f1' }}
          thumbColor="#ffffff"
        />
      </View>

      {/* 6. Alert */}
      <View style={styles.alertButton}>
        <Button
          title="Show Alert"
          color="#4f46e5"
          onPress={() =>
            Alert.alert('Hello!', 'You pressed the alert button.', [
              { text: 'OK' },
            ])
          }
        />
      </View>

      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
        <StatusBar style={darkMode ? 'light' : 'dark'} />

        {/* 7. FlatList; everything else lives in ListHeaderComponent */}
        <FlatList
          data={FOODS}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={header}
          renderItem={({ item }) => (
            <View style={[styles.foodItem, { backgroundColor: theme.card }]}>
              <Text style={{ color: theme.text }}>
                {item.id}. {item.name}
              </Text>
            </View>
          )}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  label: { fontSize: 11, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 14,
    marginBottom: 14,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  counterButton: { width: 80 },
  count: { fontSize: 24, fontWeight: 'bold' },
  pressable: {
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  pressableText: { color: '#ffffff', fontWeight: 'bold', fontSize: 13 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  switchLabel: { fontSize: 14 },
  alertButton: { marginTop: 10 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 22,
    marginBottom: 10,
  },
  foodItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginBottom: 6,
  },
}
);