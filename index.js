import  express from 'express';
import path from 'path';
import upload from './config/multer.upload.js';
import { fileURLToPath } from 'url';
import bodyParser from 'body-parser';
import HomeRouter from './Router/Home.Route.js';
import { connectDB } from './bb/Connection.db.js';
import filterRouter from './Router/Filter.Route.js';
import session from 'express-session';
import BookingRouter from './Router/Booking.Router.js';
import CatRouter from './Router/cat.Router.js';
import multer from 'multer';
import LoginRouter from './Router/Login.Router.js';
import { isAuthenticated } from './middleware/auth.middleware.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: false
}));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'Views'));
connectDB();

  app.post('/upload', upload.single('file'), (req, res) => {
    res.send('File uploaded successfully');
  });

app.get('/demo',(req,res)=>{
    res.render('demo/upload')
});

app.get("/hotel", (req, res) => {
  res.render("website/pages/index");  
});

app.use('/booking', isAuthenticated,BookingRouter);
app.use('/account', LoginRouter);
app.use('/cat',isAuthenticated, CatRouter);
app.use('/',HomeRouter);
app.use('/filter',filterRouter);
app.use('/f1',(req,res)=>{
   
    req.session.ht = 22222;
    res.send('F1 page');
});
app.use('/gt',(req,res)=>{
   
    const htValue = req.session.ht;
    res.send(`GT page with ht value: ${htValue}`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});