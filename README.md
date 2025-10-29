# Chemistry Lab Portal

A comprehensive web portal for managing chemistry experiments, designed for students and teachers in educational institutions.

## Features

### 🔐 User Management
- Secure authentication system with JWT tokens
- Role-based access control (Student/Teacher)
- User registration and login
- Password protection with bcrypt

### 👨‍🎓 Student Features
- **Experiment Management**: Upload experiment details with title, conditions, and observations
- **Image Upload**: Attach multiple images to experiments (up to 5 images, 5MB each)
- **Chemical Structures**: Add chemical structures using SMILES notation
- **Progress Tracking**: View submission status and teacher feedback
- **Dashboard**: Overview of all experiments with statistics

### 👨‍🏫 Teacher Features
- **Review System**: View all student submissions
- **Feedback Management**: Add detailed comments and assign marks (0-100)
- **Status Control**: Update experiment status (submitted → reviewed → graded)
- **Analytics**: View statistics and average scores
- **Student Information**: Access student details and department information

### 🗄️ Database
- MongoDB with Mongoose ODM
- User management with role-based permissions
- Experiment storage with file uploads
- Feedback and grading system

### 🎨 User Interface
- Modern, responsive design with Tailwind CSS
- Clean dashboard layouts for both roles
- Intuitive navigation and user experience
- Mobile-friendly interface

## Technology Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **Multer** for file uploads
- **bcryptjs** for password hashing
- **Express Validator** for input validation

### Frontend
- **React 18** with functional components and hooks
- **React Router** for navigation
- **React Query** for data fetching
- **React Hook Form** for form management
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **React Hot Toast** for notifications

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd chemistry-lab-portal
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install all dependencies (root, server, and client)
npm run install-all
```

### 3. Environment Setup
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chemistry-lab-portal
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# For local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env file
```

### 5. Run the Application
```bash
# Start both server and client concurrently
npm run dev

# Or start them separately:
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Usage

### For Students
1. **Register** with student role, student ID, and department
2. **Login** to access the student dashboard
3. **Create experiments** with detailed observations and conditions
4. **Upload images** to support your experiments
5. **Add chemical structures** using SMILES notation
6. **View feedback** and marks from teachers
7. **Track progress** through the dashboard

### For Teachers
1. **Register** with teacher role
2. **Login** to access the teacher dashboard
3. **Review** all student submissions
4. **Provide feedback** with comments and marks
5. **Update status** of experiments (submitted → reviewed → graded)
6. **View analytics** and student performance

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Experiments
- `POST /api/experiments` - Create experiment (Students only)
- `GET /api/experiments` - Get experiments (role-based)
- `GET /api/experiments/:id` - Get single experiment
- `PUT /api/experiments/:id/feedback` - Add feedback (Teachers only)
- `PUT /api/experiments/:id/status` - Update status (Teachers only)

## File Structure
```
chemistry-lab-portal/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # React context (Auth)
│   │   ├── pages/          # Page components
│   │   └── App.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── config/            # Database configuration
│   ├── middleware/        # Custom middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── uploads/          # File upload directory
│   └── index.js
├── package.json
└── README.md
```

## Security Features
- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation and sanitization
- File upload restrictions
- CORS configuration

## Future Enhancements
- [ ] Chemical structure visualization
- [ ] Advanced search and filtering
- [ ] Email notifications
- [ ] Export functionality (PDF reports)
- [ ] Mobile app development
- [ ] Cloud deployment
- [ ] Advanced analytics and reporting

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License
This project is licensed under the MIT License.

## Support
For support and questions, please contact the development team or create an issue in the repository.
