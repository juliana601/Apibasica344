<<<<<<< HEAD
const mongoose = require('mongoose');

var conexion = '';

const URI = process.env.MONGOURI;

if (!URI) {
  console.error('Falta MONGOURI en el archivo .env');
} else {
  try {
    conexion = mongoose.connect(URI);
    console.log('Conectado a la base de datos');
  } catch (err) {
    console.log(err);
  }
}

module.exports = conexion;
=======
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
>>>>>>> f6d324563c308dad03a42242818972ce371655d9
