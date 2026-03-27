function uploadErrorHandler(err, _req, res, next) {
  if (!err) {
    next();
    return;
  }

  if (err.message === 'Only PDF files are allowed') {
    res.status(400).json({ success: false, message: err.message });
    return;
  }

  if (err.code === 'LIMIT_FILE_SIZE') {
    res.status(400).json({ success: false, message: 'File size must be 20MB or less' });
    return;
  }

  next(err);
}

module.exports = uploadErrorHandler;
