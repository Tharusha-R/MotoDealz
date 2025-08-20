const {User} = require("../models/user");
const jwt = require("jsonwebtoken");


exports.authUser = async (req, res) => {

  const token = req.cookies.token;
  if (!token) return res.status(401).send({ message: "Not authenticated" });

  try {
    const decoded = jwt.verify(token, process.env.JWTPRIVATEKEY);

    const user = await User.findById(decoded._id).select("-password");
    if (!user) return res.status(401).send({ message: "User not found" });

    res.status(200).send({ user });
  } catch (err) {
    res.status(401).send({ message: "Invalid or expired token" });
  }
};