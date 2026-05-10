'use strict';
const { Op } = require('sequelize');
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Bid extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Bid.belongsTo(models.User);
      Bid.belongsTo(models.User, { as: 'Bidder', foreignKey: 'BidderId' });
      Bid.hasMany(models.BidHistory);
    }
  }
  Bid.init(
    {
      UserId: {
        type: DataTypes.INTEGER,
      },
      BidderId: {
        type: DataTypes.INTEGER,
      },
      name: DataTypes.STRING,
      historyRefunded: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      currentPrice: { type: DataTypes.FLOAT, defaultValue: 1 },
      endDateTime: {
        type: DataTypes.DATE,
        defaultValue: () => {
          const cDate = new Date();
          cDate.setHours(cDate.getHours() + 24);
          return cDate;
        },
      },
      status: {
        type: DataTypes.ENUM(['draft', 'published']),
        defaultValue: 'draft',
      },
    },
    {
      sequelize,
      modelName: 'Bid',
    },
  );

  Bid.refundIfCompleted = async function () {
    const { User } = sequelize.models;
    const bidList = await this.findAll({
      include: [{ model: sequelize.models.BidHistory }],
      where: {
        endDateTime: {
          [Op.lt]: new Date(),
        },
        historyRefunded: false,
      },
    });
    for (let x = 0; x < bidList.length; x++) {
      const transaction = await sequelize.transaction();
      try {
        const bid = bidList[x];
        const bidHistories = [...bid.BidHistories];
        bidHistories.pop();
        for (let y = 0; y < bidHistories.length; y++) {
          const bidHistory = bidHistories[y];
          const user = await User.findByPk(bidHistory.UserId, { transaction });
          user.balance = user.balance + bidHistory.amount;
          await user.save({ transaction });
          bidHistory.refunded = true;
          await bidHistory.save({ transaction });
        }
        bid.historyRefunded = true;
        await bid.save({ transaction });
        await transaction.commit();
      } catch (err) {
        await transaction.rollback();
      }
    }
  };

  return Bid;
};
