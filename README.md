# EZ Labs Assignment - Front-End Intern

A responsive single-page web application built with Next.js 14 and Tailwind CSS, featuring a contact form with API integration.

## Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Contact form with validation
- ✅ API integration with EZ Labs backend
- ✅ Email validation
- ✅ Form submission with loading states
- ✅ Success/error message handling
- ✅ Smooth animations and transitions
- ✅ Modern UI with gradient designs

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Ready for Vercel/Netlify

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

**⚠️ IMPORTANT: If you see TypeScript errors, they are normal before installing dependencies. Run `npm install` first!**

1. Install dependencies:
```bash
npm install
```

This will install all required packages and type definitions. TypeScript errors will disappear after this step.

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Troubleshooting TypeScript Errors

If you see errors like "Cannot find module 'react'" or "JSX element implicitly has type 'any'":
- **This is normal** before running `npm install`
- Run `npm install` to install dependencies
- Restart your IDE/editor after installation
- See `INSTALL.md` for detailed troubleshooting

### Build for Production

```bash
npm run build
npm start
```

## API Integration

### Contact Form API

- **Endpoint**: `https://vernanbackend.ezlab.in/api/contact-us/`
- **Method**: POST
- **Content-Type**: application/json

### Request Body

```json
{
  "name": "Test user",
  "email": "testuser@gmail.com",
  "phone": "908765498",
  "message": "This is a message"
}
```

### Response (Success - 200)

```json
{
  "created_at": "2025-10-10T05:27:59.371578Z",
  "email": "testuser@gmail.com",
  "id": 49,
  "message": "This is a message",
  "name": "Test user",
  "phone": "908765498",
  "updated_at": "2025-10-10T05:27:59.371598Z"
}
```

## Form Validation

- All fields are required
- Email format validation
- Real-time error messages
- Form resets on successful submission

## Project Structure

```
├── app/
│   ├── components/
│   │   ├── ContactForm.tsx
│   │   ├── Header.tsx
│   │   └── Hero.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Deployment

This project is ready to be deployed on:

- **Vercel**: Connect your GitHub repository and deploy
- **Netlify**: Connect your GitHub repository and deploy
- **GitHub Pages**: Use Next.js static export

### Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

## Postman Collection

See `postman_collection.json` for API testing.

## Features Implemented

- [x] Responsive layout (mobile, tablet, desktop)
- [x] Contact form with all required fields
- [x] Front-end validation (empty fields, email format)
- [x] API integration
- [x] Success message on form submission
- [x] Loading states
- [x] Error handling
- [x] Animations and transitions
- [x] Modern UI design

## License

This project is created for the EZ Labs Front-End Intern assignment.

