const express = require('express');
const app = express();
const shortUrlRouter = require('./routes/short-url');
const logger = require('../Logging Middleware/login');

app.use(express.json());
app.use(logger);

app.use('/shorturls', shortUrlRouter);

app.get('/:shortcode', require('./controllers/url-controller').redirectShortUrl);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;