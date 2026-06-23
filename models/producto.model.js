const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre: { type: String, required: [true, 'el nombre es obligatorio'] },
  precio: { type: Number, required: [true, 'el precio es obligatorio'] },
  stock: { type: Number, default: 0 }
});

module.exports = mongoose.model('Producto', productoSchema);
