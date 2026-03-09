// MODELO - Solo gestiona datos, sin respuestas HTTP

let pqrs = []
let contadorId = 1

const obtenerTodas = () => pqrs

const obtenerPorId = (id) => pqrs.find(p => p.id === parseInt(id))

const crear = (datos) => {
const nueva = { id: contadorId++, ...datos }
pqrs.push(nueva)
return nueva
}

const actualizar = (id, datos) => {
const indice = pqrs.findIndex(p => p.id === parseInt(id))
if (indice === -1) return null
pqrs[indice] = { ...pqrs[indice], ...datos }
return pqrs[indice]
}

const eliminar = (id) => {
const indice = pqrs.findIndex(p => p.id === parseInt(id))
if (indice === -1) return null
return pqrs.splice(indice, 1)[0]
}

export default { obtenerTodas, obtenerPorId, crear, actualizar, eliminar }