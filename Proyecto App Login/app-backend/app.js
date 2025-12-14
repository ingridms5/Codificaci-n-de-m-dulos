const db = require('./src/database/database');
const { API_PORT } = require('./src/database/config');
const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const morgan = require('morgan');
const cors = require('cors')
const apiRouter = require('./src/routes/index');

app.use(morgan('dev'));
app.use(cors());
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());


const { swaggerDocs: V1SwaggerDocs } = require('./src/routes/swagger')

app.get('/', (req, res) => {
    res.send('PROJECT<br><br>')
});

app.use('', apiRouter);
 



  async function dbConnection() {

    try {
        await db.authenticate();
        console.log('Database connected');

    } catch (error) {
        throw new Error(error);
    }
}  

async function main() {
    await dbConnection();// TODO uncomment this line when you have the database ready
    await app.listen(API_PORT);
    console.log('SERVER ON PORT', API_PORT);
    V1SwaggerDocs(app, API_PORT)
}


main();


module.exports = app;