var express = require('express');
var router = express.Router();

var con = require('../db_connection')

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express ashish' });
});
const auth = () => {

}

router.post('/login', function(req, res, next) {
    console.log('req body',req.body.first);
     var sql = "Select * from admin where username = ? and password = ?";
    //  var sql = "SELECT * FROM candidate";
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
  router.get('/dashboard', function(req, res, next) {
    // console.log('req body',req.body.first);
     var sql = "Select * from candidate";
    //  var sql = "SELECT * FROM candidate";
    con.query(sql, function (err, result) {
        if (err) throw err;
        console.log("Result: " + JSON.stringify(result));
        // if (result.length > 0){
            res.render('admindashboard', { title: result });
        // }else{
        //     res.render('index', { title: 'Express ashish' });
        // }
      });
    
    
  });

module.exports = router;
