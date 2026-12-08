import AsyncStorage from '@react-native-async-storage/async-storage';
import { Directory, File, Paths } from 'expo-file-system';
import { dateKey, newGarden } from './model.mjs';
import { id } from './format';

const KEY = 'growing-garden/v1';
const photos = () => new Directory(Paths.document, 'garden-photos');
export const photoFile = (name) => new File(photos(), name);

export async function loadGarden() {
  const stored = await AsyncStorage.getItem(KEY);
  if (stored) return JSON.parse(stored);
  const data = newGarden(dateKey());
  await saveGarden(data);
  return data;
}

export function saveGarden(data) {
  return AsyncStorage.setItem(KEY, JSON.stringify(data));
}

export async function savePhoto(asset, trackFile) {
  const ext = asset.fileName?.match(/\.([a-zA-Z0-9]{2,5})$/)?.[1] ??
    ({ 'image/png': 'png', 'image/heic': 'heic', 'image/webp': 'webp' }[asset.mimeType] ?? 'jpg');
  const photo = id() + '.' + ext;
  photos().create({ idempotent: true, intermediates: true });
  const destination = photoFile(photo);
  trackFile(destination);
  await new File(asset.uri).copy(destination);
  return photo;
}
