import express from 'express';
import helloRouter from './routes/root';
import userRouter from './routes/userRoutes'
import { setupSwagger } from './configs/swagger';

const app = express();

app.use(express.json());
setupSwagger(app);
// app.use('/api', helloRouter);
app.use('/api/user',userRouter);

export default app;
