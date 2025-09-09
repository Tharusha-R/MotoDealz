import 'dotenv/config'; 
import express from 'express';
import cors from 'cors';
import connection from './config/db.js';
import routes from './routes.js';
import cookieparser from 'cookie-parser';
import path from "path";

const app = express();

//database connection
connection();

//middlewares
app.use(express.json());
app.use(cookieparser());
app.use(cors({
    origin: 'http://localhost:5173', // must match your frontend URL
    credentials: true // allow cookies/auth headers
}));

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));


//routes
app.use("/api",routes);




const port = process.env.PORT || 8080;
app.listen(port, ()=> console.log(`Listening on port ${port}....`));