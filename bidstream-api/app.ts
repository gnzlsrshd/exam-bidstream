import { NextFunction, Request, Response } from 'express';
import authenticate from './middlewares/authenticate';

var cron = require('node-cron');
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
const { Bid } = require('./models');
require('express-async-errors');

var indexRouter = require('./routes/index');
var authRouter = require('./routes/auth');

var app = express();
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true,
  }),
);
// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', authenticate, indexRouter);
app.use('/auth', authRouter);

// catch 404 and forward to error handler
app.use(function (req: Request, res: Response, next: NextFunction) {
  next(createError(404));
});

// error handler
app.use(function (
  err: Error & { status?: number; errors: Error[] },
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.json(err?.errors || [{ message: err.message }]);
});

cron.schedule('* * * * *', () => {
  Bid.refundIfCompleted();
});
setTimeout(() => {
  Bid.refundIfCompleted();
}, 2000);

module.exports = app;
