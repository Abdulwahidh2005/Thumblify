import express from 'express';
import { getThumnailById, getUserThumbnails } from '../controllers/UserController.js';

const UserRouter = express.Router();

UserRouter.get('/thumbnails',getUserThumbnails);
UserRouter.get('/thumbnails/:id',getThumnailById);

export default UserRouter;