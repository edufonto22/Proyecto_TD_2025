const {Router} = require('express')
const mainRoutes = Router()

 const userRoutes = require('./userRoutes')
const productsRoutes = require('./productsRoutes')

//Usuarios
mainRoutes.use('/api/users',userRoutes)

//Productos
mainRoutes.use('/api/products',productsRoutes)


module.exports= mainRoutes