const app = require('./src/server')
require('dotenv').config({quiet: true})

 
const port = process.env.PORT ||3001


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

