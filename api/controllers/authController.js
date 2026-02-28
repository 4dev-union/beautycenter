import bcrypt from "bcrypt";
import User from "../model/userModel.js";
import jwt from "jsonwebtoken";



//This function handles user registration by hashing the password and saving the user to the database.
export const register = async (req, res) => {

  try {

    //This password is hashed using bcrypt with 12 salt rounds to enhance security.
    const hashedPassword = await bcrypt.hash(req.body.password, 12);

    // A new user document is created by spreading request data replacing the password with the hashed one
    const newUser = await User.create({
      ...req.body,
      password: hashedPassword
    });

    //This password field is removed before sending the response to the client
    newUser.password = undefined;

    return res.status(201).json({
      message: "Register successful",
      user: newUser
    });

  } catch (error) {

    return res.status(500).json({
      message: "Registration failed",
      error: error.message
    });

  }

};




//Receives the username and password from the client
export const login = async (req, res) => {

  try {

    //Finds the user in mongodb returns null if not found
    const user = await User.findOne({ username: req.body.username });

    //Returns 404 error and message if user doesnt exist
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    //Compares the entered password with the hashed password in the database
    const isCorrect = await bcrypt.compare(req.body.password, user.password);

    //Returns 401 error if the password is incorrect
    if (!isCorrect) {
      return res.status(401).json({
        message: "Incorrect password"
      });
    }

    //Creates JWT token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    //Sends token as httpOnly cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // production'da true yap
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000
    });

    //Removes password before sending response
    user.password = undefined;

    return res.status(200).json({
      message: "Login successful",
      user
    });

  } catch (error) {
    return res.status(500).json({
      message: "Login failed",
      error: error.message
    });
  }

};



export const logout = (req, res) => {

  //Clears the token cookie
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "strict",
    secure: false // production'da true
  });

  return res.status(200).json({
    message: "Logout successful"
  });

};



export const forgotPassword = async (req, res) => {

  try {

    const user = await User.findOne({ email: req.body.email });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      message: "Reset link sent (mock)"
    });

  } catch (error) {

    return res.status(500).json({
      message: "Forgot password failed",
      error: error.message
    });

  }

};