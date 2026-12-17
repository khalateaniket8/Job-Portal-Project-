const express = require('express');
const router = express.Router();
const {postJob, getAllJob, getJobById, getAdminJobs} = require('../controller/jobController');
const {isAuthenticated} = require('../middleware/isAuthenticated');

router.route('/postjob').post(isAuthenticated, postJob);
router.route('/getalljob').get(isAuthenticated, getAllJob);
router.route('/:id/getjob').get(isAuthenticated, getJobById);
router.route('/:id/adminjob').get(isAuthenticated, getAdminJobs);

module.exports = router;

