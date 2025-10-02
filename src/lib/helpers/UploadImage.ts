import * as FileSystem from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';

export async function pickAndSaveImage() {
  let result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 1,
  });

  if (!result.canceled) {
    const imageUri = result.assets[0].uri;

    const folderUri = FileSystem.documentDirectory + 'profile/';

    // Crear carpeta si no existe
    const folderInfo = await FileSystem.getInfoAsync(folderUri);
    if (!folderInfo.exists) {
      await FileSystem.makeDirectoryAsync(folderUri, { intermediates: true });
    }

    // Obtener nombre del archivo
    const fileName = imageUri.split('/').pop() ?? `image_${Date.now()}.jpg`;
    const newPath = folderUri + fileName;

    return { newPath, imageUri };
  }

  return null;
}