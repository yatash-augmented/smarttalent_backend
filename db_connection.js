let mysql = require('mysql2');

let connection = mysql.createConnection({
    host     : 'localhost',
    user     : 'root',
    password : 'root@123',
    database : 'smarttalent',
});

connection.connect(function(err) {
    if (err) {
      return console.error('error: ' + err.message);
    }
  
    console.log('Connected to the MySQL server.');
    // var sql = "INSERT INTO candidate (name, dob, mobile) VALUES ('ashish gupta', '20/04/1996', '9006919284')";
    // var sql = "SELECT * FROM candidate";
    // connection.query(sql, function (err, result) {
    //     if (err) throw err;
    //     console.log("Result: " + JSON.stringify(result));
    //   });
  });

//   export default connection;
module.exports = connection;