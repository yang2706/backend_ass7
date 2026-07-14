const { sequelize, Author } = require('../models');

async function seedData() {
  await sequelize.sync({ force: true });

  const ronan = await Author.create({ name: "Ronan The Best", birthYear: 1990 });
  const kim = await Author.create({ name: "Kim Ang", birthYear: 1995 });
  const hok = await Author.create({ name: "Hok Tim", birthYear: 2015 });

  await ronan.createBook({ title: "Mastering Code", publicationYear: 2020, pages: 300 });
  await ronan.createBook({ title: "Advanced JS", publicationYear: 2022, pages: 250 });

  await kim.createBook({ title: "Learning SQL", publicationYear: 2021, pages: 200 });
  await kim.createBook({ title: "Database Design", publicationYear: 2023, pages: 350 });

  await hok.createBook({ title: "Kids Coding", publicationYear: 2024, pages: 150 });
  await hok.createBook({ title: "Fun with JavaScript", publicationYear: 2025, pages: 180 });
}

module.exports = seedData;