const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const uploadErrorHandler = require('../middleware/uploadErrorMiddleware');
const { attachPdfFilePath } = require('../middleware/pdfOwnershipMiddleware');
const { uploadPdf } = require('../services/storageService');
const {
  uploadDocument,
  getDocuments,
  getDocumentById,
  deleteDocument,
} = require('../controllers/pdfController');

const router = express.Router();

router.use(protect);

router.get('/', getDocuments);
router.get('/:id', getDocumentById);
router.post('/upload', uploadPdf.single('file'), uploadErrorHandler, uploadDocument);
router.delete('/:id', attachPdfFilePath, deleteDocument);

module.exports = router;
