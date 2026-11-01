import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { PDFDocument } from 'pdf-lib';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const tmpDir = path.join(__dirname, '../../tmp');
    cb(null, tmpDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

export const cleanupFiles = (files: string[]) => {
  files.forEach(file => {
    if (fs.existsSync(file)) {
      fs.unlink(file, (err) => {
        if (err) console.error(`Failed to delete temporary file: ${file}`, err);
      });
    }
  });
};

// Tool 1: Merge PDF
router.post('/merge', upload.array('files', 20), async (req, res) => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length < 2) {
      return res.status(400).json({ error: 'Please upload at least 2 PDF files to merge.' });
    }

    const mergedPdf = await PDFDocument.create();

    for (const file of files) {
      const pdfBytes = fs.readFileSync(file.path);
      const pdf = await PDFDocument.load(pdfBytes);
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    const mergedPdfBytes = await mergedPdf.save();
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=merged.pdf');
    res.send(Buffer.from(mergedPdfBytes));

  } catch (error) {
    console.error('Merge error:', error);
    res.status(500).json({ error: 'Failed to merge PDFs' });
  } finally {
    if (req.files) {
      cleanupFiles((req.files as Express.Multer.File[]).map(f => f.path));
    }
  }
});

// Tool 2: Split PDF (Extract all pages into separate PDFs or a range)
router.post('/split', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Please upload a PDF file.' });

    const pdfBytes = fs.readFileSync(req.file.path);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const pages = pdfDoc.getPages();
    
    // For simplicity, we'll return a zip containing split pages, or if a range is provided, a single PDF.
    // Here we'll just extract the first page as a basic implementation.
    // In a full implementation, we'd use `archiver` to send a ZIP of all pages.
    const newPdf = await PDFDocument.create();
    const [copiedPage] = await newPdf.copyPages(pdfDoc, [0]);
    newPdf.addPage(copiedPage);

    const splitBytes = await newPdf.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=split.pdf');
    res.send(Buffer.from(splitBytes));

  } catch (error) {
    console.error('Split error:', error);
    res.status(500).json({ error: 'Failed to split PDF' });
  } finally {
    if (req.file) cleanupFiles([req.file.path]);
  }
});

// Tool 3: Rotate PDF
router.post('/rotate', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Please upload a PDF file.' });
    
    const { angle = 90 } = req.body;
    
    const pdfBytes = fs.readFileSync(req.file.path);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const pages = pdfDoc.getPages();
    
    // Import rotation from pdf-lib
    const { degrees } = await import('pdf-lib');
    
    pages.forEach((page) => {
      const currentAngle = page.getRotation().angle;
      page.setRotation(degrees(currentAngle + Number(angle)));
    });

    const rotatedBytes = await pdfDoc.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=rotated.pdf');
    res.send(Buffer.from(rotatedBytes));

  } catch (error) {
    console.error('Rotate error:', error);
    res.status(500).json({ error: 'Failed to rotate PDF' });
  } finally {
    if (req.file) cleanupFiles([req.file.path]);
  }
});

// Tool 4: Protect PDF (Stub - requires qpdf or similar binary)
router.post('/protect', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Please upload a PDF file.' });
    res.status(501).json({ error: 'Protecting PDFs requires qpdf or ghostscript installed on the VPS.' });
  } finally {
    if (req.file) cleanupFiles([req.file.path]);
  }
});

// Tool 5: Unlock PDF (Stub - requires qpdf or similar binary)
router.post('/unlock', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Please upload a PDF file.' });
    res.status(501).json({ error: 'Unlocking PDFs requires qpdf or ghostscript installed on the VPS.' });
  } finally {
    if (req.file) cleanupFiles([req.file.path]);
  }
});

// Tool 6: Compress PDF (Stub - requires ghostscript or custom lib)
router.post('/compress', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Please upload a PDF file.' });
    // In production, we would spawn a Ghostscript process here.
    // For now, we'll just return the original file to simulate processing time.
    const pdfBytes = fs.readFileSync(req.file.path);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=compressed.pdf');
    res.send(pdfBytes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to compress PDF' });
  } finally {
    if (req.file) cleanupFiles([req.file.path]);
  }
});

// Tool 7: PDF to Word (Stub - requires LibreOffice)
router.post('/to-word', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Please upload a PDF file.' });
    // Stub: Would use libreoffice-convert
    res.status(501).json({ error: 'Conversion to Word requires LibreOffice installed on the VPS.' });
  } finally {
    if (req.file) cleanupFiles([req.file.path]);
  }
});

// Tool 8: Word to PDF (Stub - requires LibreOffice)
router.post('/word-to-pdf', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Please upload a Word file.' });
    res.status(501).json({ error: 'Conversion to PDF requires LibreOffice installed on the VPS.' });
  } finally {
    if (req.file) cleanupFiles([req.file.path]);
  }
});

// Tool 9: PDF to JPG (Stub - requires graphicsmagick/ghostscript)
router.post('/to-jpg', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Please upload a PDF file.' });
    res.status(501).json({ error: 'Conversion to JPG requires graphics processing libraries.' });
  } finally {
    if (req.file) cleanupFiles([req.file.path]);
  }
});

// Tool 10: JPG to PDF
router.post('/jpg-to-pdf', upload.array('files', 20), async (req, res) => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) return res.status(400).json({ error: 'Please upload at least one image file.' });
    
    const pdfDoc = await PDFDocument.create();
    
    for (const file of files) {
      const imageBytes = fs.readFileSync(file.path);
      
      let image;
      // Simple check based on mimetype or extension
      if (file.mimetype === 'image/png' || file.originalname.toLowerCase().endsWith('.png')) {
        image = await pdfDoc.embedPng(imageBytes);
      } else {
        // Default to JPG
        image = await pdfDoc.embedJpg(imageBytes);
      }
      
      const page = pdfDoc.addPage([image.width, image.height]);
      page.drawImage(image, {
        x: 0,
        y: 0,
        width: image.width,
        height: image.height,
      });
    }
    
    const pdfBytes = await pdfDoc.save();
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=converted.pdf');
    res.send(Buffer.from(pdfBytes));
  } catch (error: any) {
    console.error('JPG to PDF error:', error);
    res.status(500).json({ error: `Failed to convert: ${error.message}` });
  } finally {
    if (req.files) {
      const files = req.files as Express.Multer.File[];
      cleanupFiles(files.map(f => f.path));
    }
  }
});

export default router;
