'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Bids', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      UserId: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      BidderId: {
        type: Sequelize.INTEGER,
      },
      name: {
        type: Sequelize.STRING,
      },
      currentPrice: {
        type: Sequelize.FLOAT,
        defaultValue: 1,
      },
      historyRefunded: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      endDateTime: {
        type: Sequelize.DATE,
        defaultValue: () => {
          const cDate = new Date();
          cDate.setHours(cDate.getHours() + 24);
          return cDate;
        },
      },
      status: {
        type: Sequelize.STRING,
        defaultValue: 'draft',
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Bids');
  },
};
