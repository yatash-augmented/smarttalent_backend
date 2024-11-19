var express = require('express');
var router = express.Router();
const nodemailer = require('nodemailer');
var con = require('../db_connection')

/* GET home page. */
router.post('/registration', function (req, res, next) {
    var loginsqlquery = "Select * from candidate where mobile = ?";
    con.query(loginsqlquery, [req.body.mobile], function (err, loginresult) {
        if (err) {
            res.status(400).json({ success: true, message: 'Something went wrong.' });
        } else {
            if (loginresult.length == 0) {
                insertcandidate(req, res)
            } else if (loginresult[0].otpstatus == 'false') {

                var deletequery = "DELETE FROM candidate WHERE mobile = ?"
                con.query(deletequery, [req.body.mobile], function (err2, deleteresult) {
                    if (err2) {
                        res.status(400).json({ success: true, message: 'Something went wrong.' });
                    } else {
                        insertcandidate(req, res)
                    }
                })
            } else {
                insertcandidate(req, res)
            }
        }
    })


});

function insertcandidate(req, res) {
    var sql = `INSERT INTO candidate (firstname, lastname, email, mobile, password,otpstatus) VALUES ('${req.body.firstname}','${req.body.lastname}', '${req.body.email}', '${req.body.mobile}', '${req.body.password}','false')`;

    con.query(sql, async function (err, result) {
        // if (err) throw err;
        if (err) {
            if (err.errno == 1062) {
                res.status(400).json({ success: true, message: 'Phone number is already used.' });
            }
        } else {
            otpsentfunction(req.body.email, res)
        }

    })
}

function otpsentfunction(email, res) {
    let randomSixDigit = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;;
    var sql2 = `INSERT INTO otp_user ( email, otp) VALUES ('${email}', '${randomSixDigit}')`;
    var deletequery = "DELETE FROM otp_user WHERE email = ?"
    con.query(deletequery, [email], function (err2, deleteresult) {
        if (err2) {
            res.status(400).json({ success: true, message: 'Something went wrong.' });
        } else {
            con.query(sql2, async function (err, result) {
                if (err) {
                    res.status(400).json({ success: true, message: 'Something went wrong.' });
                } else {
                    const transporter = nodemailer.createTransport({
                        service: "gmail",
                        auth: {
                            user: 'resourcingaugmented@gmail.com',
                            pass: 'dovb byjw wosh bxuc',
                        }
                    });

                    // Configure the mailoptions object
                    const mailOptions = {
                        from: 'resourcingaugmented@gmail.com',
                        to: email,//'ak316019@gmail.com',
                        subject: 'OTP From Smart Talent',
                        text: 'Your Email Otp is : ' + randomSixDigit.toString()
                    };

                    // Send the email
                    transporter.sendMail(mailOptions, function (error, info) {
                        if (error) {
                            console.log('nodemailer error ', error);
                            // return false
                            res.status(400).json({ success: true, message: 'Something went wrong.' });

                        } else {
                            res.status(200).json({ success: true, message: 'Otp Sent sucessfully' });

                        }
                    });
                }
            })
        }
    })

}


router.post('/validateotp', function (req, res, next) {

    var sql = "Select * from otp_user where email = ?";
    con.query(sql, [req.body.email], function (err, result) {
        if (err) throw err;
        console.log("Result: " + JSON.stringify(result));
        console.log("Result: " + JSON.stringify(result[0].otp));
        if (result.length > 0) {
            if (result[0].otp == req.body.otp) {
                var sql2 = "Select * from candidate where email = ?";
                var sql3 = "UPDATE candidate SET otpstatus = 'true' WHERE id = ?";
                con.query(sql2, [req.body.email], function (err, result2) {
                    if (err) throw err;
                    con.query(sql3, [result2[0].id], function (err, result2) {
                        if (err) throw err;
                        res.status(200).json({ success: true, message: 'Otp Verify Successfully', user: result2 });
                    })

                });
            } else {
                res.status(400).json({ success: false, message: 'Otp is wrong' });
            }
        } else {
            res.status(400).json({ success: false, message: 'something went wrong' });
        }
    });



});


router.post('/login', function (req, res, next) {

    var sql = "Select * from candidate where mobile = ? and password = ?";
    con.query(sql, [req.body.mobile, req.body.password], function (err, result) {
        if (err) throw err;
        console.log("Result: " + JSON.stringify(result));
        if (result.length > 0) {
            if (result[0].otpstatus == 'true') {
                res.json({ success: true, message: 'Login Successfully', user: result });
            } else {
                res.status(400).json({ success: false, message: 'You are no registerd.' });
            }
        } else {
            res.status(400).json({ success: false, message: 'You are no registerd.' });
        }
    });



});

router.post('/resendotp', function (req, res, next) {

    otpsentfunction(req.body.email, res)

});

router.post('/createpassword', function (req, res, next) {

    var sql2 = "Select * from candidate where email = ?";
    var sql3 = `UPDATE candidate SET password = "${req.body.password}" WHERE id = ?`;
    con.query(sql2, [req.body.email], function (err, result2) {
        if (err) throw err;
        con.query(sql3, [result2[0].id], function (err, result) {
            if (err) throw err;
            res.status(200).json({ success: true, message: 'Password change Successfully' });
        })

    });

});

router.post('/dashboard', function (req, res, next) {

    var sql = "Select * from candidate where mobile = ? and password = ?";
    con.query(sql, [req.body.first, req.body.password], function (err, result) {
        if (err) throw err;
        console.log("Result: " + JSON.stringify(result));
        if (result.length > 0) {
            res.render('dashboard', { title: 'Express ashish' });
        } else {
            res.render('index', { title: 'Express ashish' });
        }
    });


});


module.exports = router;
