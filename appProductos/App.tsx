import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { StyleSheet,TextInput,Text,View,Button,FlatList,TouchableOpacity,Image,Alert,KeyboardAvoidingView, Platform, } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

interface Item {
  id: string;
  nombre: string;
  descripcion: string;
  estado: string;
  categoria: string;
  precio: string;
  foto?: string;
}

export default function App() {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [estado, setEstado] = useState('');
  const [categoria, setCategoria] = useState('');
  const [precio, setPrecio] = useState('');
  const [imagenUri, setImagenUri] = useState<string | null>(null);
  const [fotoBase64, setFotoBase64] = useState<string | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [editId, setEditId] = useState<string | null>(null);

  const backendURL = 'http://192.168.0.10:5000/api/productos';

  useEffect(() => {
    fetch(backendURL)
      .then(res => res.json())
      .then(data => {
        const productos = data.map((p: any) => ({ ...p, id: p.id.toString() }));
        setItems(productos);
      })
      .catch(err => console.error('Error cargando productos:', err));
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
      base64: true,
    });
    if (!result.canceled) {
      setImagenUri(result.assets[0].uri);
      setFotoBase64(result.assets[0].base64 || '');
    }
  };

  const handleGuardar = async () => {
    if (!nombre || !descripcion) {
      Alert.alert('Error', 'Nombre y descripción son obligatorios');
      return;
    }

    const producto = { nombre, descripcion, estado, categoria, precio, foto: fotoBase64 || '' };

    try {
      const response = await fetch(editId ? `${backendURL}/${editId}` : backendURL, {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto),
      });

      const data = await response.json();

      const productoFinal = { ...data.producto, id: data.producto.id.toString() };

      if (editId) {
        setItems(prev => prev.map(it => (it.id === editId ? productoFinal : it)));
      } else {
        setItems(prev => [...prev, productoFinal]);
      }
      setNombre('');
      setDescripcion('');
      setEstado('');
      setCategoria('');
      setPrecio('');
      setImagenUri(null);
      setFotoBase64(null);
      setEditId(null);

      Alert.alert('Éxito', 'Producto guardado correctamente');
    } catch (error) {
      console.error('Error guardando producto:', error);
      Alert.alert('Error', 'No se pudo guardar el producto en el backend');
    }
  };

  const handleEditar = (item: Item) => {
    setNombre(item.nombre);
    setDescripcion(item.descripcion);
    setEstado(item.estado);
    setCategoria(item.categoria);
    setPrecio(item.precio);
    setImagenUri(item.foto ? `data:image/jpeg;base64,${item.foto}` : null);
    setFotoBase64(item.foto || null);
    setEditId(item.id);
  };

  const handleEliminar = async (id: string) => {
    try {
      await fetch(`${backendURL}/${id}`, { method: 'DELETE' });
      setItems(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error eliminando producto:', error);
      Alert.alert('Error', 'No se pudo eliminar el producto del backend');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.form}>
        <TextInput placeholder="Nombre" value={nombre} onChangeText={setNombre} style={styles.input} />
        <TextInput
          placeholder="Descripción"
          value={descripcion}
          onChangeText={setDescripcion}
          style={styles.input}
          multiline
        />
        <TextInput placeholder="Estado" value={estado} onChangeText={setEstado} style={styles.input} />
        <TextInput placeholder="Categoría" value={categoria} onChangeText={setCategoria} style={styles.input} />
        <TextInput
          placeholder="Precio"
          value={precio}
          onChangeText={setPrecio}
          style={styles.input}
          keyboardType="numeric"
        />

        <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
          <Text>{imagenUri ? 'Cambiar imagen' : 'Seleccionar imagen'}</Text>
        </TouchableOpacity>

        {imagenUri && <Image source={{ uri: imagenUri }} style={styles.imagePreview} />}

        <Button title={editId ? 'Actualizar' : 'Guardar'} onPress={handleGuardar} />
      </View>

      <FlatList
        data={items}
        keyExtractor={item => item.id}
        style={{ width: '100%' }}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemText}>{item.nombre}</Text>
            <Text style={styles.itemText}>${item.precio}</Text>
            <Text style={styles.itemText}>{item.descripcion}</Text>
            {item.foto && <Image source={{ uri: `data:image/jpeg;base64,${item.foto}` }} style={styles.imagePreview} />}
            <View style={styles.actions}>
              <Button title="Ver" onPress={() => alert(`Detalle de ${item.nombre}`)} />
              <Button title="Eliminar" color="red" onPress={() => handleEliminar(item.id)} />
            </View>
          </View>
        )}
      />

      <StatusBar style="auto" />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  form: { marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10, borderRadius: 5 },
  imagePicker: { alignItems: 'center', padding: 10, backgroundColor: '#eee', marginBottom: 10, borderRadius: 5 },
  imagePreview: { width: 100, height: 100, marginBottom: 10 },
  list: { flex: 1 },
  itemRow: { padding: 10, borderBottomWidth: 1, borderColor: '#ddd' },
  itemText: { marginBottom: 5 },
  actions: { flexDirection: 'row', justifyContent: 'space-between' },
});