import { Request, Response } from 'express';
import { ShortenerService } from '../services/shortenerService';
import { QRService } from '../services/qrService';
import {
  CreateLinkRequest,
  GenerateAndDownloadQRRequest,
  GenerateQRRequest,
  LinkResponse,
} from '../models/Link';
import { ERROR_MESSAGES } from '../constants';

const shortenerService = new ShortenerService();
const qrService = new QRService();

async function shortenLink(req: Request, res: Response): Promise<void> {
  try {
    const { url, customCode }: CreateLinkRequest = req.body;

    if (!url) {
      res.status(400).json({ error: ERROR_MESSAGES.required });
      return;
    }

    const shortenedLink = await shortenerService.createShortLink({
      url,
      customCode,
    });

    const response: LinkResponse = {
      originalUrl: shortenedLink.originalUrl,
      shortUrl: shortenedLink.shortUrl,
      qrCode: `${shortenedLink.shortUrl}/api/links/qr`,
      shortCode: shortenedLink.shortCode,
      createdAt: shortenedLink.createdAt,
    };

    res.status(201).json(response);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

async function downloadQRCode(req: Request, res: Response): Promise<void> {
  try {
    const { code } = req.params;

    const link = await shortenerService.getLinkStats(code);

    if (!link) {
      res.status(404).json({ error: ERROR_MESSAGES.not_found });
      return;
    }

    const qrBuffer = qrService.generateQRCodeBuffer(link.shortUrl);

    res.setHeader('Content-Type', 'image/png');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="qr-${code}.png"`,
    );
    res.setHeader('Content-Length', qrBuffer.length);

    res.send(qrBuffer);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

async function redirectLink(req: Request, res: Response): Promise<void> {
  try {
    const { code } = req.params;
    const originalUrl = await shortenerService.getOriginalUrl(code);

    if (!originalUrl) {
      res.status(404).json({ error: ERROR_MESSAGES.not_found });
      return;
    }

    res.redirect(originalUrl);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

async function getLinkStats(req: Request, res: Response): Promise<void> {
  try {
    const { code } = req.params;
    const stats = await shortenerService.getLinkStats(code);

    if (!stats) {
      res.status(404).json({ error: ERROR_MESSAGES.not_found });
      return;
    }

    res.json(stats);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

async function generateQRCode(req: Request, res: Response): Promise<void> {
  try {
    const { url }: GenerateQRRequest = req.body;

    if (!url) {
      res.status(400).json({ error: ERROR_MESSAGES.required });
      return;
    }

    const qrCode = qrService.generateQRCode(url);

    res.json({
      url,
      qrCode,
      format: 'base64',
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

async function generateAndDownloadQR(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { url, filename = 'qrcode' }: GenerateAndDownloadQRRequest = req.body;

    if (!url) {
      res.status(400).json({ error: 'URL es requerida' });
      return;
    }

    const qrBuffer = qrService.generateQRCodeBuffer(url);

    res.setHeader('Content-Type', 'image/png');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${filename}.png"`,
    );
    res.setHeader('Content-Length', qrBuffer.length);

    res.send(qrBuffer);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export default {
  shortenLink,
  redirectLink,
  getLinkStats,
  generateQRCode,
  downloadQRCode,
  generateAndDownloadQR,
};
