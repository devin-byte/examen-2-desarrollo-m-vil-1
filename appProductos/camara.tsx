import { View, Text ,Button, Image,Alert} from 'react-native'
import React, { useState } from 'react'
import * as ImagePicker from 'expo-image-picker';

export default function Camara() {

  const [selectedImage, setSelectedImage] = useState<string | null>(null);


  async function tomarFotografia() {
    Alert.alert('Tomar Fotografia');
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      console.log(result.assets[0]);
      setSelectedImage(result.assets[0].uri);
    }
  }


  async function seleccionarImagen() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {

      console.log(result.assets[0]);
      setSelectedImage(result.assets[0].uri);
    }


  }
  return (
    <View>
      <Text>Seleccionar </Text>
      <Button title="Tomar Fotografia" onPress={tomarFotografia} />
      <Button title="Seleccionar Imagen" onPress={seleccionarImagen} />
      {selectedImage && <Image source={{ uri: selectedImage }} style={{ width: 100, height: 100 }} />}
    </View>
  )
}