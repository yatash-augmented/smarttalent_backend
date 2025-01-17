var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const { exec } = require('child_process');
const { PythonShell } = require('python-shell');
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var adminRouter = require('./routes/admin');
var candidateRouter = require('./routes/candidate');
var recuiterRouter = require('./routes/recuiter');
var recuiterSelection = require('./routes/selectionMaster');
//  const matchCV = require('./routes/macthCv')
var cvConverterRouter = require('./routes/back_st');
var matchMaking = require('./routes/matchMaking');
const bodyParser = require('body-parser');
var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(bodyParser.json());

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static('public'));
app.use('/video',express.static(path.join(__dirname, 'public')))
app.use('/images',express.static('public'))
global.__basedir = __dirname;
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/admin', adminRouter);
app.use('/candidate', candidateRouter);
app.use('/recuiter', recuiterRouter);
app.use('/cvConverter', cvConverterRouter);
app.use('/selectionMaster',recuiterSelection)
//app.use('/matchCV',matchCV)
app.use('/match',matchMaking)
// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// const installPythonDependencies = () => {
//   const activateVenv = path.join(__dirname, 'venv', 'bin', 'activate');
//   return new Promise((resolve, reject) => {
//     exec(
//         `source ${activateVenv} && pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements.txt`,
//         (error, stdout, stderr) => {
//             if (error) {
//                 console.error(`Error installing dependencies: ${stderr}`);
//                 return reject(error);
//             }
//             console.log(`Dependencies installed successfully:\n${stdout}`);
//             resolve();
//         }
//     );
// });
// }
// let options = {
//   pythonPath: '/Users/nitishkumar/Documents/smarttalent_backend/venv/bin/python', // Specify the Python executable in the virtual environment
//   scriptPath: './',               // Path to your script
// };
// const  runPythonScript = async() => {
//   try {
//       // Ensure dependencies are installed
//       console.log('Before installPythonDependencies')
//       await installPythonDependencies();
//        console.log('After installPythonDependencies')
//       // Execute the Python script using python-shell
      
//       PythonShell.run('back_st.py',
//           options,
//           function (err, result) {
//               if (err) {console.log('err',err)};
//               console.log('Python Script Result:', result);
//           }
//       );
//   } catch (error) {
//       console.error('Error:', error.message);
//   }
// }

//runPythonScript();




// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
