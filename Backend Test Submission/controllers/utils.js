exports.validateUrl = (url) => {
    return /^https?:\/\/.+\..+/.test(url);
};

exports.generateShortcode = () => {
    return Math.random().toString(36).substring(2, 8); // alpha-numeric, reasonable length
};