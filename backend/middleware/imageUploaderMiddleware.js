const multer = require('multer');
const path = require('path');
const { BlobServiceClient, StorageSharedKeyCredential, newPipeline } = require('@azure/storage-blob');

// Set up Azure Blob Storage credentials and client
const accountName = process.env.AZURE_STORAGE_ACCOUNT_NAME;
const accountKey = process.env.ACCOUNT_KEY;
const containerName = process.env.CONTAINER_NAME;

const sharedKeyCredential = new StorageSharedKeyCredential(accountName, accountKey);
const pipeline = newPipeline(sharedKeyCredential);

const blobServiceClient = new BlobServiceClient(`https://${accountName}.blob.core.windows.net`, pipeline);
const containerClient = blobServiceClient.getContainerClient(containerName);

// Set storage engine for Multer using memory storage
const storage = multer.memoryStorage();

// Initialize Multer with file size limit
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 100 * 1024, // 100KB limit
  },
}).single('image'); // Invoke single('image') outside of the middleware

// Middleware function for handling file uploads
const imageUploadMiddleware = async (req, res, next) => {
  try {
    // Use the invoked multer middleware here
    upload(req, res, (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      // File uploaded successfully
      const blobName = `${Date.now()}-${req.file.originalname}`;
      const blockBlobClient = containerClient.getBlockBlobClient(blobName);

      // Upload file to Azure Blob Storage
      blockBlobClient.upload(req.file.buffer, req.file.size);

      // File uploaded successfully
      const filePath = `${containerName}/${blobName}`;
      res.status(200).json({ message: 'File uploaded successfully', filePath });
    });
  } catch (error) {
    console.error('Error uploading file to Azure Blob Storage:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = { imageUploadMiddleware };
