const mysql = require('mysql2');

const config  = {
  db: {
    host     : 'server.augmentedresourcing.com',
    user     : 'smarttal_devlopment',
    password : 'P0f2VsaH4JEH',
    database : 'smarttal_augmentedresourc_smart',
}};

const pool = mysql.createPool(config.db)

// connection.connect(function(err) {
//     if (err) {
//       return console.error('error: ' + err.message);
//     }
  
//     console.log('Connected to the MySQL server.');
//     // var sql = "INSERT INTO candidate (name, dob, mobile) VALUES ('ashish gupta', '20/04/1996', '9006919284')";
//     // var sql = "SELECT * FROM candidate";
//     // connection.query(sql, function (err, result) {
//     //     if (err) throw err;
//     //     console.log("Result: " + JSON.stringify(result));
//     //   });
//   });

//   export default connection;
async function query(sql, params , callBack) {
  const connection = await mysql.createConnection(config.db);
  try{
  const [results, ] = await connection.execute(sql, params);
  callBack(null,results)
  }
  catch(e){
    callBack(e,null)
  }
  
}
// const sql = "Select * from candidate"
// pool.execute(sql, (err, result)=>{
// if(err) {
//   throw err
// }
// console.log(result)
// })

module.exports = pool