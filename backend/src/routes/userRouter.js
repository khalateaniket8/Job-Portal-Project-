const express = require('express');
const { registerUser, loginUser, logoutUser, updateProfile } = require('../controller/userController');
const { isAuthenticated } = require('../middleware/isAuthenticated');
const router = express.Router();
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage()
});

router.route('/register').post(upload.single('file'),registerUser);
router.route('/login').post(loginUser);
//router.route('/logout').get(isAuthenticated, logoutUser);
router.route('/profile/update').put(isAuthenticated,upload.single('file'), updateProfile);


module.exports = router;