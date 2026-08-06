require('dotenv').config();
const express = require('express');
const conectarDB = require('./config/db');
const productoRoutes = require('./routes/productoRoutes');

conectarDB();

const app = express();

app.use(express.json());

app.use('/api/productos', productoRoutes);

app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Productos funcionando correctamente' });
});

app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});