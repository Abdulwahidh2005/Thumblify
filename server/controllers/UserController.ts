import { Request, Response } from 'express';
import Thumbnail from '../models/Thumbnail.js';
import { request } from 'node:http';

// Controllers to get All User Thumbails
export const getUserThumbnails = async (req: Request, res: Response) => {
  try {
    const { userId } = req.session;

    const thumbnail = await Thumbnail.find({userId}).sort({createdAt: -1});

    res.json({thumbnail})
  } catch (error:any) {
    console.error('Error in getUserThumbnails:', error);
    res.status(500).json({ message: error.message || 'Server error' });
    
  }
};

// Controllers to get single Thumbnail of a user
export const getThumnailById = async(req:Request,res:Response) => {
  try {
    const { userId } = req.session;
    const { id } = req.params;

    const thumbnail = await Thumbnail.findOne({userId,_id: id});

    res.json({thumbnail});
  } catch (error:any) {
      console.error('Error in getUserThumbnails:', error);
      res.status(500).json({ message: error.message || 'Server error' });
  }
} 