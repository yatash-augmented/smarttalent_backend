var express = require('express');
var router = express.Router();
const nodemailer = require('nodemailer');
var con = require('../db_connection')
const  verifyEmail  = require('../constant/sendotp');
/* GET home page. */
router.post('/registration', function (req, res, next) {
    var loginsqlquery = "Select * from candidate where mobile = ?";
    con.query(loginsqlquery, [req.body.mobile], function (err, loginresult) {
        if (err) {
            res.status(400).json({ success: true, message: 'An unexpected error occurred. Please try again later..' });
        } else {
            if (loginresult.length == 0) {
                insertcandidate(req, res)
            } else if (loginresult[0].otpstatus == 'false') {

                var deletequery = "DELETE FROM candidate WHERE mobile = ?"
                con.query(deletequery, [req.body.mobile], function (err2, deleteresult) {
                    if (err2) {
                        res.status(400).json({ success: true, message: 'An unexpected error occurred. Please try again later..' });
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
                res.status(400).json({ success: true, message: 'This email are already registered. Please log in.' });
            }
        } else {
            otpsentfunction(req.body.email, res)
        }

    })
}

function otpsentfunction(email, res) {
    let otp = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;;
    var sql2 = `INSERT INTO otp_user ( email, otp) VALUES ('${email}', '${otp}')`;
    var deletequery = "DELETE FROM otp_user WHERE email = ?"
    con.query(deletequery, [email], function (err2, deleteresult) {
        if (err2) {
            res.status(400).json({ success: true, message: 'An unexpected error occurred. Please try again later..' });
        } else {
            con.query(sql2, async function (err, result) {
                if (err) {
                    res.status(400).json({ success: true, message: 'An unexpected error occurred. Please try again later..' });
                } else {
                    verifyEmail(email,res,otp)
                }
            })
        }
    })

}


router.post('/validateotp', function (req, res, next) {

    var sql = "Select * from otp_user where email = ?";
    con.query(sql, [req.body.email], function (err, result) {
        console.log("Result: " + JSON.stringify(result));
        console.log("Result: " + JSON.stringify(result[0].otp));
        if (err) {
            res.status(400).json({ success: false, message: 'An unexpected error occurred. Please try again later.' });
        } else if (result.length > 0) {
            if (result[0].otp == req.body.otp) {
                var sql2 = "Select * from candidate where email = ?";
                var sql3 = "UPDATE candidate SET otpstatus = 'true' WHERE id = ?";
                con.query(sql2, [req.body.email], function (err, result2) {
                    if (err) throw err;
                    if (err) {
                        res.status(400).json({ success: false, message: 'An unexpected error occurred. Please try again later.' });
                    } else {
                        if(result2.length > 0)
                            {
                              con.query(sql3, [result2[0].id], function (err, result2) {
                                 if (err) {
                                     res.status(400).json({ success: false, message: 'An unexpected error occurred. Please try again later.' });
                                 } else {
                                     res.status(200).json({ success: true, message: 'OTP Verify Successfully', user: result2 });
                                 }
                             })
                         }else{
                             res.status(400).json({ success: false, message: 'An unexpected error occurred. Please try again later.' });
                         }
                    }

                });
            } else {
                res.status(400).json({ success: false, message: 'The OTP entered is incorrect. Please check and try again.' });
            }
        } else {
            res.status(400).json({ success: false, message: 'An unexpected error occurred. Please try again later.' });
        }
    });



});


router.post('/login', function (req, res, next) {

    var sql = "Select * from candidate where email = ? and password = ?";
    con.query(sql, [req.body.email, req.body.password], function (err, result) {
        console.log("Result: " + JSON.stringify(result));
        if (err) throw err;
        
        if (result.length > 0) {
            if (result[0].otpstatus == 'true') {
                res.json({ success: true, message: 'Login Successfully', user: result });
            } else {
                res.status(400).json({ success: false, message: 'No account found with the provided details. Please check your username or email.' });
            }
        } else {
            res.status(400).json({ success: false, message: 'The credentials you entered is incorrect. Please try again.' });
        }
    });



});

router.post('/resendotp', function (req, res, next) {

    var sql = "Select * from candidate where email = ?";
    con.query(sql, [req.body.email], function (err, result) {
        if (err) throw err;
        console.log("Result: " + JSON.stringify(result));
        if (result.length > 0) {
            if (result[0].otpstatus == 'true') {
                otpsentfunction(req.body.email, res)
            } else {
                otpsentfunction(req.body.email, res)
                // res.status(400).json({ success: false, message: 'You are not registerd.' });
            }
        } else {
            res.status(400).json({ success: false, message: 'No account found with the provided details. Please check your email.' });
        }
    });

});

router.post('/createpassword', function (req, res, next) {

    var sql2 = "Select * from candidate where email = ?";
    var sql3 = `UPDATE candidate SET password = "${req.body.password}" WHERE id = ?`;
    con.query(sql2, [req.body.email], function (err, result2) {
        if (err) throw err;
        con.query(sql3, [result2[0].id], function (err, result) {
            if (err) throw err;
            res.status(200).json({ success: true, message: 'Password Changed Successfully.' });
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
