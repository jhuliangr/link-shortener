# URL Shortener API

A lightweight Express.js + TypeScript API for shortening URLs and generating QR codes.

## Description

This service turns long URLs into short, shareable codes, redirects visitors to the original destination, tracks click counts, and generates downloadable QR codes — either for an existing shortened link or for any arbitrary URL.

> **Note:** links are stored in-memory. Data is cleared when the server restarts.

## Features

- URL shortening with auto-generated or custom codes
- QR code generation (PNG download)
- Link redirection with click tracking
- Link statistics (clicks, creation date, original URL)
- URL validation and collision detection on custom codes
- Security headers via Helmet and CORS enabled

## Tech Stack

- **Runtime:** Node.js + TypeScript
- **Framework:** Express 4
- **ID generation:** nanoid
- **QR codes:** qr-image
- **URL validation:** valid-url
- **Security:** helmet, cors
- **Package manager:** pnpm

## Installation

```bash
# Clone the repository
git clone https://github.com/jhuliangr/link-shortener.git
cd link-shortener

# Install dependencies
pnpm install

# Create your local environment file
cp .env.example .env
```

## Configuration

Edit the `.env` file:

```bash
NODE_ENV=development
PORT=3000
BASE_URL=http://localhost:3000
```

| Variable   | Description                                    | Default                 |
| ---------- | ---------------------------------------------- | ----------------------- |
| `NODE_ENV` | Runtime environment                            | `development`           |
| `PORT`     | Port the HTTP server listens on                | `3000`                  |
| `BASE_URL` | Public base URL used when building short links | `http://localhost:3000` |

## Usage

```bash
# Development (hot reload)
pnpm dev

# Build for production
pnpm build

# Run the compiled output
pnpm start
```

Once running, the API is mounted under `/api/links` and a health check is available at `/health`.

## Endpoints

### Health check

**GET** `/health`

Returns `{ status: "OK" }` when the server is up.

---

### 1. Shorten a URL

**POST** `/api/links/shorten`

Creates a short link and returns the associated QR code URL.

**Body**

```json
{
  "url": "https://example.com/very-long-path",
  "customCode": "my-code"
}
```

`customCode` is optional. If omitted, a random code is generated.

**Response — `201 Created`**

```json
{
  "originalUrl": "https://example.com/very-long-path",
  "shortUrl": "http://localhost:3000/api/links/r/abc123",
  "qrCode": "http://localhost:3000/api/links/abc123/qr",
  "shortCode": "abc123",
  "createdAt": "2026-01-01T00:00:00.000Z"
}
```

**Errors**

- `400` — missing URL, invalid URL, or custom code already taken.

---

### 2. Redirect

**GET** `/api/links/r/:code`

Redirects to the original URL and increments the click counter.

**Example:** `GET /api/links/r/abc123` → `302` to the stored destination.

---

### 3. Download QR for a shortened link

**GET** `/api/links/:code/qr`

Streams the QR code for an existing short link as `image/png`.

**Example:** `GET /api/links/abc123/qr`

---

### 4. Generate and download a custom QR

**POST** `/api/links/qr/download`

Generates a QR code for any URL (does **not** create a short link).

**Body**

```json
{
  "url": "https://any-url.com",
  "filename": "my-qr"
}
```

`filename` is optional. Default: `qrcode`.

Response: PNG file download.

---

### 5. Link statistics

**GET** `/api/links/stats/:code`

Returns metadata and click count for a shortened link.

**Response**

```json
{
  "id": "V1StGXR8_Z5jdHi6B-myT",
  "originalUrl": "https://example.com/very-long-path",
  "shortCode": "abc123",
  "shortUrl": "http://localhost:3000/api/links/r/abc123",
  "createdAt": "2026-01-01T00:00:00.000Z",
  "clicks": 15
}
```

## Project Structure

```
src/
├── constants/       # Shared error messages and constants
├── controllers/     # Express request handlers
├── models/          # TypeScript interfaces
├── routes/          # Route definitions
├── services/        # Core business logic (shortening, QR)
├── utils/           # URL validation and code generation
└── main.ts          # App entry point
```

## License

MIT
