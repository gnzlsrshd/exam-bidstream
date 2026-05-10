var express = require('express');
var router = express.Router();
const { User } = require('../models');

import { NextFunction, Request, Response } from 'express';
import { body } from 'express-validator';
const checkErrors = require('../middlewares/checkErrors');

router.post(
  '/register',
  [body('email').notEmpty(), body('password').notEmpty(), checkErrors],
  async function (req: Request, res: Response, next: NextFunction) {
    const { email, password } = req.body;
    const user = await User.create({ email, password });
    return res.json(user);
  },
);

router.post(
  '/login',
  [body('email').notEmpty(), body('password').notEmpty(), checkErrors],
  async function (req: Request, res: Response, next: NextFunction) {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user?.checkPassword(password)) {
      throw { message: 'Email/Password not valid.', status: 401 };
    }
    return res.json(user.loginDetails());
  },
);

module.exports = router;
