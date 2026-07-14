const sequelize = require('../config/database');
const Author = require('./author');
const Book = require('./book');

// Relationship
Author.hasMany(Book);
Book.belongsTo(Author);

module.exports = {
  sequelize,
  Author,
  Book
};