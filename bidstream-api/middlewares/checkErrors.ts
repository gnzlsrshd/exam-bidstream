import { NextFunction, Request, Response } from 'express';

const { query, validationResult } = require('express-validator');

const checkErrors = (req: Request, res: Response, next: NextFunction) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    res.status(400).json(result.array());
  } else {
    next();
  }
};

module.exports = checkErrors;
