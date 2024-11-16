var express = require('express');
var router = express.Router();

var con = require('../db_connection')

/* GET home page. */
router.post('/registration', function(req, res, next) {
    var sql = `INSERT INTO recuiter (firstname, lastname, email, mobile, password) VALUES ('${req.body.firstname}','${req.body.lastname}', '${req.body.email}', '${req.body.mobile}', '${req.body.password}')`;
    con.query(sql, function (err, result) {
        if (err) throw err;
        console.log("Result: " + JSON.stringify(result));
        res.json({success: true,message: 'Welcome to the protected route!',user: result,});
    })
//   res.render('index', { title: 'Express ashish' });

});


router.post('/login', function(req, res, next) {

     var sql = "Select * from recuiter where mobile = ? and password = ?";
    con.query(sql, [req.body.mobile, req.body.password], function (err, result) {
        if (err) throw err;
        console.log("Result: " + JSON.stringify(result));
        if (result.length > 0){
            res.json({success: true,message: 'Login Successfully',user: result});
        }else{
            res.status(400).json({success: false,message: 'Details are wrong'});
        }
      });
    
    
  });

  router.post('/dashboard', function(req, res, next) {

    var sql = "Select * from recuiter where mobile = ? and password = ?";


   con.query(sql, [req.body.first, req.body.password], function (err, result) {
       if (err) throw err;
       console.log("Result: " + JSON.stringify(result));
       if (result.length > 0){
           res.render('dashboard', { title: 'Express ashish' });
       }else{
           res.render('index', { title: 'Express ashish' });
       }
     });
   
   
 });


module.exports = router;
