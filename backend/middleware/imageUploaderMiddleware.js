const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Set storage engine for Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '..', 'public', 'uploads');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const fileName = path.basename(file.originalname, ext);
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${fileName}-${uniqueSuffix}${ext}`);
  },
});

// Initialize Multer with file size limit
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 100 * 1024, // 100KB limit
  },
});

// Middleware function for handling file uploads
const imageUploadMiddleware = (req, res, next) => {
  upload.single('image')(req, res, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // File uploaded successfully
    const filePath = req.file ? req.file.path.replace(path.join(__dirname, '..', 'public'), '') : null;
    res.status(200).json({ message: 'File uploaded successfully', filePath });
  });
};

module.exports = {imageUploadMiddleware};
