const router = require("express").Router();
const authController = require('../controller/authController');
const authMiddleware = require('../middleware/authMiddleware');


router.post("/", authController.login);
router.post("/refresh", authController.refreshToken);
router.post("/logout", authController.logout);   

router.get("/profile", authMiddleware.authUser);
  



module.exports = router;