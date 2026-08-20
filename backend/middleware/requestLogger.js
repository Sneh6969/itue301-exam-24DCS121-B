// Logs every incoming request as: [METHOD] [PATH] [TIMESTAMP]
function requestLogger(req, res, next) {
  const timestamp = new Date().toISOString();
  console.log(`[${req.method}] ${req.originalUrl} [${timestamp}]`);
  next();
}

module.exports = requestLogger;
