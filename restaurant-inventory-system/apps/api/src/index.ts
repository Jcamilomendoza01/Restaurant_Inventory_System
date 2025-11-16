import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { errorHandler } from './middleware/errorHandler';
import { rateLimiter } from './middleware/rateLimiter';
import routes from './routes';

const app = express();

//Middlewares de seguridad
app.use(helmet());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));
app.use(morgan('combined'));
app.use(express.json());

//Rate limiting
app.use('/api', rateLimiter);

//Routes
app.use('/api/v1', routes);

//Error handling
app.use(errorHandler);

const PORT = process.env.PORT || 3001;

app.Listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});