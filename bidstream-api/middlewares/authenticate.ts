import { NextFunction, Request, Response } from 'express';
const { User } = require('../models');

var jwt = require('jsonwebtoken');

const authenticate = async (
  req: Request & { user: typeof User },
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const { authorization } = req.headers;
  const [prefix, token] = (authorization || '').split(' ');
  if (prefix !== 'Bearer' || !token) {
    throw { message: 'Unauthorized', status: 401 };
  }

  let user;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id?: number };
    if (decoded.id) {
      user = await User.findByPk(decoded.id);
    }
  } catch {
    /* invalid or expired token */
  }

  if (!user) {
    throw { message: 'Unauthorized', status: 401 };
  }
  req.user = user;
  next();
};

export default authenticate;
