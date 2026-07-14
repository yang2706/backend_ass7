const seedData = require('./seeders/seed');
const { getBooksByAuthor, addBook, getAllAuthors } = require('./queries/queries');

async function run() {
  await seedData();

  await getBooksByAuthor("Ronan The Best");
  await addBook(1);
  await getAllAuthors();
}

run();