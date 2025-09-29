import jwt from "jsonwebtoken";
import { User } from "../models/user.js";


export const authUser = async(req, res) => {

  const token = req.cookies.token;
  if (!token) return res.status(401).send({ message: "Not authenticated" });

  try {
    const decoded =jwt.verify(token, process.env.JWTPRIVATEKEY);

    const user = await User.findById(decoded._id).select("-password");
    if (!user) return res.status(401).send({ message: "User not found" });

    res.status(200).send({ user });
  } catch (err) {
    res.status(401).send({ message: "Invalid or expired token" });
  }
};




export const authUserAndId = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "Not authenticated" });

  try {
    const decoded = jwt.verify(token, process.env.JWTPRIVATEKEY);
    const user = await User.findById(decoded._id).select("-password");

    if (!user) return res.status(401).json({ message: "User not found" });

    // ✅ attach userId and full user if needed
    req.userId = user._id;
    req.user = user;

    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};




