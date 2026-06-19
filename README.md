# AI Note Taking App

A secure note-sharing application built with Next.js, TypeScript, MongoDB, and JWT Authentication.

Users can create notes and generate secure shareable links with support for password protection, one-time access, time-based expiration, view tracking, and link revocation.

---

## Features

### Authentication

* User Registration
* User Login
* JWT-based Authentication
* Logout Functionality

### Notes Management

* Create Notes
* View All Notes
* View Individual Notes

### Secure Sharing

* Public Share Links
* Password Protected Share Links
* One-Time Access Links
* Time-Based Expiry Links
* View Count Tracking
* Link Revocation

### User Experience

* Responsive Navigation
* Dynamic Home Page
* Protected Routes
* Copy Share Link Button

---

## Tech Stack

### Frontend

* Next.js (App Router)
* React
* TypeScript
* Tailwind CSS
* shadcn/ui

### Backend

* Next.js API Routes
* JWT Authentication

### Database

* MongoDB Atlas
* Mongoose

### Security

* bcryptjs Password Hashing
* JWT Token Generation
* Password Protected Shared Notes

---

## Project Structure

```bash
src
│
├── app
│   ├── api
│   │   ├── auth
│   │   │   ├── login
│   │   │   └── register
│   │   │
│   │   ├── notes
│   │   │   ├── create
│   │   │   └── [id]
│   │   │
│   │   └── share
│   │       ├── create
│   │       ├── revoke
│   │       ├── verify-password
│   │       └── [token]
│   │
│   ├── login
│   ├── register
│   ├── notes
│   └── share
│
├── components
│   ├── forms
│   ├── ui
│   └── common
│
├── server
│   ├── models
│   ├── lib
│   └── utils
│
└── middleware
```

---

## Database Models

### User

```ts
{
  name: string;
  email: string;
  password: string;
}
```

### Note

```ts
{
  title: string;
  content: string;
  ownerId: ObjectId;
  isDeleted: boolean;
}
```

### Share

```ts
{
  noteId: ObjectId;
  token: string;
  shareType: string;
  accessType: string;
  passwordHash?: string;
  expiresAt?: Date;
  revoked: boolean;
  used: boolean;
  viewCount: number;
}
```

---

## Share Types

### Public Share

Anyone with the link can access the note.

### Password Protected Share

Users must enter the correct password before viewing the note.

### One-Time Access

The note can only be opened once.

### Time-Based Access

The share link expires automatically after the selected date and time.

---

## View Tracking Rules

| Action                     | View Count |
| -------------------------- | ---------- |
| Public View                | +1         |
| Successful Password Unlock | +1         |
| Wrong Password             | No Change  |
| Expired Link               | No Change  |
| Revoked Link               | No Change  |
| Invalid Token              | No Change  |

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/ai-note-app.git
```

Move into the project:

```bash
cd ai-note-app
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start development server:

```bash
npm run dev
```

Application URL:

```bash
https://ai-note-taking-mocha.vercel.app
```

---

## Production Build

Verify the application before deployment:

```bash
npm run build
```

Run production server:

```bash
npm start
```

---

## Future Improvements

* Edit Notes
* Delete Notes
* User Profile Page
* Rich Text Editor
* AI Note Summarization
* Email Sharing
* HttpOnly Cookie Authentication
* Role-Based Access Control

---

## Learning Outcomes

This project demonstrates:

* Full Stack Development
* Next.js App Router
* MongoDB Integration
* Mongoose ODM
* Authentication & Authorization
* REST API Development
* Secure Share Link Generation
* Password Hashing
* Route Protection
* TypeScript Development

---

## Author

Built by [Kuldip Mistri]

GitHub: https://github.com/Kuldip-14
