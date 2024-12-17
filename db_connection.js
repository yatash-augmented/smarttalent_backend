let mysql = require('mysql2');
 const { createPool } = require('mysql')

const config  = {
  db: {
    host     : 'server.augmentedresourcing.com',
    user     : 'smarttal_devlopment',
    password : 'P0f2VsaH4JEH',
    database : 'smarttal_augmentedresourc_smart',
}};

// const pool = createPool({
//   host: "localhost",
//   user: "root",
//   password: "root@123",
//   database: "smarttalent",
//   // connectionLimit: 10,
//   port:3306
// })

// pool.query(`select * from candidate`, function(err, result, fields) {
//   if (err) {
//       return console.log(err);
//   }
//   return console.log(result);
// })

connection.connect(function (err) {
  if (err) {
    return console.error('error: ' + err.message);
  }

  console.log('Connected to the MySQL server.');

});

module.exports = connection;
// module.exports = pool;


 // var sql = "INSERT INTO candidate (name, dob, mobile) VALUES ('ashish gupta', '20/04/1996', '9006919284')";
    // var sql = "SELECT * FROM candidate";
    // connection.query(sql, function (err, result) {
    //     if (err) throw err;
    //     console.log("Result: " + JSON.stringify(result));
    //   });
