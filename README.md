# ResQLink - Emergency Travel Safety Application

ResQLink is a comprehensive emergency travel safety application that connects travelers to safety resources, emergency contacts, and real-time alerts.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp config.template.env .env
   ```
   Edit `.env` with your actual values (see API Configuration section below).

4. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Backend will run on: http://localhost:4001

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp config.template.env .env.local
   ```
   Edit `.env.local` with your actual values.

4. **Start the frontend server:**
   ```bash
   npm run dev
   ```
   Frontend will run on: http://localhost:3000

## 🔧 API Configuration

### Required APIs and Services

#### 1. MongoDB Database
- **Local MongoDB:** `mongodb://localhost:27017/resqlink`
- **MongoDB Atlas:** `mongodb+srv://username:password@cluster.mongodb.net/resqlink`
- **Setup:** Install MongoDB locally or create a free MongoDB Atlas account

#### 2. Firebase (Authentication & Push Notifications)
- **Website:** https://firebase.google.com/
- **Setup Steps:**
  1. Create a Firebase project
  2. Enable Authentication and Cloud Messaging
  3. Generate service account key
  4. Add configuration to `.env` files

#### 3. Google Maps API (Location Services)
- **Website:** https://developers.google.com/maps
- **Required APIs:**
  - Maps JavaScript API
  - Geocoding API
  - Places API
- **Setup:** Enable APIs in Google Cloud Console and get API key

#### 4. OpenWeatherMap API (Weather Data)
- **Website:** https://openweathermap.org/api
- **Plan:** Free tier available (1000 calls/day)
- **Setup:** Sign up and get API key

#### 5. Twilio (SMS Notifications)
- **Website:** https://www.twilio.com/
- **Services:** SMS and Voice API
- **Setup:** Create account and get Account SID, Auth Token, and Phone Number

### Environment Variables Configuration

#### Backend (.env)
```env
# Server Configuration
PORT=4001
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/resqlink

# JWT Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d

# Firebase Configuration
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY_ID=your_private_key_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour_private_key_here\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=your_client_id

# External APIs
WEATHER_API_KEY=your_openweathermap_api_key
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# CORS
FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env.local)
```env
# Backend API
NEXT_PUBLIC_GRAPHQL_ENDPOINT=http://localhost:4001/graphql
NEXT_PUBLIC_GRAPHQL_WS_ENDPOINT=ws://localhost:4001/graphql

# External APIs (Public)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
NEXT_PUBLIC_WEATHER_API_KEY=your_openweathermap_api_key

# Firebase (Public)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# App Configuration
NEXT_PUBLIC_APP_NAME=ResQLink
NEXT_PUBLIC_APP_VERSION=1.0.0
```

## 🏗️ Architecture

### Backend Stack
- **Framework:** Node.js with Express
- **GraphQL:** Apollo Server Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT tokens
- **Real-time:** GraphQL Subscriptions with WebSockets

### Frontend Stack
- **Framework:** Next.js 14 with TypeScript
- **UI Library:** Radix UI with Tailwind CSS
- **GraphQL Client:** Apollo Client
- **State Management:** Apollo Client Cache
- **Real-time:** GraphQL Subscriptions

## 📱 Features

### Core Features
- **User Authentication:** Secure login/registration
- **Emergency Contacts:** Manage emergency contact list
- **Real-time Alerts:** Location-based emergency notifications
- **SOS Requests:** Emergency assistance requests
- **Safety Reports:** Community-driven safety information
- **Location Tracking:** Real-time location sharing
- **Multi-language Support:** Internationalization ready

### API Integrations
- **Weather Alerts:** Real-time weather emergency notifications
- **Maps Integration:** Interactive maps with emergency services
- **SMS Notifications:** Emergency contact notifications
- **Push Notifications:** Real-time app notifications

## 🔐 Security Features

- JWT-based authentication
- Environment variable protection
- CORS configuration
- Input validation and sanitization
- Secure password hashing with bcrypt

## 📊 GraphQL API

### Available Endpoints

#### Queries
- `me` - Get current user profile
- `activeAlerts` - Get active emergency alerts
- `nearbyUsers` - Find nearby users
- `safetyReports` - Get safety reports
- `emergencyContacts` - Get user's emergency contacts

#### Mutations
- `register` - User registration
- `login` - User authentication
- `updateLocation` - Update user location
- `createSosRequest` - Create emergency request
- `addEmergencyContact` - Add emergency contact

#### Subscriptions
- `alertCreated` - Real-time alert notifications
- `sosRequestCreated` - Real-time SOS notifications
- `userLocationUpdated` - Real-time location updates

## 🚀 Deployment

### Production Environment Variables
Make sure to update all environment variables for production:
- Use strong JWT secrets
- Configure production MongoDB URI
- Set up production Firebase project
- Use production API keys
- Enable HTTPS

### Recommended Hosting
- **Backend:** Railway, Heroku, or DigitalOcean
- **Frontend:** Vercel, Netlify, or AWS Amplify
- **Database:** MongoDB Atlas

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📝 Development

### GraphQL Playground
Access GraphQL Playground at: http://localhost:4001/graphql

### API Documentation
The GraphQL schema is self-documenting. Use the GraphQL Playground to explore available queries, mutations, and subscriptions.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the GraphQL schema in the playground

---

**Note:** This application handles sensitive emergency data. Ensure all security best practices are followed in production deployments.
