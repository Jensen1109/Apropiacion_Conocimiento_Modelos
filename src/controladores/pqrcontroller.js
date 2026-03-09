import modelo from '../modelo/pqrmodelo.js'

const obtenerTodas = (req, res) => {
res
    .status(200)
    .json({
    msn: 'PQRS consultadas correctamente',
    data: modelo.obtenerTodas()
    })
}

const obtenerPorId = (req, res) => {
res
    .status(200)
    .json({
    msn: 'PQRS consultada correctamente',
    data: [{ id: req.params.id, resultado: modelo.obtenerPorId(req.params.id) }]
    })
}

const crear = (req, res) => {
res
    .status(201)
    .json({
    msn: 'PQRS creada correctamente',
    data: [modelo.crear(req.body)]
    })
}

const actualizar = (req, res) => {
res
    .status(200)
    .json({
    msn: `PQRS con id ${req.params.id} modificada correctamente`,
    data: [modelo.actualizar(req.params.id, req.body)]
    })
}

const eliminar = (req, res) => {
res
    .status(200)
    .json({
    msn: `PQRS con id ${req.params.id} eliminada correctamente`,
    data: [modelo.eliminar(req.params.id)]
    })
}

export default { obtenerTodas, obtenerPorId, crear, actualizar, eliminar }