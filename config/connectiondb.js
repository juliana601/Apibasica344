require('dotenv').config();
const mongoose = require('mongoose');
const URI = process.env.MONGOURI || 'mongodb+srv://juliana1:bE5mmJM8yy6Ln90R@cluster0.c882shh.mongodb.net/';

const conexion = mongoose.connect(URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

conexion
  .then(() => console.log('MongoDB conectado'))
  .catch((err) => console.error('Error en conexión MongoDB:', err.message));

module.exports = conexion;
