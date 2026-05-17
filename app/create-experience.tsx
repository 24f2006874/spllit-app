import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function CreateExperienceScreen() {
  const router = useRouter();
  const [title, setTitle] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [category, setCategory] = React.useState('');
  const [seats, setSeats] = React.useState('');
  const [details, setDetails] = React.useState('');

  return (
    <LinearGradient
      colors={['#0f102f', '#14153a', '#0f102f']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} style={styles.headerButton}>
              <MaterialCommunityIcons name="arrow-left" size={22} color="#C4FF0E" />
            </Pressable>
            <Text style={styles.headerTitle}>Create Experience</Text>
            <View style={styles.headerSpacer} />
          </View>

          <View style={styles.hero}>
            <Text style={styles.eyebrow}>EXPERIENCE HOST</Text>
            <Text style={styles.title}>Launch something people want to join</Text>
            <Text style={styles.subtitle}>
              Add the vibe, location, price, and details. Keep it sharp and easy to discover.
            </Text>
          </View>

          <LinearGradient
            colors={['rgba(27,28,59,0.72)', 'rgba(27,28,59,0.42)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.formCard}
          >
            <Field icon="star-box-outline" label="Title" placeholder="What is the experience?" value={title} onChangeText={setTitle} />
            <Field icon="map-marker-outline" label="Location" placeholder="Where will it happen?" value={location} onChangeText={setLocation} />
            <View style={styles.row}>
              <View style={styles.rowItem}>
                <Field icon="cash-multiple" label="Price" placeholder="$45/person" value={price} onChangeText={setPrice} />
              </View>
              <View style={styles.rowItem}>
                <Field icon="shape-outline" label="Category" placeholder="Adventure" value={category} onChangeText={setCategory} />
              </View>
            </View>
            <Field icon="account-group-outline" label="Spots" placeholder="How many people?" value={seats} onChangeText={setSeats} />
            <Text style={styles.label}>Details</Text>
            <View style={styles.textAreaWrap}>
              <TextInput
                value={details}
                onChangeText={setDetails}
                placeholder="Describe the plan, what people should expect, and any must-knows..."
                placeholderTextColor="rgba(195,202,173,0.45)"
                multiline
                textAlignVertical="top"
                style={styles.textArea}
              />
            </View>
          </LinearGradient>

          <Pressable onPress={() => router.back()} style={styles.ctaWrap}>
            <LinearGradient colors={['#BCF600', '#A5D700']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.cta}>
              <MaterialCommunityIcons name="plus-circle" size={18} color="#151F00" />
              <Text style={styles.ctaText}>Add Experience</Text>
            </LinearGradient>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

type FieldProps = {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
};

function Field({ icon, label, placeholder, value, onChangeText }: FieldProps) {
  return (
    <View style={styles.fieldBlock}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrap}>
        <MaterialCommunityIcons name={icon} size={18} color="#BCF600" />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="rgba(195,202,173,0.45)"
          style={styles.input}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 32 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(27, 28, 59, 0.68)',
    borderWidth: 1,
    borderColor: 'rgba(67,73,51,0.22)',
  },
  headerTitle: { color: '#E1E0FF', fontSize: 18, fontWeight: '700' },
  headerSpacer: { width: 42, height: 42 },
  hero: { marginBottom: 24 },
  eyebrow: {
    color: '#BCF600',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 10,
  },
  title: {
    color: '#E1E0FF',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.8,
    marginBottom: 10,
  },
  subtitle: { color: '#C3CAAD', fontSize: 15, lineHeight: 22 },
  formCard: {
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(67,73,51,0.2)',
    marginBottom: 22,
  },
  fieldBlock: { marginBottom: 16 },
  label: {
    color: '#C3CAAD',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 18,
    backgroundColor: 'rgba(9,10,41,0.68)',
    borderWidth: 1,
    borderColor: 'rgba(67,73,51,0.35)',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  input: { flex: 1, color: '#E1E0FF', fontSize: 15 },
  row: { flexDirection: 'row', gap: 12 },
  rowItem: { flex: 1 },
  textAreaWrap: {
    borderRadius: 18,
    backgroundColor: 'rgba(9,10,41,0.68)',
    borderWidth: 1,
    borderColor: 'rgba(67,73,51,0.35)',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  textArea: { minHeight: 110, color: '#E1E0FF', fontSize: 15 },
  ctaWrap: { borderRadius: 999, overflow: 'hidden' },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 17,
  },
  ctaText: {
    color: '#151F00',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
});
