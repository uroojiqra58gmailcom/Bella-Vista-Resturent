# Troubleshooting Guide

## ✅ Server Status
The development server is running on port 3000. You can access it at:
**http://localhost:3000**

## 🚀 How to Start the Website

### Option 1: Using Batch File (Recommended)
1. Double-click `start.bat` in the project folder
2. Wait for dependencies to install
3. The website will open automatically in your browser

### Option 2: Using PowerShell Script
1. Right-click on `start.ps1` and select "Run with PowerShell"
2. If you get execution policy error, run this first:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

### Option 3: Manual Commands
1. Open Command Prompt (cmd) in the project folder
2. Run: `npm install`
3. Run: `npm start`

## 🔧 Common Issues & Solutions

### Issue 1: PowerShell && Error
**Error**: `The token '&&' is not a valid statement separator`
**Solution**: Use the batch file or run commands separately

### Issue 2: Port Already in Use
**Error**: `Port 3000 is already in use`
**Solution**: 
- Kill the process: `taskkill /f /im node.exe`
- Or use a different port: `set PORT=3001 && npm start`

### Issue 3: Dependencies Not Installed
**Error**: `Module not found`
**Solution**: Run `npm install` first

### Issue 4: Browser Shows Blank Page
**Solutions**:
1. Check browser console for errors (F12)
2. Clear browser cache
3. Try a different browser
4. Check if JavaScript is enabled

### Issue 5: Styling Issues
**Error**: CSS not loading
**Solution**: 
1. Make sure Tailwind CSS is installed
2. Check if `index.css` is imported in `index.tsx`

## 🌐 Access the Website

Once the server is running, open your browser and go to:
- **http://localhost:3000**
- **http://127.0.0.1:3000**

## 📱 Testing Features

1. **Navigation**: Click menu items to scroll to sections
2. **Menu**: Filter items and add to cart
3. **Gallery**: Click images to view in modal
4. **Reservations**: Fill out the booking form
5. **Contact**: Send a test message
6. **Responsive**: Resize browser window to test mobile view

## 🆘 Still Having Issues?

1. Check the browser console (F12) for error messages
2. Make sure all files are in the correct locations
3. Try running `npm install` again
4. Restart your computer and try again

## 📞 Support

If you continue to have issues, please share:
1. The exact error message
2. Which browser you're using
3. Screenshot of the error (if any)
