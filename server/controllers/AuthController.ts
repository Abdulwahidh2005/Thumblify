import { Request,Response } from "express";
import { User } from "../models/User.js";
import bcrypt from "bcrypt";


// Controllers For User Registration
export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
  
    const user = await User.findOne({ email });
    if (user) {
      return  res.status(400).json({ message: 'User already exists' });
    }
  
    // Encrypt the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
  
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      });

    await newUser.save();

    // setting user data in session
    req.session.isLoggedIn = true;
    req.session.userId = newUser._id.toString();

    return res.json({
      message: 'Account created successfully',
      User: {
        _id:newUser._id,
        name: newUser.name,
        email: newUser.email,
      }
    });

  } catch (error:any) {
    console.log('Error in registerUser:', error);
    return res.status(500).json({ message: 'Server error' });
  }
}

// Controllers For User Login
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
  
    const user = await User.findOne({ email });
    if (!user) {
      return  res.status(400).json({ message: 'Invalid email or password' });
    };

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }
  

    // setting user data in session
    req.session.isLoggedIn = true;
    req.session.userId = user._id.toString();

    return res.json({
      message: 'Login successful',
      User: {
        _id:user._id,
        name: user.name,
        email: user.email,
      }
    });
  }catch (error:any) {
    console.log('Error in loginUser:', error);
    return res.status(500).json({ message: 'Server error' });
  }
}

//Controllers For User Logout

export const logoutUser = (req: Request, res: Response) => {
  req.session.destroy((err:any) => {
    if (err) {
      console.log('Error destroying session:', err);
      return res.status(500).json({ message: 'Server error' });
    }});

    return res.json({ message: 'Logout successful' });
}

// Controllers For User Verify
export const verifyUser = async (req: Request, res: Response) => {
  try {
    const userId = req.session.userId;

    if (!userId) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "You are not logged in" });
    }

    return res.json({ user });

  } catch (error: any) {
    console.log('Error verifying user:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

