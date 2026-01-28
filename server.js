import * as dotenv from 'dotenv';
import 'express-async-errors';
import express from 'express';
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';
import { dirname } from "path";
import { fileURLToPath } from "url";
import path from "path";
import connectDB from './db/connect.js';
import authRouter from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';
import productRouter from './routes/productRoutes.js';
import cors from "cors"
import rateLimiter from 'express-rate-limit'
import reviewRouter from './routes/reviewRoutes.js';
import orderRouter from './routes/orderRoutes.js';
import notFoundMiddleware from './middleware/not-found.js';
import errorHandlerMiddleware from './middleware/error-handler.js';
import helmet from 'helmet';
import xss from 'xss-clean';
import mongoSanitize from 'express-mongo-sanitize';
import cloudinary from 'cloudinary';
dotenv.config();

const app = express();
const __dirname = dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.resolve(__dirname, "./public")));
cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.CLOUD_API_KEY,
    api_secret:process.env.CLOUD_API_SECRET,
});
app.use(express.json());
const fileUploadMiddleware = fileUpload({ useTempFiles: true });
app.use(cookieParser(process.env.JWT_SECRET));


// app.use(
//     rateLimiter({
//       windowMs: 15 * 60 * 1000,
//       max: 60,
//     })
//   );
// app.use(cors());
// app.use(helmet());
// app.use(xss());
// app.use(mongoSanitize());
// app.use((req, res, next) => {
//     if (req.files) {
//       console.log('Incoming files:', req.files);
//     }
//     next();
//   });

app.get('/', (req, res) => {
    res.send('e-commerce api');
});

app.get('/api/v1', (req, res) => {
    console.log(req.cookies);
    res.send('e-commerce api');
});

app.use('/api/v1/auth', fileUploadMiddleware,authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/products',fileUploadMiddleware , productRouter);
app.use('/api/v1/reviews', reviewRouter);
app.use('/api/v1/orders', orderRouter);




// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.get('*',(req,res)=>{
    res.sendFile(path.resolve(__dirname,'./public','index.html'))
});
// app.use(fileUpload());
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 3000;



const start = async () => {
    try {
        await connectDB(process.env.MONGO_URL);
        app.listen(port, () => console.log(`Server is listening on port ${port}...`));
    } catch (error) {
        console.log(error);
    }
};

start();
