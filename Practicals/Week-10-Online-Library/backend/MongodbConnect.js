const { connectDatabase } = require('../../common/database');

module.exports = () => connectDatabase('BooksData');
