const express = require('express');
const router = express.Router();
const {applyJob, getApplicants, getAppliedJob, updateStatus} = require('../controller/applicationController');
const {isAuthenticated} = require('../middleware/isAuthenticated');

router.route('/:id/apply').post(isAuthenticated, applyJob);
router.route('/get').get(isAuthenticated, getAppliedJob);
router.route('/:id/applicant').get(isAuthenticated, getApplicants);
router.route('/:id/updatestatus').put(isAuthenticated, updateStatus);

module.exports = router;