var express = require('express');
var router = express.Router();

const { firebase } = require('./firebase')
const nodemailer = require('nodemailer');
const {
    sequelize,
    MatchedData,
    Users
} = require('../db_connection')

router.post('/sendNotification', async function (req, res, next) {
    try {
        const { uId, notificationHeader, notificationMasg } = req.body
       // const users = await Users.findOne({ where: { email: userEmail } })
        // if (!users?.firebaseUID) {
        //     res.status(400).json({ success: false, masg: 'User Firebase UID not available' });
        // }
      //  console.log('users.firebaseUID', users)
        const message = {
            notification: {
                title: notificationHeader,
                body: notificationMasg,
            },
            topic: uId, // Specify the topic name
        };


        const response = await firebase.messaging().send(message);
        console.log('Notification sent successfully:', response);
        res.status(200).json({ success: true });

    } catch (error) {
        console.error('Error sending notification:', error);
        res.status(400).json({ success: false });
    }
})

router.post('/saveMatchedDetails', async function (req, res, next) {
    const { recruiterEmail, candidateEmail, totalScore, indivisualScore, selection_status, jobId } = req.body
    const transaction = await sequelize.transaction();
    if (!recruiterEmail || !candidateEmail || !totalScore || !indivisualScore) {
        res.status(400).json({ success: false, message: 'Please add all required data..' });
        return
    }
    try {
        const userData = await Users.findOne({ where: { email: recruiterEmail } })
        const selctedData = await Users.findOne({ where: { email: candidateEmail } })
        console.log("userData", userData)
        console.log(selctedData)
        
        const matchedData = await MatchedData.create(
            {
                recruiterEmail: recruiterEmail,
                candidateEmail: candidateEmail,
                total_score: totalScore,
                indivisual_score: indivisualScore,
                userType: userData.isCandidate ? '2' : '1',
                selectedUserType: selctedData.isCandidate ? '2' : '1',
                jobId:jobId || null,
                selection_status: selection_status
            }
        )
        await transaction.commit();
        res.status(200).json({ success: true, matchedData });
    }
    catch (err) {
        await transaction.rollback()
        res.status(400).json({ success: false, message: err });
    }
})

router.post('/getCandiateMatchedDetails', async function (req, res, next) {
    const { userEmail } = req.body
    const transaction = await sequelize.transaction();
    if (!userEmail) {
        res.status(400).json({ success: false, message: 'Please add all required data..' });
        return
    }
    try {
        const userData = await Users.findOne({ where: { email: userEmail } })
        let selctedData = []
        if (userData.isCandidate) {
            selctedData = await MatchedData.findAll({ where: { candidateEmail: userEmail, selection_status: 1, } })
        }
        else {
            selctedData = await MatchedData.findAll({ where: { recruiterEmail: userEmail, selection_status: 1, } })
        }

        const MatchedDataDetails = []
        for (let i = 0; i < selctedData.length; i++) {
            const users = await Users.findOne({ where: { email: userData.isCandidate ? selctedData[i].recruiterEmail : selctedData[i].candidateEmail } })
            MatchedDataDetails.push({ matchedData: selctedData[i], userData: users })
        }
        await transaction.commit();
        res.status(200).json({ success: true, MatchedDataDetails });
    }
    catch (err) {
        await transaction.rollback();
        res.status(400).json({ success: false, message: err });
    }
})

module.exports = router