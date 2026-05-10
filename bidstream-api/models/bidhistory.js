'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BidHistory extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  BidHistory.init(
    {
      UserId: DataTypes.INTEGER,
      BidId: DataTypes.INTEGER,
      amount: DataTypes.FLOAT,
      refunded: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'BidHistory',
    },
  );
  return BidHistory;
};
