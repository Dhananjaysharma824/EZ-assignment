# Setup Instructions

## Prerequisites

- Node.js 18 or higher
- npm or yarn package manager

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Building for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will automatically detect Next.js and deploy

### Netlify

1. Push your code to GitHub
2. Import the project in Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`

## Troubleshooting

### TypeScript Errors

If you see TypeScript errors before running `npm install`, this is normal. The errors will resolve after installing dependencies.

### Port Already in Use

If port 3000 is already in use, you can change it:
```bash
npm run dev -- -p 3001
```

## Testing the API

Use the provided `postman_collection.json` file to test the API endpoint in Postman.

1. Import the collection into Postman
2. Update the request body as needed
3. Send the request to test the API

