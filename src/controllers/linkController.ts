import { NextFunction, Request, Response } from 'express';
import { ShortenerService } from '../services/shortenerService';
import { QRService } from '../services/qrService';
import {
  CreateLinkRequest,
  GenerateAndDownloadQRRequest,
  LinkResponse,
} from '../models/Link';
import { ERROR_MESSAGES } from '../constants';
import { HttpError } from '../errors/HttpError';

const shortenerService = new ShortenerService();
const qrService = new QRService();

async function shortenLink(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { url, customCode }: CreateLinkRequest = req.body;

    if (!url) {
      throw HttpError.badRequest(ERROR_MESSAGES.url_required);
    }

    const shortenedLink = await shortenerService.createShortLink({
      url,
      customCode,
    });

    const response: LinkResponse = {
      originalUrl: shortenedLink.originalUrl,
      shortUrl: shortenedLink.shortUrl,
      qrCode: `${shortenedLink.shortUrl.replace('/r/', '/')}/qr`,
      shortCode: shortenedLink.shortCode,
      createdAt: shortenedLink.createdAt,
    };

    res.status(201).json(response);
  } catch (error) {
    next(error);
  }
}

async function downloadQRCode(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { code } = req.params;
    const link = await shortenerService.getLinkStats(code);
    const qrBuffer = qrService.generateQRCodeBuffer(link.shortUrl);

    res.setHeader('Content-Type', 'image/png');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="qr-${code}.png"`,
    );
    res.setHeader('Content-Length', qrBuffer.length);

    res.send(qrBuffer);
  } catch (error) {
    next(error);
  }
}

async function redirectLink(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { code } = req.params;
    const originalUrl = await shortenerService.getOriginalUrl(code);
    res.redirect(originalUrl);
  } catch (error) {
    next(error);
  }
}

async function getLinkStats(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { code } = req.params;
    const stats = await shortenerService.getLinkStats(code);
    res.json(stats);
  } catch (error) {
    next(error);
  }
}

async function generateAndDownloadQR(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { url, filename = 'qrcode' }: GenerateAndDownloadQRRequest = req.body;

    if (!url) {
      throw HttpError.badRequest(ERROR_MESSAGES.url_required);
    }

    const qrBuffer = qrService.generateQRCodeBuffer(url);

    res.setHeader('Content-Type', 'image/png');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${filename}.png"`,
    );
    res.setHeader('Content-Length', qrBuffer.length);

    res.send(qrBuffer);
  } catch (error) {
    next(error);
  }
}

export default {
  shortenLink,
  redirectLink,
  getLinkStats,
  downloadQRCode,
  generateAndDownloadQR,
};
