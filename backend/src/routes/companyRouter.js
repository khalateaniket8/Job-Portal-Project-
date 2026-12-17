const express = require('express');
const router = express.Router();
const {registerCompany, getCompany, getCompanyById, updateCompany} = require('../controller/companyController');
const {isAuthenticated} = require('../middleware/isAuthenticated');

router.route('/registercompany').post(isAuthenticated, registerCompany);
router.route('/get').get(isAuthenticated, getCompany);
router.route('/:id/company').get(isAuthenticated, getCompanyById);
router.route('/:id/update').put(isAuthenticated, updateCompany);

module.exports = router;