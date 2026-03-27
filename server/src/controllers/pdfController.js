const fs = require('fs');
const PdfDocument = require('../models/PdfDocument');
const asyncHandler = require('../utils/asyncHandler');
const { buildLocalFileUrl } = require('../services/storageService');

function serializeDocument(req, document) {
  const plainDocument = document.toObject ? document.toObject() : document;

  return {
    ...plainDocument,
    fileUrl: buildLocalFileUrl(req, plainDocument.storageKey),
  };
}

const uploadDocument = asyncHandler(async (req, res) => {
  if (!req.file) {
    const error = new Error('PDF file is required');
    error.statusCode = 400;
    throw error;
  }

  const document = await PdfDocument.create({
    owner: req.user._id,
    title: req.body.title?.trim() || req.file.originalname.replace(/\.pdf$/i, ''),
    originalName: req.file.originalname,
    storageKey: req.file.filename,
    fileUrl: buildLocalFileUrl(req, req.file.filename),
    mimeType: req.file.mimetype,
    size: req.file.size,
  });

  res.status(201).json({
    success: true,
    document: serializeDocument(req, document),
  });
});

const getDocuments = asyncHandler(async (req, res) => {
  const documents = await PdfDocument.find({ owner: req.user._id }).sort({ updatedAt: -1 });

  res.json({
    success: true,
    documents: documents.map((document) => serializeDocument(req, document)),
  });
});

const getDocumentById = asyncHandler(async (req, res) => {
  const document = await PdfDocument.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!document) {
    const error = new Error('PDF not found');
    error.statusCode = 404;
    throw error;
  }

  document.lastOpenedAt = new Date();
  await document.save();

  res.json({
    success: true,
    document: serializeDocument(req, document),
  });
});

const deleteDocument = asyncHandler(async (req, res) => {
  const document = await PdfDocument.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!document) {
    const error = new Error('PDF not found');
    error.statusCode = 404;
    throw error;
  }

  const absoluteFilePath = req.fileStoragePath;

  await document.deleteOne();

  if (absoluteFilePath && fs.existsSync(absoluteFilePath)) {
    fs.unlinkSync(absoluteFilePath);
  }

  res.json({
    success: true,
    message: 'PDF deleted successfully',
  });
});

module.exports = {
  uploadDocument,
  getDocuments,
  getDocumentById,
  deleteDocument,
};
