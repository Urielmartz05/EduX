import fs from 'fs';
import path from 'path';
import multer from 'multer';

const pdfsDir = path.join(process.cwd(), 'pdfs');

if (!fs.existsSync(pdfsDir)) {
    fs.mkdirSync(pdfsDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, pdfsDir);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase() || '.pdf';
        const baseName = path
            .basename(file.originalname, ext)
            .replace(/[^a-zA-Z0-9_-]/g, '_');
        cb(null, `${Date.now()}-${baseName}${ext}`);
    },
});

const fileFilter = (req, file, cb) => {
    const isPdfMime = file.mimetype === 'application/pdf';
    const isPdfExt = path.extname(file.originalname).toLowerCase() === '.pdf';

    if (isPdfMime || isPdfExt) {
        cb(null, true);
    } else {
        cb(new Error('Only PDF files are allowed'), false);
    }
};

const uploadPdf = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024,
    },
});

const handlePdfUpload = (req, res, next) => {
    uploadPdf.single('file')(req, res, (err) => {
        if (err) {
            return res.status(400).json({ message: err.message || 'Error uploading PDF' });
        }
        next();
    });
};

export { uploadPdf, handlePdfUpload, pdfsDir };
