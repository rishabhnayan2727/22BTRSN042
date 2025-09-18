const urls = {};

exports.create = (originalUrl, shortcode, validityMinutes) => {
    const now = new Date();
    const expiry = new Date(now.getTime() + validityMinutes * 60000).toISOString();
    urls[shortcode] = {
        originalUrl,
        shortcode,
        created: now.toISOString(),
        expiry,
        clicks: 0,
        clickDetails: []
    };
    return urls[shortcode];
};

exports.findByShortcode = (shortcode) => urls[shortcode];

exports.isUniqueShortcode = (shortcode) => !urls.hasOwnProperty(shortcode);

exports.click = (shortcode, req) => {
    if (urls[shortcode]) {
        urls[shortcode].clicks += 1;
        urls[shortcode].clickDetails.push({
            timestamp: new Date().toISOString(),
            referrer: req.get('Referrer') || null,
            geo: req.ip
        });
    }
};