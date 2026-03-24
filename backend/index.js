const express = require('express'); 
const cors = require('cors');
const Producto = require('./modelos/productos'); 
const sequelize = require('./db/conexion'); 

const app = express();
app.use(cors());
app.use(express.json());

sequelize.sync()
  .then(() => console.log('Base de datos sincronizada'))
  .catch(err => console.error('Error sincronizando la base de datos', err));


app.get('/api/productos', async (req, res) => {
  try {
    const productos = await Producto.findAll();
    res.json(productos);
  } catch (error) {
    console.error('Error al obtener los productos:', error);
    res.status(500).json({ message: 'Error al obtener los productos' });
  }
});

app.post('/api/productos', async (req, res) => {
  try {
    const { nombre, precio, descripcion, estado, categoria, foto } = req.body;

    if (!nombre || precio === undefined) {
      return res.status(400).json({ message: 'Nombre y precio son obligatorios' });
    }

    const producto = await Producto.create({
      nombre,
      precio,
      descripcion: descripcion || '',
      estado: estado || '',
      categoria: categoria || '',
      foto: foto || '',
    });

    res.json({ message: 'Producto creado', producto });
  } catch (error) {
    console.error('Error al crear el producto:', error);
    res.status(500).json({ message: 'Error al crear el producto' });
  }
});

app.delete('/api/productos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const eliminado = await Producto.destroy({ where: { id } });

    if (!eliminado) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    res.json({ message: 'Producto eliminado' });
  } catch (error) {
    console.error('Error al eliminar el producto:', error);
    res.status(500).json({ message: 'Error al eliminar el producto' });
  }
});


app.listen(5000, () => {   
    console.log('Servidor corriendo en http://localhost:5000');
});