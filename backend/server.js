import express from 'express';
import cors from 'cors';
import {connectDB} from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import orderRouter from './routes/orderRoute.js';
import userRouter from './routes/userRoute.js';
import 'dotenv/config.js';


//app config
const app = express();
const port = process.env.PORT || 8000;

//middlewares
app.use(cors());
app.use(express.urlencoded({ extended: true }));

//db connection
connectDB();

//api endpoints
app.use('/api/food', foodRouter);
app.use('/api/order', orderRouter);
app.use('/images', express.static('uploads'));
app.use('/api/user', express.text({ type: ['application/json', 'text/plain', 'application/*+json'] }));
app.use('/api/user', userRouter);

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON body. Send valid JSON, x-www-form-urlencoded, or form-data.',
    });
  }

  return next(err);
});


//routes
app.get('/', (req, res) => {
  res.send('API Working');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

//mongodb+srv://orderNow_db:@43O2002DBj@cluster0.mpzmgaj.mongodb.net/?appName=Cluster0