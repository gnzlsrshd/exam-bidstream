import { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';

var express = require('express');
var router = express.Router();
const { body } = require('express-validator');

const { Bid, User, BidHistory, sequelize } = require('../models');
const checkErrors = require('../middlewares/checkErrors');
const { sendMessage } = require('../socket.io');

router.get(
  '/bids',
  async (
    req: Request & { user: typeof User },
    res: Response,
    next: NextFunction,
  ) => {
    const statusWhere: any = {};

    if (req.query.status === 'ongoing') {
      statusWhere.endDateTime = {
        [Op.gt]: new Date(),
      };
    }
    if (req.query.status === 'completed') {
      statusWhere.endDateTime = {
        [Op.lt]: new Date(),
      };
    }
    const bids = await Bid.findAll({
      where: {
        ...statusWhere,
        [Op.or]: [
          {
            status: 'published',
          },
          {
            status: 'draft',
            UserId: req.user.id,
          },
        ],
      },
      order: [['endDateTime', 'ASC']],
    });
    res.json(bids);
  },
);

const formValidator = [
  body('name').notEmpty(),
  body('currentPrice')
    .notEmpty()
    .trim()
    .isNumeric()
    .withMessage('Only Decimals allowed'),
  body('endDateTime')
    .notEmpty()
    .isISO8601()
    .toDate()
    .withMessage('Invalid endDateTime received'),
];

router.post(
  '/bids',
  [...formValidator, checkErrors],
  async (
    req: Request & { user: typeof User },
    res: Response,
    next: NextFunction,
  ) => {
    const { name, currentPrice, endDateTime } = req.body;
    const bid = await Bid.create({
      name,
      currentPrice,
      endDateTime,
      UserId: req.user.id,
    });
    res.json(bid);
  },
);

router.get(
  '/bids/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    const bid = await Bid.findByPk(req.params.id);
    if (!bid) {
      throw { message: 'data not found.', status: 404 };
    }
    res.json(bid);
  },
);

router.put(
  '/bids/:id',
  [...formValidator.map((e) => e.optional({ checkFalsy: true })), checkErrors],
  async (
    req: Request & { user: typeof User },
    res: Response,
    next: NextFunction,
  ) => {
    const { name, currentPrice, endDateTime, status } = req.body;
    let bid = await Bid.findOne({
      where: {
        id: req.params.id,
        UserId: req.user.id,
      },
    });
    if (!bid) {
      throw { message: 'data not found.', status: 404 };
    }
    if (name !== undefined) bid.name = name;
    if (currentPrice !== undefined) bid.currentPrice = currentPrice;
    if (endDateTime !== undefined) bid.endDateTime = endDateTime;
    if (status !== undefined) bid.status = status;
    await bid.save();
    bid = await Bid.findByPk(bid.id);
    sendMessage('update-bid', bid);
    res.json(bid);
  },
);

router.delete(
  '/bids/:id',
  async (
    req: Request & { user: typeof User },
    res: Response,
    next: NextFunction,
  ) => {
    let bid = await Bid.findOne({
      where: {
        id: req.params.id,
        UserId: req.user.id,
      },
    });
    if (!bid) {
      throw { message: 'data not found.', status: 404 };
    }
    await bid.destroy();
    sendMessage('delete-bid', bid);
    res.json();
  },
);

router.post(
  '/bid/offer/:id',
  [
    body('amount')
      .notEmpty()
      .trim()
      .isNumeric()
      .withMessage('Only Decimals allowed'),
    checkErrors,
  ],
  async (req: Request & { user: typeof User }, res: Response) => {
    const { amount: amountString } = req.body;
    const amount: number = Number.parseFloat(
      Number.parseFloat(amountString).toFixed(2),
    );
    const bid = await Bid.findByPk(req.params.id);
    if (amount <= 0) {
      throw { message: 'Amount not valid', status: 400 };
    }
    if (!bid) {
      throw { message: 'data not found.', status: 404 };
    }
    if (bid.UserId === req.user.id) {
      throw { message: 'You cannot bid on your own item', status: 400 };
    }
    const transaction = await sequelize.transaction();
    try {
      const user = await User.findByPk(req.user.id);
      if (user.balance < amount) {
        throw { message: 'Insufficient balance.', status: 400 };
      }
      if (bid.currentPrice >= amount) {
        throw {
          message: `Offer price is not valid. should be above ${bid.currentPrice}$.`,
          status: 400,
        };
      }
      bid.currentPrice = amount;
      bid.BidderId = user.id;
      const bidHistory = await BidHistory.create(
        {
          UserId: user.id,
          BidId: bid.id,
          amount,
        },
        { transaction },
      );
      await bid.save({ transaction });
      user.balance = Number.parseFloat((user.balance - amount).toFixed(2));
      await user.save({ transaction });
      await transaction.commit();
      res.json({ bidHistory, bid, user });
      sendMessage('update-bid', bid);
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  },
);

router.put(
  '/user/me',
  [
    body('password').optional({ checkFalsy: true }),
    body('balance')
      .notEmpty()
      .trim()
      .isNumeric()
      .withMessage('Only Decimals allowed')
      .optional({ checkFalsy: true }),
    checkErrors,
  ],
  async function (
    req: Request & { user: typeof User },
    res: Response,
    next: NextFunction,
  ) {
    const { password, balance } = req.body;
    let user = await User.findByPk(req.user.id);
    if (password) {
      user.password = password;
    }
    if (balance) {
      user.balance = balance;
    }
    await user.save();
    user = await User.findByPk(req.user.id);
    return res.json(user);
  },
);

router.get(
  '/user/me',
  async function (
    req: Request & { user: typeof User },
    res: Response,
    next: NextFunction,
  ) {
    let user = await User.findByPk(req.user.id);
    return res.json(user);
  },
);

module.exports = router;
