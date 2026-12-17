const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: true
    },
     description: {
        type: String,
        required: true
    },
     location: {
        type: String,
        required: true
    },
     logo: {
        type: String
    },
     website: {
        type: String
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {timestamps: true});

const companyModel = mongoose.model("Company", companySchema);

module.exports = companyModel;