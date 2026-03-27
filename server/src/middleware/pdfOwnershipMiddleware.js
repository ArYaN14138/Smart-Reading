const fs = require('fs');
const path = require('path');
const PdfDocument = require('../models/PdfDocument');
const asyncHandler = require('../utils/asyncHandler');
const { uploadsRoot, legacyUploadsRoot } = require('../services/storageService');

const attachPdfFilePath = asyncHandler(async (req, _res, next) => {
  const document = await PdfDocument.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (document) {
    const primaryPath = path.join(uploadsRoot, document.storageKey);
    const legacyPath = path.join(legacyUploadsRoot, document.storageKey);

    req.fileStoragePath = primaryPath;

    if (!fs.existsSync(primaryPath) && fs.existsSync(legacyPath)) {
      req.fileStoragePath = legacyPath;
    }
  }

  next();
});

module.exports = { attachPdfFilePath };
