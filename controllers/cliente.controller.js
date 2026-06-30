const Cliente = require('../models/cliente.model');

exports.home = async (req, res) => {
  res.render('pages/index');
}

exports.formulario = async (req, res) => {
  res.render('pages/registrarcliente');
}

exports.consultar = async (req, res) => {
  try {
    const clientes = await Cliente.find();

    res.render('pages/index 2', { clientes: clientes })
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.consultarId = async (req, res) => {
  try {
    const clientes = await Cliente.findOne({ email: req.params.id });
    console.log(clientes);
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.registrar = async (req, res) => {
  try {
    const nuevoCliente = {
      nombre: req.body.nombre,
      email: req.body.email,
      telefono: req.body.telefono
    }

    const cliente = await Cliente.create(nuevoCliente);
    console.log("Cliente guardado con éxito:", cliente);
    
    res.redirect('/listadoclientes');

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.actualizar = async (req, res) => {
  try {
    const clienteActualizado = req.body



    const clientes = await Cliente.updateOne(
      { "email": req.params.id }, { $set: clienteActualizado }
    );

    if (clientes.matchedCount === 0) {
      return res.status(404).json({ mensaje: 'Cliente no encontrado' });
    }

    return res.json({ mensaje: 'Cliente actualizado correctamente', resultado: clientes });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.eliminar = async (req, res) => {
  try {
    const clientes = await Cliente.deleteOne(
      { "email": req.params.id }
    );

    if (clientes.matchedCount === 0) {
      return res.status(404).json({ mensaje: 'Cliente no encontrado' });
    }

    res.json({ mensaje: 'Cliente eliminado correctamente' });
    console.log(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.verCliente = async (req, res) => {
  try {
    const cliente = await Cliente.findOne({
      email: req.params.id
    });

    res.render("pages/verclientes", {
      cliente
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}


exports.editarCliente = async (req, res) => {
  try {
    const cliente = await Cliente.findOne({
      email: req.params.id
    });
      console.log(cliente); 
    res.render("pages/editarclientes", {
      cliente
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}