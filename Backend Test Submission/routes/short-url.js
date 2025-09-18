const express = require('express');
const router = express.Router();
const urlController = require('../controllers/url-controller');

router.post('/', urlController.createShortUrl);

router.get('/:shortcode', urlController.getShortUrlStats);

module.exports = router;