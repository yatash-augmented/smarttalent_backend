var express = require('express');
var router = express.Router();
const nodemailer = require('nodemailer');
const { 
    sequelize,
    MatchedData,
    Users
  } = require('../db_connection')


  router.post('/saveMatchedDetails', async function (req, res, next) {
    const {userEmail,selectedUserEmail, totalScore, indivisualScore} = req.body

    if(!userEmail || !selectedUserEmail || !totalScore || !indivisualScore){
        res.status(400).json({ success: false, message: 'Please add all required data..' });
        return
    }
try{
    const userData =await Users.findOne({where: {email: userEmail}})
    const selctedData = await Users.findOne({where: {email: selectedUserEmail}})
    const transaction = await sequelize.transaction();
    const matchedData =  MatchedData.create(
        {
            userEmail: userEmail,
            selectedUserEmail: selectedUserEmail,
            total_score: totalScore,
            indivisual_score:indivisualScore,
            userType:userData.isCandidate ? '2': '1',
            selectedUserType:selctedData.isCandidate ? '2': '1',
        }
    )
    await transaction.commit();
    res.status(200).json({ success: true, matchedData });
}
catch(err){
    res.status(400).json({ success: false, message: err });
}
  })

  module.exports = router