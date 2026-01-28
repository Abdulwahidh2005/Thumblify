import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import connectDB from './configs/db.js';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import AuthRouter from './routes/AuthRoutes.js';
import ThumbailRouter from './routes/ThumbnailRoutes.js';
import UserRouter from './routes/UserRoutes.js';

declare module 'express-session' {
  interface SessionData {
    userId: string;
    isLoggedIn: boolean;
  }
}



// 🔒 Safety checks
if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI not defined in .env');
}

if (!process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET not defined in .env');
}

// ✅ Connect DB first
await connectDB();

const app = express();

app.use(express.json());

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}));

app.use(session({
  name: 'thumblify.sid', // optional but nice
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7,
    httpOnly: true,
    sameSite: 'lax',   // 👈 IMPORTANT for dev
    secure: false,    // set true in production (https)
  },
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    collectionName: 'sessions',
  }),
}));

const port = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send('Server is Live!');
});

app.use('/api/auth', AuthRouter);
app.use('/api/thumbnail', ThumbailRouter);
app.use('/api/user', UserRouter)

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
