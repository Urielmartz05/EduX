import express from "express";
import dotenv from 'dotenv';
import sequelize from './libs/sequelize.js';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/api/version', (req, res) => {
    res.status(200).json({ message: 'API Version: 1.0.0' });
});

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Database connection established successfully.');

        // Si deseas que sincronice las tablas automáticamente en desarrollo:
        // await sequelize.sync({ alter: true });

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

startServer();
