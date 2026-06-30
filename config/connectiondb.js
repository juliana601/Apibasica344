const mongoose = require('mongoose');

var conexion = '';

const URI = process.env.MONGODB_URI;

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
