const {Router} = require('express')

const userRoutes = Router()
 
//Usuarios
userRoutes.get('/',(req, res) => {
    res.send('Traer los usuarios')
})
userRoutes.get('/:id',(req, res) => {
    res.send('Traer el usuario ')
})
userRoutes.post('/',(req, res) => {
    res.send('Usuario creado')
})
userRoutes.put('/:id',(req, res) => {
    res.send('Usuario Modificado')
})
userRoutes.delete('/:id',(req, res) => {
    res.send('Usuario Eliminado')
})


module.exports = userRoutes