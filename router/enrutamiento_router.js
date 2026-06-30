const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/cliente.controller');


router.get('/clientes', clienteController.consultar);
router.get('/clientes/:id', clienteController.consultarId); 
router.post('/clientes', clienteController.registrar);       
router.put('/clientes/:id', clienteController.actualizar);
router.delete('/clientes/:id', clienteController.eliminar);

module.exports = router;