const cookieParser = require('cookie-parser');
const cors = require('cors');

const dotenv = require('dotenv');
dotenv.config();

const connectDb = require('./configs/db');
const connectCloudinary = require('./configs/cloudinary');

const userRouter = require('./routes/userRoutes');
const sellerRouter = require('./routes/sellerRoutes');
const productRouter = require('./routes/productRoutes');
const cartRouter = require('./routes/cartRoutes');
const addressRouter = require('./routes/addressRoutes');
const orderRouter = require('./routes/orderRoutes');

const express = require('express');
const app = express();

const port = process.env.PORT || 3000;

// Database Connection
connectDb()

// Cloudinary Connection
connectCloudinary();

// Allow multiple Origins
const allowedOrigins = ['http://localhost:5173']

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: allowedOrigins, credentials: true}));

app.use('/api/user', userRouter);
app.use('/api/seller', sellerRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/address', addressRouter);
app.use('/api/order', orderRouter);

app.get('/', (req, res) => {
    res.send('Hello')
})

app.listen(port, () => {
    console.log('Server is running')
})