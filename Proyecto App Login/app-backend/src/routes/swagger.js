const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express')
const { API_PORT } = require('./../database/config');
const options = {
    definition: {
        openapi: "3.0.0",
        info: { title: 'app', version: "1.0.0" }
    },
    apis: [
        "src/routes/authRoutes.js",
        "src/routes/usersRoutes.js",
 

    ],

}

//Docs in JSON format 

const swaggerSpect = swaggerJSDoc(options)

//funtion to setup our docts 

const swaggerDocs = (app, port) => {
    app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpect))
    app.get('/api/docs.json', (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        res.send(swaggerSpect)
    })
    console.log(`Version 1 Docs are available at http://localhost:${API_PORT}/api/docs `)
}

module.exports = { swaggerDocs }