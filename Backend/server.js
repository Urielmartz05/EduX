import express from "express";
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import sequelize from './libs/sequelize.js';
import { routerApi } from "./src/routes/index.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/pdfs', express.static(path.join(process.cwd(), 'pdfs')));


const PORT = process.env.PORT || 3000;

routerApi(app);

app.get('/api/version', (req, res) => {
    res.status(200).json({ message: 'API Version: 1.0.0' });
});

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Database connection established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

startServer();
