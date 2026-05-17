import AsyncStorage from '@react-native-async-storage/async-storage';

const memoryStore = new Map<string, string>();

async function tryGetItem(key: string) {
  try {
    return await AsyncStorage.getItem(key);
  } catch {
    return memoryStore.get(key) ?? null;
  }
}

async function trySetItem(key: string, value: string) {
  try {
    await AsyncStorage.setItem(key, value);
  } catch {
    memoryStore.set(key, value);
  }
}

async function tryRemoveItem(key: string) {
  try {
    await AsyncStorage.removeItem(key);
  } catch {
    memoryStore.delete(key);
  }
}

const storage = {
  getItem: tryGetItem,
  setItem: trySetItem,
  removeItem: tryRemoveItem,
};

export default storage;
