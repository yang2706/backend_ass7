const { Author, Book } = require('../models');

async function getBooksByAuthor(name) {
  const author = await Author.findOne({
    where: { name },
    include: Book
  });

  console.log(author.Books);
}

async function addBook(authorId) {
  const author = await Author.findByPk(authorId);

  const book = await author.createBook({
    title: "New Book",
    publicationYear: 2026,
    pages: 220
  });

  console.log(book);
}

async function getAllAuthors() {
  const authors = await Author.findAll({
    include: Book
  });

  console.log(JSON.stringify(authors, null, 2));
}

module.exports = {
  getBooksByAuthor,
  addBook,
  getAllAuthors
};