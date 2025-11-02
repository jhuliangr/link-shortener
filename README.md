## URL Shortener API

An Express.js application for shortening URLs and generating QR codes.

### 📋 Description

This API allows shortening long URLs, generating QR codes for links, redirecting to original URLs, and obtaining statistics for shortened links.

### 🚀 Features

<ul>
  <li>
    URL shortening
  </li>
  <li>
    QR code generation
  </li>
  <li>
    Link redirection
  </li>
  <li>
    Link statistics
  </li>
  <li>
    Support for custom codes
  </li>
</ul>

### 📦 Installation

```bash
# Clone the repository
git clone https://github.com/jhuliangr/link-shortener.git

# Install dependencies
pnpm install

# Configure environment variables
cp .env.example .env

```

### ⚙️ Configuration

Create a **.env** file with the following variables:

```bash
PORT=3000
DATABASE_URL=your_database_connection_string
BASE_URL=http://localhost:3000
```

### 🛠️ Usage

Start the application

```bash
# Development
pnpm dev

# Production
npm start
```

## 📚 Endpoints

### 1. Shorten URL

**POST** /api/links/shorten

Shortens a URL and generates a QR code.

#### Body:

```json
{
  "url": "https://example.com/very-long-path",
  "customCode": "custom-code" // Optional
}
```

#### Response:

```json
{
  "originalUrl": "https://example.com/very-long-path",
  "shortUrl": "http://localhost:3000/api/links/r/abc123",
  "qrCode": "http://localhost:3000/api/links/abc123/qr",
  "shortCode": "abc123",
  "createdAt": "2023-01-01T00:00:00.000Z"
}
```

### 2. Redirect Link

**GET** /api/links/r/:code

Redirects to the original URL using the short code.

**Example:** GET /api/links/r/abc123

### 3. Download QR for Shortened Link

**GET** /api/links/:code/qr

Downloads the QR code of an existing shortened link.

**Example:** GET /api/links/abc123/qr

### 4. Generate and Download Custom QR

**POST** /api/links/qr/download

Generates and downloads a QR code for any URL.

#### Body:

```json
{
  "url": "https://any-url.com",
  "filename": "my-qr" // Optional, default: "qrcode"
}
```

### 5. Get Statistics

**GET** /api/links/stats/:code

Gets statistics for a shortened link.

**Example:** GET /api/links/stats/abc123

#### Response:

```json
{
  "shortCode": "abc123",
  "originalUrl": "https://example.com/very-long-path",
  "shortUrl": "http://localhost:3000/api/links/r/abc123",
  "clickCount": 15,
  "createdAt": "2023-01-01T00:00:00.000Z",
  "lastAccessed": "2023-01-15T10:30:00.000Z"
}
```