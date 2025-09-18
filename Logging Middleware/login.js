module.exports = (req, res, next) => {
    const logEntry = {
        method: req.method,
        url: req.originalUrl,
        body: req.body,
        timestamp: new Date().toISOString()
    };
    
    console.log(JSON.stringify(logEntry));
    next();
};