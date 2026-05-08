import express from 'express';
import cors from 'cors';
import {connectDB} from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import orderRouter from './routes/orderRoute.js';


//app config
const app = express();
const port = process.env.PORT || 8000;

//middlewares
app.use(express.json());
app.use(cors());

//db connection
connectDB();

//api endpoints
app.use('/api/food', foodRouter);
app.use('/api/order', orderRouter);
app.use('/images', express.static('uploads'));


//routes
app.get('/', (req, res) => {
  res.send('API Working');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

//mongodb+srv://orderNow_db:@43O2002DBj@cluster0.mpzmgaj.mongodb.net/?appName=Cluster0