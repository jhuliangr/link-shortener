import { Router } from 'express';
import LinkController from '../controllers/linkController';

const router = Router();

router.post('/shorten', LinkController.shortenLink);

router.get('/:code/qr', LinkController.downloadQRCode);

router.post('/qr/download', LinkController.generateAndDownloadQR);

router.get('/r/:code', LinkController.redirectLink);

router.get('/stats/:code', LinkController.getLinkStats);

router.post('/qr', LinkController.generateQRCode);

export default router;