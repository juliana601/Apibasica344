const Servicio = require('../models/servicio.model');

exports.consultar = async (req,res)=>{
  try {
    const servicios = await Servicio.find();
    res.json(servicios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.consultarId = async (req,res)=>{
  try {
    const servicios = await Servicio.findOne({nombre:req.params.id});
    console.log(servicios);
    res.json(servicios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.registrar = async(req,res)=>{
  try {
    const nuevoServicio = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        duracionMinutos: req.body.duracionMinutos,
        precio: req.body.precio,
        categoria: req.body.categoria
    }

    const servicio = await Servicio.create(nuevoServicio);
    const servicios = servicio;
    console.log(servicios);
    res.json(servicios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.actualizar = async(req,res)=>{
    try {
        const servicioActualizado = req.body

        
        
        const servicios = await Servicio.updateOne(
                {"nombre": req.params.id},{$set: servicioActualizado}
            );

            if (servicios.matchedCount === 0) {
                return res.status(404).json({ mensaje: 'Servicio no encontrado' });
            }

            return res.json({ mensaje: 'Servicio actualizado correctamente', resultado: servicios });
        
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.eliminar = async(req,res)=>{
    try {
        const servicios = await Servicio.deleteOne(
                {"nombre": req.params.id}
            );

            if (servicios.matchedCount === 0) {
                return res.status(404).json({mensaje: 'Servicio no encontrado'});
            }

            return res.json({mensaje: 'Servicio eliminado correctamente', resultado: servicios});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}