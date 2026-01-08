const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const archiver = require('archiver');
const path = require('path');

const app = express();
const port = 3000;

// Configure Multer for memory storage (process in RAM)
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit per file
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png/;
        const mimetype = filetypes.test(file.mimetype);
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        if (mimetype && extname) {
            return cb(null, true);
        }
        cb(new Error('Solo se permiten archivos JPG y PNG!'));
    }
});

app.use(express.static('public'));

app.post('/convert', upload.array('images', 20), async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).send('No se subieron archivos.');
        }

        // Create archive
        const archive = archiver('zip', {
            zlib: { level: 9 } // Maximum compression for the zip itself
        });

        // Set response headers
        res.attachment('imagenes_webp.zip');

        // Pipe archive to response
        archive.pipe(res);

        // Process each file
        for (const file of req.files) {
            const filename = path.parse(file.originalname).name;
            
            // sharp optimization: quality 90 is very high quality, almost indistinguishable from original
            const webpBuffer = await sharp(file.buffer)
                .webp({ 
                    quality: 90, 
                    effort: 6 // Max compression effort (slower but smaller file size)
                })
                .toBuffer();

            archive.append(webpBuffer, { name: `${filename}.webp` });
        }

        // Finalize archive
        await archive.finalize();

    } catch (error) {
        console.error('Error durante la conversión:', error);
        res.status(500).send('Error procesando las imágenes.');
    }
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
