require('dotenv').config();
const express = require('express');
require('./config/connectiondb');


const clienteController = require('./controllers/cliente.controller');
const servicioController = require('./controllers/servicio.controller');
const productoController = require('./controllers/producto.controller');

const app = express();


app.set('view engine', 'ejs');
app.set('views', './views');


app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const enrutamiento = require('./router/enrutamiento_router');
app.use('/api/v1', enrutamiento); 
app.get('/', (req, res) => {
    res.render('../views/pages/index');
});

app.get('/servicios', servicioController.consultar);
app.get('/servicios/:id', servicioController.consultarId); 
app.post('/servicios', servicioController.registrar);       
app.put('/servicios/:id', servicioController.actualizar);
app.delete('/servicios/:id', servicioController.eliminar);

app.get('/productos', productoController.consultar);
app.get('/productos/:id', productoController.consultarId); 
app.post('/productos', productoController.registrar);       
app.put('/productos/:id', productoController.actualizar);
app.delete('/productos/:id', productoController.eliminar);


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

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Servidor API escuchando en http://localhost:${PORT}`);
});