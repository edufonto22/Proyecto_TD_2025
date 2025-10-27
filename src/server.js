const express = require('express')
const mainRoutes = require('./Routes/mainRoutes')

const app = express()

app.use(mainRoutes)

module.exports = app