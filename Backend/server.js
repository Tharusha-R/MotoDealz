require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const connection = require('./config/db');
const routes = require('./routes');
const cookieparser = require('cookie-parser');


//database connection
connection();

//middlewares
app.use(express.json());
app.use(cookieparser());
app.use(cors({
    origin: 'http://localhost:5173', // must match your frontend URL
    credentials: true // allow cookies/auth headers
}));


//routes
app.use("/api",routes);




const port = process.env.PORT || 8080;
app.listen(port, ()=> console.log(`Listening on port ${port}....`));