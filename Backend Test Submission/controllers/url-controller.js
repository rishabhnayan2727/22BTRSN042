const UrlModel = require('../models/urls');
const { validateUrl, generateShortcode } = require('./utils');

exports.createShortUrl = (req, res) => {
    const { url, validity, shortcode } = req.body;
    if (!validateUrl(url)) {
        return res.status(400).json({ error: 'Invalid URL format' });
    }
    let code = shortcode || generateShortcode();
    if (!UrlModel.isUniqueShortcode(code)) {
        return res.status(409).json({ error: 'Shortcode already exists' });
    }
    const validMinutes = validity || 30;
    const shortObj = UrlModel.create(url, code, validMinutes);

    res.status(201).json({
        shortLink: `http://localhost:3000/${code}`,
        expiry: shortObj.expiry
    });
};

exports.redirectShortUrl = (req, res) => {
    const code = req.params.shortcode;
    const urlObj = UrlModel.findByShortcode(code);
    if (!urlObj) {
        return res.status(404).json({ error: 'Short link not found' });
    }
    if (new Date() > new Date(urlObj.expiry)) {
        return res.status(410).json({ error: 'Short link expired' });
    }
    urlObj.click(code, req);
    res.redirect(urlObj.originalUrl);
};

exports.getShortUrlStats = (req, res) => {
    const code = req.params.shortcode;
    const urlObj = UrlModel.findByShortcode(code);
    if (!urlObj) {
        return res.status(404).json({ error: 'Short link not found' });
    }
    res.json({
        clicks: urlObj.clicks,
        details: urlObj.clickDetails,
        originalUrl: urlObj.originalUrl,
        created: urlObj.created,
        expiry: urlObj.expiry
    });
};