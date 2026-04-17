import qr from 'qr-image';
import { ERROR_MESSAGES } from '../constants';

export class QRService {
  generateQRCode(url: string): string {
    try {
      const qr_png = qr.imageSync(url, { type: 'png' });
      return qr_png.toString('base64');
    } catch (error) {
      throw new Error(ERROR_MESSAGES.error_on_qr);
    }
  }

  generateQRCodeSVG(url: string): string {
    try {
      const qr_svg = qr.imageSync(url, { type: 'svg' });
      return qr_svg.toString();
    } catch (error) {
      throw new Error(ERROR_MESSAGES.error_on_svg);
    }
  }
  generateQRCodeBuffer(url: string): Buffer<ArrayBufferLike> {
    try {
      const qrBuffer = qr.imageSync(url, {
        type: 'png',
        size: 10,
      });
      return qrBuffer as Buffer<ArrayBufferLike>;
    } catch (error) {
      throw new Error(ERROR_MESSAGES.error_on_qr);
    }
  }
}
