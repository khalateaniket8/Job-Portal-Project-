
const express = require('express');
const companyModel = require('../model/companyModel');


const registerCompany = async(req, res) => {
    try {
        const {companyName, location, description, website} = req.body;
        const userId = req.id;

        if(!companyName || !location || !description){
            return res.status(400).json({
                message: "All required fields are required"
            });
        }

        let company = await companyModel.findOne({companyName});

        if(company){
            return res.status(400).json({
                message: "company already exists"
            });
        }

        company = await companyModel.create({
            companyName,
            location,
            description,
            website,
            userId
        });

        return res.status(201).json({
            message: "company registered successfully",
            company
        });

    } catch(error) {
        console.log(error);
        res.status(500).json({
            message: "company registration error",
            error: error.message
        });
    }
};


const getCompany = async (req, res) => {
   try {
    const userId = req.id;
    const companies = await companyModel.find({userId});
    if(!companies) {
        return res.status(403).json({
        message: "company not found",
        success: false
        })
    };

    res.status(201).json({
        success: true,
        companies
    });
   } catch (error) {
    res.status(500).json({
        message: "get company error"
    })
   }
};

const getCompanyById = async(req, res) => {
    try {
        const companyId = req.params.id;

    const company = await companyModel.findById(companyId);
    if(!company){
        return res.status(403).json({
            message: "company not found",
            success: false
        })
    };

    res.status(201).json({
        company,
        success: true
    })
   } catch (error) {
        res.status(500).json({
            message: "get company by id error"
        })
    }
};

const updateCompany = async(req, res) => {
    try {
        const {companyName, location , description, website} = req.body;
        const logo = req.file;
        //clodinary

        const companyUpdate = {companyName, location , description, website};

        const company = await companyModel.findByIdAndUpdate(req.params.id, companyUpdate, {new:true});

        if(!company){
         return res.status(403).json({
            message: "company not found",
            success: false
         })
        };

        res.status(201).json({
            message: "updated information successfully",
            success: true,
            company
        });
    } catch (error) {
        res.status(500).json({
            message: "update company error",
            success: false
        })
    }
};



module.exports = {registerCompany, getCompany, getCompanyById, updateCompany};
