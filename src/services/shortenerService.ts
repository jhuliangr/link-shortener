import { nanoid } from 'nanoid';
import { ShortenedLink, CreateLinkRequest } from '../models/Link';
import { ERROR_MESSAGES } from '../constants';
import { HttpError } from '../errors/HttpError';
import { generateShortCode, isValidUrl } from '../utils';

const links = new Map<string, ShortenedLink>();

export class ShortenerService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.BASE_URL || 'http://localhost:3000';
  }

  async createShortLink(request: CreateLinkRequest): Promise<ShortenedLink> {
    const { url, customCode } = request;

    if (!isValidUrl(url)) {
      throw HttpError.badRequest(ERROR_MESSAGES.invalid_url);
    }

    const shortCode = customCode || generateShortCode();

    if (links.has(shortCode)) {
      throw HttpError.conflict(ERROR_MESSAGES.custom_code_in_use);
    }

    const shortenedLink: ShortenedLink = {
      id: nanoid(),
      originalUrl: url,
      shortCode,
      shortUrl: `${this.baseUrl}/api/links/r/${shortCode}`,
      createdAt: new Date(),
      clicks: 0,
    };

    links.set(shortCode, shortenedLink);
    return shortenedLink;
  }

  async getOriginalUrl(shortCode: string): Promise<string> {
    const link = links.get(shortCode);
    if (!link) {
      throw HttpError.notFound(ERROR_MESSAGES.not_found);
    }
    link.clicks += 1;
    return link.originalUrl;
  }

  async getLinkStats(shortCode: string): Promise<ShortenedLink> {
    const link = links.get(shortCode);
    if (!link) {
      throw HttpError.notFound(ERROR_MESSAGES.not_found);
    }
    return link;
  }
}
