const router = require("express").Router();

const userRoutes = require("./routes/Users");
const authRoutes = require("./routes/auth");


router.use("/users",userRoutes);
router.use("/auth",authRoutes);

module.exports = router;