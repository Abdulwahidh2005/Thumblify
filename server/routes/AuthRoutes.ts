import express from 'express';
import { registerUser, loginUser,verifyUser,logoutUser } from '../controllers/AuthController.js';
import protect from '../middlewares/auth.js';

const AuthRouter = express.Router();

// Route for User Registration
AuthRouter.post('/register', registerUser);
AuthRouter.post('/login', loginUser);
AuthRouter.get('/verify', protect, verifyUser);
AuthRouter.post('/logout',protect,logoutUser);

export default AuthRouter;