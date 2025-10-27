const {Router} = require('express')

const productsRoutes = Router()

//Productos

productsRoutes.get('/',(req, res) => {
    res.send('Traer los productos')
})

module.exports = productsRoutes