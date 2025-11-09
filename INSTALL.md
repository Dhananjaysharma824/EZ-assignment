# Installation Guide - Fixing TypeScript Errors

## Why You're Seeing Errors

The TypeScript errors you're seeing (like "Cannot find module 'react'") are **normal and expected** before installing dependencies. These errors will automatically disappear once you install the required packages.

## Quick Fix

Run these commands in your terminal:

```bash
npm install
```

This will install all dependencies including:
- React and React DOM
- Next.js
- TypeScript
- Tailwind CSS
- All type definitions

## After Installation

Once `npm install` completes:

1. **TypeScript errors will disappear** - All type definitions will be available
2. **Run the dev server**:
   ```bash
   npm run dev
   ```
3. **Open your browser** at `http://localhost:3000`

## If You Still See Errors After Installation

1. **Restart your IDE/Editor** - Sometimes the TypeScript server needs a restart
2. **Delete node_modules and reinstall**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```
3. **Check Node.js version** - Make sure you have Node.js 18 or higher:
   ```bash
   node --version
   ```

## Common Issues

### PowerShell Execution Policy Error

If you see an error about execution policy in PowerShell, run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then try `npm install` again.

### Port Already in Use

If port 3000 is busy:
```bash
npm run dev -- -p 3001
```

## Need Help?

- Check the `SETUP.md` file for detailed setup instructions
- Check the `README.md` for project overview
- Verify all files are in the correct location

## Summary

**The code is correct!** The errors are just TypeScript complaining because React types aren't installed yet. Run `npm install` and everything will work.

