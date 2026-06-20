# AI Note Taking Application

## Overview

A secure note-sharing platform built with Next.js, TypeScript, MongoDB, and JWT Authentication.

Users can create notes and share them using:

* Public links
* Password-protected links
* One-time access links
* Time-based expiration links

The application also supports view tracking and share link revocation.

---

# Tech Stack

## Frontend

* Next.js (App Router)
* React
* TypeScript
* Tailwind CSS
* shadcn/ui

## Backend

* Next.js API Routes
* JWT Authentication

## Database

* MongoDB Atlas
* Mongoose ODM

## Security

* bcryptjs
* JWT
* Secure random share tokens (nanoid)

---

# Setup Instructions

## Clone Repository

```bash
git clone <repository-url>
cd ai-note-taking
```

## Install Dependencies

```bash
npm install
```

## Environment Variables

Create `.env.local`

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

For production:

```env
NEXT_PUBLIC_APP_URL=https://ai-note-taking-mocha.vercel.app
```

## Run Development Server

```bash
npm run dev
```

## Production Build

```bash
npm run build
npm start
```

---

# Database Schema

## User

```ts
{
  _id: ObjectId,
  name: string,
  email: string,
  password: string
}
```

## Note

```ts
{
  _id: ObjectId,
  title: string,
  content: string,
  ownerId: ObjectId,
  isDeleted: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Share

```ts
{
  _id: ObjectId,
  noteId: ObjectId,
  token: string,

  shareType:
    "ONE_TIME" |
    "TIME_BASED",

  accessType:
    "PUBLIC" |
    "PASSWORD",

  passwordHash?: string,

  expiresAt?: Date,

  revoked: boolean,

  used: boolean,

  viewCount: number,

  createdAt: Date
}
```

---

# Share Link Flow

## Step 1

User opens a note.

## Step 2

User selects:

* Share Type

  * One-Time
  * Time-Based

* Access Type

  * Public
  * Password Protected

## Step 3

Backend generates:

```ts
const token = nanoid(16);
```

Example:

```text
https://app.com/share/cSpR_Gb8qp9fT_Ja
```

## Step 4

Share document is stored in MongoDB.

## Step 5

Recipient opens the share link.

Backend validates:

* Token exists
* Not revoked
* Not expired
* Not already used (for one-time links)
* Password valid (if protected)

## Step 6

Note is displayed and view count updated.

---

# Password / Key Generation Logic

Password-protected shares use bcrypt hashing.

Example:

```ts
const passwordHash =
  await bcrypt.hash(
    password,
    10
  );
```

Stored value:

```text
$2a$10$...
```

Original password is never stored.

Verification:

```ts
bcrypt.compare(
  enteredPassword,
  passwordHash
);
```

---

# Expiry Logic

Applicable only for:

```text
TIME_BASED
```

shares.

During access:

```ts
if (
  share.expiresAt &&
  new Date() >
    share.expiresAt
)
{
  denyAccess();
}
```

Expired links cannot be used.

---

# Invalidate / Revoke Logic

Users can revoke links manually.

API:

```text
POST /api/share/revoke
```

Implementation:

```ts
await Share.findByIdAndUpdate(
  shareId,
  {
    revoked: true
  }
);
```

Validation:

```ts
if (share.revoked)
{
  denyAccess();
}
```

Revoked links immediately become unusable.

---

# View Count Logic

View count is incremented only for successful access.

Increment conditions:

✅ Public note opened

✅ Password verified successfully

Not incremented:

❌ Wrong password

❌ Revoked link

❌ Expired link

❌ Invalid token

Implementation:

```ts
await Share.findByIdAndUpdate(
  share._id,
  {
    $inc: {
      viewCount: 1
    }
  }
);
```

---

# Race Condition Handling

## Current Implementation

The project validates:

```ts
share.used === false
```

before marking:

```ts
used = true
```

This is acceptable for a portfolio project but may allow a race condition under extreme concurrency.

## Production Approach

Use an atomic MongoDB update:

```ts
const share =
await Share.findOneAndUpdate(
{
  token,
  used: false
},
{
  used: true,
  $inc: {
    viewCount: 1
  }
},
{
  new: true
}
);
```

MongoDB guarantees only one request succeeds.

This prevents two users from consuming the same one-time link simultaneously.

---

# Architecture Decisions

## Why MongoDB?

* Flexible schema
* Fast development
* Easy integration with Next.js

## Why JWT?

* Stateless authentication
* Scalable across multiple servers

## Why bcrypt?

* Industry-standard password hashing
* Salted hashes
* Resistant to rainbow table attacks

---

# Security Considerations

Implemented:

* Password hashing
* Tokenized share URLs
* Link expiration
* Link revocation
* One-time access
* Access validation

Future improvements:

* Rate limiting
* IP throttling
* HttpOnly cookie authentication
* CAPTCHA for repeated failures

---

# Questions & Answers

## How do you prevent two users from using a one-time link at the same time?

Current implementation checks `used` before access.

For production, an atomic MongoDB `findOneAndUpdate()` operation should be used so only one request can successfully consume the link.

---

## How do you update view count safely?

MongoDB atomic increment operator:

```ts
$inc: {
  viewCount: 1
}
```

ensures concurrent updates do not overwrite each other.

---

## How would this work if 1 million people opened the link?

The application would be horizontally scalable by:

* Running multiple Next.js instances
* Using MongoDB Atlas clustering
* Caching frequently accessed data
* Using CDN edge caching
* Using a load balancer

The database remains the source of truth for share validation and view counts.

---

## How would you prevent brute-force attempts on password-protected links?

Recommended production protections:

* Rate limiting
* IP-based throttling
* Temporary account lockouts
* CAPTCHA after repeated failures
* Request logging and monitoring

Example:

```text
5 failed attempts
↓
Block requests for 15 minutes
```

This significantly reduces password-guessing attacks.
