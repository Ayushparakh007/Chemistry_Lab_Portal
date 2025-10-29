# Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm run install-all
   ```

2. **Configure Environment**
   Create a `.env` file in the `server` directory with:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/chemistry-lab-portal
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

3. **Start MongoDB**
   - Local: Run `mongod` in terminal
   - Cloud: Use MongoDB Atlas and update MONGODB_URI

4. **Run Application**
   ```bash
   npm run dev
   ```

## Access Points
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Default Users
After starting, you can register new users:
- Students: Need student ID and department
- Teachers: Can access all experiments and provide feedback

## File Uploads
Images are stored in `server/uploads/` directory. Make sure this directory exists and has write permissions.
