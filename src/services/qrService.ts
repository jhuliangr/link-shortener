import qr from 'qr-image';
import { ERROR_MESSAGES } from '../constants';
import { HttpError } from '../errors/HttpError';

export class QRService {
  generateQRCode(url: string): string {
    try {
      const qrPng = qr.imageSync(url, { type: 'png' });
      return qrPng.toString('base64');
    } catch {
      throw HttpError.internal(ERROR_MESSAGES.qr_generation_failed);
    }
  }

  generateQRCodeSVG(url: string): string {
    try {
      const qrSvg = qr.imageSync(url, { type: 'svg' });
      return qrSvg.toString();
    } catch {
      throw HttpError.internal(ERROR_MESSAGES.qr_svg_generation_failed);
    }
  }

  generateQRCodeBuffer(url: string): Buffer {
    try {
<<<<<<< HEAD
      return qr.imageSync(url, { type: 'png', size: 10 }) as Buffer;
    } catch {
      throw HttpError.internal(ERROR_MESSAGES.qr_generation_failed);
=======
      const qrBuffer = qr.imageSync(url, {
        type: 'png',
        size: 10,
      });
      return qrBuffer as Buffer<ArrayBufferLike>;
    } catch (error) {
      throw new Error(ERROR_MESSAGES.error_on_qr);
>>>>>>> 7b7512fde78e3b1eb244c8f433721c759c1e93e6
    }
  }
}
