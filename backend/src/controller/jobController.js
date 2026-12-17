const express = require('express');
const jobModel = require('../model/jobModel');

const postJob = async(req, res) => {
    try {
        const {title, description, salary, location, experience, position, requirements, jobType, companyId} = req.body;

        if(!title || !description || !salary || !location || !position || !requirements || !companyId || !jobType || !experience){
            return res.status(403).json({
                message: "all fields are requires"
            })
        };

        const post = await jobModel.create({
            title,
            description,
            salary: Number(salary),
            location,
            position,
            requirements: requirements,
            experienceLevel: experience,
            jobType,
            company: companyId,
            created_by: req.id

        });

        res.status(201).json({
            message: "Job Post created successfully",
            post
        });
    } catch (error) {
    console.log("POST JOB ERROR:", error);

    res.status(500).json({
        message: "post job error",
        error: error.message
    });
}
};

const getAllJob = async(req, res) => {
    try {
        const keyword = req.query.keyword  || "";
        const query = {
            $or: [
               {title: {$regex:keyword, $options:"i"}},
               {description: {$regex:keyword, $options: "i"}}
            ]
    };
    const jobs = await jobModel.find(query);
    if(!jobs){
        return res.status(403).json({
            message: "jopbs are not avaiulable"
        })
    };

    res.status(201).json({
        jobs,
        success: true
    })
    } catch (error) {
        res.status(500).json({
            message: "get all jobs errors"
        })
    }
};

const getJobById = async(req, res) => {
    try {
        const jobId = req.params.id;

        const job = await jobModel.findById(jobId);
        if(!job){
            return res.status(403).json({
                message: "job not found"
            })
        };

        res.status(201).json({
            job,
            success: true
        });
    } catch (error) {
        res.status(500).json({
            message: "get  job errors"
        })
    }
};

const getAdminJobs = async(req, res) => {
    try {
      const adminId = req.id;
      
      const jobs = await jobModel.find({created_by: adminId});
      if(!jobs){
        return res.status(403).json({
            message: "job not found"
        })
      };
      res.status(201).json({
        jobs,
        success: true
      });
    } catch (error) {
        res.status(500).json({
            message: "get admin jobs error"
        }) 
    };
};

module.exports = {postJob, getAllJob, getJobById, getAdminJobs};