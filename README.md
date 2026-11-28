# User Management System

A modern, responsive React application for managing user accounts with authentication, dashboard functionality, and advanced search capabilities.

## 🚀 Features

### 🔐 Authentication
- **User Registration**: Complete user registration with validation
- **User Login**: Secure login with JWT token authentication
- **Session Management**: Automatic token handling and session persistence
- **Logout Functionality**: Secure logout with session cleanup

### 📊 Dashboard Management
- **User Table**: Comprehensive user data display
- **Sorting**: Multi-column sorting (ID, Username, Email, Name, Date of Birth)
- **Search & Filter**: Real-time search across all user fields
- **User Profile Editing**: In-place user profile updates
- **Responsive Design**: Mobile-friendly interface

### 🎨 User Interface
- **Modern Design**: Clean, professional UI with gradient backgrounds
- **Toast Notifications**: Real-time feedback using react-hot-toast
- **Loading States**: Smooth loading indicators
- **Error Handling**: Graceful error management
- **Responsive Layout**: Works seamlessly on all devices

### 🔍 Advanced Features
- **Real-time Search**: Instant filtering as you type
- **Column-specific Search**: Individual search inputs for each field
- **Sort Indicators**: Visual feedback for sort direction
- **Modal Popups**: User editing in modal windows
- **Access Control**: Different permissions for own vs other user profiles

## 🛠️ Technology Stack

### Frontend
- **React 19.1.1**: Latest React with modern features
- **React Router DOM 7.7.1**: Client-side routing
- **React Hot Toast 2.5.2**: Toast notifications
- **React Icons 5.5.0**: Icon library
- **Axios 1.11.0**: HTTP client for API calls

### Styling
- **CSS3**: Custom styling with modern features
- **Flexbox & Grid**: Responsive layouts
- **CSS Animations**: Smooth transitions and hover effects
- **Gradient Backgrounds**: Modern visual design

### Development Tools
- **Create React App**: Development environment
- **ESLint**: Code linting
- **Jest**: Testing framework
- **Web Vitals**: Performance monitoring

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── LoginForm.jsx    # User login component
│   ├── RegisterForm.jsx # User registration component
│   └── UserEditForm.jsx # User editing component
├── context/             # React context providers
│   └── AuthContext.jsx  # Authentication state management
├── pages/               # Page components
│   ├── dashboard.jsx    # Main dashboard page
│   └── dashboard.css    # Dashboard styling
├── popups/              # Modal components
│   ├── SelfUserPopup.jsx # User edit modal
│   └── PopupModal.css   # Modal styling
├── services/            # API services
│   └── api.js          # Backend API integration
├── App.jsx             # Main application component
├── App.css             # Global application styles
└── main.jsx            # Application entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Backend API server running on `http://127.0.0.1:8000`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run test suite
- `npm eject` - Eject from Create React App

## 🔧 Configuration

### API Configuration
The application is configured to connect to a Django backend API. Update the base URL in `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000', // Update this URL
  timeout: 10000,
});
```

### Environment Variables
Create a `.env` file in the root directory for environment-specific configurations:

```env
REACT_APP_API_URL=http://127.0.0.1:8000
REACT_APP_ENV=development
```

## 📱 Features in Detail

### Home Page
- **Welcome Message**: Professional introduction to the system
- **Feature Overview**: Highlights key system capabilities
- **Navigation**: Easy access to all system features

### Authentication System
- **Registration Form**: Complete user registration with validation
- **Login Form**: Secure authentication with error handling
- **Session Management**: Automatic token storage and retrieval
- **Protected Routes**: Secure access to dashboard

### Dashboard Features
- **User Table**: Displays all users with sortable columns
- **Search Functionality**: Real-time search across all fields
- **Sorting**: Click column headers to sort data
- **User Editing**: Click rows to edit user profiles
- **Responsive Design**: Optimized for all screen sizes

### Search & Filter
- **Multi-field Search**: Search across ID, Username, Email, Name, and DOB
- **Real-time Results**: Instant filtering as you type
- **Toggle Visibility**: Show/hide search bars
- **Case-insensitive**: Search works regardless of case

## 🎨 Design System

### Color Scheme
- **Primary**: Purple-blue gradient (#667eea to #764ba2)
- **Secondary**: Light gray backgrounds (#f8f9fa)
- **Success**: Green (#10b981)
- **Error**: Red (#ef4444)
- **Text**: Dark gray (#333)

### Typography
- **Font Family**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Headings**: Bold, large text for hierarchy
- **Body Text**: Regular weight for readability

### Components
- **Buttons**: Gradient backgrounds with hover effects
- **Inputs**: Clean borders with focus states
- **Cards**: Rounded corners with subtle shadows
- **Modals**: Overlay with backdrop blur

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Authentication-required pages
- **Session Management**: Automatic token handling
- **Error Handling**: Graceful error management
- **Input Validation**: Client-side form validation

## 📊 API Integration

The application integrates with a Django REST API backend:

### Endpoints
- `POST /api/users` - User registration
- `POST /api/users/login` - User authentication
- `GET /api/users` - Get all users (with sorting/filtering)
- `PUT /api/users/{id}/update` - Update user profile
- `GET /api/users/me` - Get current user

### Authentication
- **Bearer Token**: JWT tokens in Authorization header
- **Automatic Refresh**: Token management in AuthContext
- **Error Handling**: 401/403 status code handling

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The build folder contains optimized static files ready for deployment on:
- Netlify
- Vercel
- AWS S3
- GitHub Pages

### Environment Configuration
Update API URLs and other environment variables for production deployment.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔄 Version History

- **v0.1.0** - Initial release with core functionality
  - User authentication
  - Dashboard with sorting and search
  - User profile management
  - Responsive design

---

**Built with ❤️ using React and modern web technologies** 