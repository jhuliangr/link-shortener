import { nanoid } from "nanoid";
import { ShortenedLink, CreateLinkRequest } from "../models/Link";
import { ERROR_MESSAGES } from "../constants";
import { generateShortCode, isValidUrl } from "../utils";

const links = new Map<string, ShortenedLink>();

export class ShortenerService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.BASE_URL || "http://localhost:3000";
  }

  async createShortLink(request: CreateLinkRequest): Promise<ShortenedLink> {
    const { url, customCode } = request;

    if (!isValidUrl(url)) {
      throw new Error(ERROR_MESSAGES.invalid_url);
    }

    const shortCode = customCode || generateShortCode();

    if (links.has(shortCode)) {
      throw new Error(ERROR_MESSAGES.link_in_use);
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

  async getOriginalUrl(shortCode: string): Promise<string | null> {
    const link = links.get(shortCode);
    if (link) {
      link.clicks += 1;
      return link.originalUrl;
    }
    return null;
  }

  async getLinkStats(shortCode: string): Promise<ShortenedLink | null> {
    return links.get(shortCode) || null;
  }
}
