# ✂️ SalonBook — Men's Salon & Barbershop Booking Platform

A responsive salon appointment booking platform built with **Next.js App Router, TypeScript, Tailwind CSS, Better Auth, MongoDB, Stripe** and a separate **Express.js** server.

SalonBook lets customers browse grooming services, request an appointment for a date and time slot, and pay online once the salon confirms. Admins manage services, review and confirm appointments, manage customers and track every payment from their own dashboard.

---

## 🌐 Live Demo

🔗 **Live Website:** https://salonbook-alpha.vercel.app

🔗 **Client Repository:** https://github.com/Sadekul21/salonbook

🔗 **Server Repository:** https://github.com/Sadekul21/salonbook-server

---

## 📸 Project Preview

![SalonBook home page](public/images/preview.png)

---

## 📖 About the Project

SalonBook has two sides — **customers** who want a grooming service and the **salon admin** who runs the shop.

Customers can explore services by category, search by name and sort by price, then open a service to see its details and send an appointment request with a date, a time slot and an optional message. Every request is saved as **Pending** and **Unpaid**. Once the admin confirms it, the customer can pay through **Stripe Checkout**. The appointment is marked as **Paid** only after Stripe sends a verified webhook to the server.

Admins can add services with an uploaded photo, update or deactivate them, confirm or cancel appointments, block or unblock customers and view all transactions.

The frontend is built with Next.js and the backend is a separate Express.js REST API. Both share the same MongoDB database and are deployed on Vercel.

I built this project as part of my full-stack learning journey, focusing on role-based dashboards, Better Auth, JWT-protected APIs, server-side authorization, Stripe payments with webhooks, image uploads and responsive design.

---

## ✨ Features

### Public

- 🏠 **Salon-Themed Home Page** — Hero banner with a salon background, service categories, featured services, why choose us, how booking works, barber team, gallery and customer reviews.
- ⭐ **Featured Services** — Six active services loaded from the database.
- 🔎 **Search, Filter & Sort** — Search services by name, filter by category and sort by price.
- 🔐 **Authentication** — Email and password sign up / sign in with password rules, plus Google sign in.

### Customer

- 🧾 **Service Details** — Image, category, description, price and duration on a protected page.
- 📅 **Appointment Requests** — Pick a date and a time slot and add an optional message. Already booked slots are disabled.
- 🚫 **No Duplicate Bookings** — The same time slot can't be booked twice while an appointment is still active.
- 📋 **My Appointments** — Status and payment badges, a details modal and a cancel option for pending requests.
- 💳 **Stripe Payments** — Pay Now for confirmed appointments, with payment success and cancel pages.
- 🧾 **Payment History** — Amount, currency, Stripe reference and status for every payment.
- 👤 **Profile** — Update name, phone and photo (ImgBB upload or image URL).

### Admin

- 📊 **Overview** — Customers, active services, appointment requests, pending, confirmed and successful payments.
- ✂️ **Manage Services** — Add and edit services with image upload, activate or deactivate, and delete.
- 🗓️ **Manage Appointments** — View details, confirm pending requests and cancel pending or confirmed ones.
- 👥 **Manage Users** — View customer details, block and unblock accounts.
- 💰 **Transactions** — Read-only list of all payments.

### Experience

- 🛡️ **Role-Based Routes** — Customer and admin dashboards are protected, and refreshing a private page keeps you signed in.
- ⛔ **Blocked Users** — Blocked accounts are sent to a blocked page and can't book, pay or use the dashboard.
- 🔔 **Toast Notifications** — Clear success and error messages.
- ⏳ **Loading Skeletons** — Placeholders while services and dashboard data load.
- 📭 **Empty & Error States** — Helpful messages when there's no data or a request fails.
- 🚫 **Custom 404 Page** — With links back home and to the services page.
- 📱 **Responsive Design** — Works on mobile, tablet and desktop.

---

## 🏆 Security Highlights

**1. JWT + server-side role checks** — After sign in, the client issues a short-lived JWT. The Express server verifies it on every protected route and reads the user's **role and blocked status from MongoDB**, never from the request.

**2. No admin through sign up** — `role` and `isBlocked` are locked fields in Better Auth, so every new account is a customer.

**3. Verified payments** — The success page only reads the status. An appointment becomes Paid only when the server receives a Stripe webhook with a valid signature, and transactions can't be edited.

**4. Secrets stay private** — All keys live in environment variables. The ImgBB key and Stripe secret are used only on the server side.

---

## 🗺️ Main Pages

| Route | Page | Access |
|---|---|---|
| `/` | Home | Public |
| `/services` | Browse services | Public |
| `/sign-in` · `/sign-up` | Sign in and registration | Public |
| `/services/[id]` | Service details and booking | Signed in |
| `/payment/success` · `/payment/cancel` | Payment result | Customer |
| `/dashboard/customer` | Customer overview | Customer |
| `/dashboard/customer/appointments` | My appointments | Customer |
| `/dashboard/customer/payments` | Payment history | Customer |
| `/dashboard/customer/profile` | My profile | Customer |
| `/dashboard/admin` | Admin overview | Admin |
| `/dashboard/admin/services` | Manage services | Admin |
| `/dashboard/admin/services/new` | Add service | Admin |
| `/dashboard/admin/services/[id]/edit` | Edit service | Admin |
| `/dashboard/admin/appointments` | Manage appointments | Admin |
| `/dashboard/admin/users` | Manage users | Admin |
| `/dashboard/admin/transactions` | Transactions | Admin |
| `/dashboard/admin/profile` | My profile | Admin |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| ▲ Next.js 16 | Main framework and App Router |
| ⚛️ React 19 | UI components |
| 🔷 TypeScript | Type-safe development |
| 🎨 Tailwind CSS 4 | Styling and responsive design |
| 🔐 Better Auth | Authentication and sessions |
| 🌐 Google OAuth | Google sign in |
| 🍃 MongoDB | Users, services, appointments and transactions |
| 🚂 Express.js | Backend REST API |
| 🍪 JSON Web Token | Protecting private API routes |
| 💳 Stripe | Checkout and verified webhooks |
| 🖼️ ImgBB | Image hosting for service and profile photos |
| 🔔 React Hot Toast | Toast notifications |
| 🎯 Lucide React · React Icons | Icons |
| 🚀 Vercel | Deployment |
| 🐙 Git & GitHub | Version control |

---

## ⚙️ Installation

### Prerequisites

- Node.js 20 or later
- A MongoDB Atlas database
- The [SalonBook server](https://github.com/Sadekul21/salonbook-server) running locally on port 5000

### 1. Clone the repository

```bash
git clone https://github.com/Sadekul21/salonbook.git
cd salonbook
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add environment variables

Create a `.env` file in the project root and add these variables:

```env
NEXT_PUBLIC_API_URL=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
MONGODB_URI=
DB_NAME=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
JWT_SECRET=
IMGBB_API_KEY=
```

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | URL of the Express server |
| `BETTER_AUTH_SECRET` | Secret used by Better Auth to sign sessions |
| `BETTER_AUTH_URL` | URL of this client app |
| `MONGODB_URI` | MongoDB connection string |
| `DB_NAME` | Database name |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `JWT_SECRET` | Secret for API tokens — must match the server |
| `IMGBB_API_KEY` | ImgBB key for image uploads (server side only) |

For Google sign in, add this redirect URI in Google Cloud Console:

```
http://localhost:3000/api/auth/callback/google
```

> Never commit the `.env` file or share real credentials publicly.

---

## 💻 Run Locally

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

Create a production build:

```bash
npm run build
npm start
```

To test payments, use the Stripe test card `4242 4242 4242 4242` with any future date and any CVC.

---

## 📚 What I Practiced

- Next.js App Router, route groups, layouts and dynamic routes
- Server Components and Client Components
- TypeScript types for API data
- Connecting a Next.js client with a separate Express API
- Better Auth with the MongoDB adapter, email/password and Google sign in
- Issuing JWTs on the client and verifying them on the server
- Role-based dashboards and server-side route protection
- MongoDB queries and aggregations for search, filters, sorting and stats
- Preventing duplicate time-slot bookings
- Stripe Checkout and verifying webhook signatures
- Image uploads to ImgBB through a server route
- Reusable components, modals, loading skeletons, empty states and toasts
- Responsive design with Tailwind CSS
- Environment variables and deployment on Vercel

---

## 👨‍💻 Author

**Md Sadekul Islam**
Computer Science Student | Full-Stack Web Developer

Currently focused on building practical projects and improving my skills in JavaScript, TypeScript, React, Next.js, Node.js, Express, APIs, authentication, databases and modern web development.

GitHub: https://github.com/Sadekul21

⭐ If you found this project interesting, feel free to explore the repository and visit the live application.
