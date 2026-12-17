const express = require('express');
const userModel = require('../model/userModel');
const jobModel = require('../model/jobModel');
const applicationModel = require('../model/applicationModel');

const applyJob = async(req, res) => {
    try {
        const userId = req.id;
        const jobId = req.params.id;

        if(!jobId){
            return res.status(404).json({
                message: "Job Id are required"
            })
        };

        //already exisiting for job
        const exisitingApplication = await applicationModel.findOne({applicant:userId, job:jobId});
        if(exisitingApplication){
            return res.status(404).json({
                message: "you already apply for this job"
            })
        };

        // job available 
        const job = await jobModel.findById(jobId);
        if(!job){
            return res.status(404).json({
                message: "job not found"
            })
        };

        //create new application
        const application = await applicationModel.create({
            job: jobId,
            applicant: userId
        });

        job.application.push(application._id);
        await job.save();

        res.status(201).json({
            message: "job applied successfully",
            success: true,
            application
        });
    } catch (error) {
        res.status(500).json({
            message: "apply job error"
        })
    }
};

const getAppliedJob = async(req, res) => {
    try {
        const userId = req.id;

        const application = await applicationModel.find({applicant: userId}).sort({createdAt: -1}).populate({
            path: job,
            options: {sort: {createdAt: -1}},
            populate: {
                path: company,
                otpions: {sort: {createdAt: -1}}
            }
        });

        if(!application){
            return res.status(403).json({
                message: "application not found"
            })
        };

        res.status(201).json({
            success: true,
            application
        });

    } catch (error) {
        res.status(403).json({
            message: "get applied job error"
        })
    }
};

//kiti janani applied kele job sathi check krnar admin
const getApplicants = async(req, res) => {
    try {
        const jobId = req.params.id;

        const job = await jobModel.find(jobId).populate({
            path: application,
            options: {sort: {createdAt: -1}},
            populate: {
                path: applicant,
                options: {sort: {createdAt: -1}}
            }
        });

        if(!job){
            return res.status(201).json({
                message: "job not found"
            })
        };

        res.status(201).json({
            success: true,
            job
        });
    } catch (error) {
        res.status(403).json({
            message: "error ",
            success: false
        })
    }
};

const updateStatus = async(req, res) => {
    try {
        const {status} = req.body;
        const applicationId = req.params.id;

        if(!status){
            return res.status(403).json({
                message: "status are required"
            })
        };

        //application id 
        const application = await applicationModel.findOne({_id: applicationId});
        if(!application){
            return res.status(403).json({
                message: "application are required"
            })
        };

        //update 
        application.status = status;
        await application.save();

        res.status(201).json({
            message: "update successfully",
            success: true,
            application
        });
    } catch (error) {
        res.status(500).json({
            message: "update error"
        })
    }
};

module.exports = {applyJob, getApplicants, getAppliedJob, updateStatus};