var express = require('express');
var router = express.Router();
const nodemailer = require('nodemailer');
const { 
    sequelize,
    MatchedData,
    Users
  } = require('../db_connection')


  router.post('/saveMatchedDetails', async function (req, res, next) {
    const {recruiterEmail,candidateEmail, totalScore, indivisualScore, selection_status} = req.body

    if(!recruiterEmail || !candidateEmail || !totalScore || !indivisualScore ){
        res.status(400).json({ success: false, message: 'Please add all required data..' });
        return
    }
try{
    const userData =await Users.findOne({where: {email: recruiterEmail}})
    const selctedData = await Users.findOne({where: {email: candidateEmail}})
    const transaction = await sequelize.transaction();
    const matchedData =  await MatchedData.create(
        {
            recruiterEmail: recruiterEmail,
            candidateEmail: candidateEmail,
            total_score: totalScore,
            indivisual_score:indivisualScore,
            userType:userData.isCandidate ? '2': '1',
            selectedUserType:selctedData.isCandidate ? '2': '1',
            selection_status: selection_status
        }
    )
    await transaction.commit();
    res.status(200).json({ success: true, matchedData });
}
catch(err){
    res.status(400).json({ success: false, message: err });
}
  })

  router.post('/getCandiateMatchedDetails', async function (req, res, next) {
    const {userEmail} = req.body

    if(!userEmail){
        res.status(400).json({ success: false, message: 'Please add all required data..' });
        return
    }
try{
    const userData =await Users.findOne({where: {email: userEmail}})
    let selctedData = []
    if(userData.isCandidate){
        selctedData = await MatchedData.findAll({where: {candidateEmail: userEmail, selection_status: 1,}})
    }
    else{
        selctedData = await MatchedData.findAll({where: {recruiterEmail: userEmail, selection_status: 1,}})
    }
    
   const MatchedDataDetails = []
    for(let i = 0; i < selctedData.length; i++){
    const userData =await Users.findOne({where: {email: selctedData[i].recruiterEmail}})
    MatchedDataDetails.push({matchedData: selctedData[i], userData: userData })
   }
    res.status(200).json({ success: true, MatchedDataDetails });
}
catch(err){
    res.status(400).json({ success: false, message: err });
}
  })  


  module.exports = router