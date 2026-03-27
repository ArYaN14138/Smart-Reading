const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');

const uploadsRoot = path.join(__dirname, '..', '..', 'uploads', 'pdfs');
const legacyUploadsRoot = path.join(__dirname, '..', '..', '..', 'server', 'uploads', 'pdfs');

fs.mkdirSync(uploadsRoot, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsRoot);
  },
  filename: (_req, file, cb) => {
    const sanitizedOriginalName = file.originalname.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9._-]/g, '');
    const uniqueName = `${Date.now()}-${crypto.randomUUID()}-${sanitizedOriginalName}`;
    cb(null, uniqueName);
  },
});

function pdfFileFilter(_req, file, cb) {
  if (file.mimetype !== 'application/pdf') {
    cb(new Error('Only PDF files are allowed'));
    return;
  }

  cb(null, true);
}

const uploadPdf = multer({
  storage,
  fileFilter: pdfFileFilter,
  limits: {
    fileSize: 20 * 1024 * 1024,
  },
});

function buildLocalFileUrl(req, filename) {
  return `${req.protocol}://${req.get('host')}/uploads/pdfs/${filename}`;
}

module.exports = {
  uploadPdf,
  buildLocalFileUrl,
  uploadsRoot,
  legacyUploadsRoot,
};
