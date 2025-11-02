export interface ShortenedLink {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  createdAt: Date;
  clicks: number;
}

export interface LinkResponse {
  originalUrl: string;
  shortUrl: string;
  qrCode: string;
  shortCode: string;
  createdAt: Date;
}

export interface CreateLinkRequest {
  url: string;
  customCode?: string;
}

export interface GenerateQRRequest {
  url: string;
}

export interface GenerateAndDownloadQRRequest extends GenerateQRRequest {
  filename?: string;
}
