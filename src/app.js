const express = require('express');
const cors = require('cors');
require('dotenv').config();

const ManutencaoRoutes = require('./routes/Manutencao.routes');

const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/Manutencao', ManutencaoRoutes);

app.use(errorMiddleware);

module.exports = app;