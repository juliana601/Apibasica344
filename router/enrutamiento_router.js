const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/cliente.controller');

// 🟢 Corregido: Ahora apuntan exactamente a las funciones de tu controlador
router.get('/clientes', clienteController.consultar);
router.get('/clientes/:id', clienteController.consultarId); // Cambiado a consultarId
router.post('/clientes', clienteController.registrar);       // Cambiado a registrar
router.put('/clientes/:id', clienteController.actualizar);
router.delete('/clientes/:id', clienteController.eliminar);

module.exports = router;