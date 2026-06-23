require('dotenv').config();
const express = require('express');
require('./config/connectiondb');

// 1. Importación de Controladores
const clienteController = require('./controllers/cliente.controller');
const servicioController = require('./controllers/servicio.controller');
const productoController = require('./controllers/producto.controller');

const app = express();

// 2. Configuraciones del Servidor y Vistas (Template Engine)
app.set('view engine', 'ejs');
app.set('views', './views');

// 3. Middlewares de Procesamiento de Datos (¡SIEMPRE ANTES DE LAS RUTAS!)
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// 4. Rutas de la API (JSON)
const enrutamiento = require('./router/enrutamiento_router');
app.use('/api/v1', enrutamiento); // Rutas de clientes: http://localhost:8000/api/v1/clientes

// Rutas de Servicios (🟢 Corregido: nombres alineados al controlador)
app.get('/servicios', servicioController.consultar);
app.get('/servicios/:id', servicioController.consultarId); 
app.post('/servicios', servicioController.registrar);       
app.put('/servicios/:id', servicioController.actualizar);
app.delete('/servicios/:id', servicioController.eliminar);

// Rutas de Productos (🟢 Corregido: nombres alineados al controlador)
app.get('/productos', productoController.consultar);
app.get('/productos/:id', productoController.consultarId); 
app.post('/productos', productoController.registrar);       
app.put('/productos/:id', productoController.actualizar);
app.delete('/productos/:id', productoController.eliminar);
// 5. Rutas de las Vistas (EJS / HTML)
app.get('/formulario', (req, res) => {
  res.render('pages/registrarclientes');
});

const Cliente = require('./models/cliente.model');

app.get('/listadoclientes', async (req, res) => {
  try {
    const listado = await Cliente.find(); 
    
    res.render('pages/index 2', { clientes: listado }); 
    
  } catch (error) {
    res.status(500).send("Error al cargar la página de clientes");
  }
});

// 6. Encendido del Servidor
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Servidor API escuchando en http://localhost:${PORT}`);
});