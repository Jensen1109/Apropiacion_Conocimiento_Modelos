import express from 'express'
import controlador from '../controladores/pqrcontroller.js'

const pqrRouter = express.Router()

pqrRouter.get('/', controlador.obtenerTodas)

pqrRouter.get('/:id', controlador.obtenerPorId)

pqrRouter.post('/', controlador.crear)

pqrRouter.put('/:id', controlador.actualizar)

pqrRouter.delete('/:id', controlador.eliminar)

export default pqrRouter