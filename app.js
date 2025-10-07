import express from 'express'
import cors from 'cors'
import morgan from 'morgan';

const app = express();

app.use(cors({
    origin : process.env.CORS_ORIGIN,
    credentials : true
}))

app.use(morgan('dev'))
app.use(express.json());    


import teamRouter from './src/routes/team.routes.js';
import matchRouter from './src/routes/match.routes.js';

// Routes declaration
app.use("/api/v1/teams", teamRouter);   // all team routes under /api/v1/teams
app.use("/api/v1/matches", matchRouter); // all match routes under /api/v1/matches

export { app }