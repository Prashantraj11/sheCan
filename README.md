# She Can Foundation - Intern Portal

A full-stack web application for managing fundraising interns and tracking donations for the She Can Foundation. This platform empowers interns to track their fundraising progress and helps the foundation manage their empowerment initiatives.

## Features

### Core Functionality
- **User Authentication**: Login/Signup system for interns
- **Dashboard**: Personal dashboard with fundraising statistics
- **Donation Tracking**: Record and track donations with donor information
- **Leaderboard**: View top-performing interns
- **Rewards System**: Achievement badges based on fundraising milestones
- **Impact Metrics**: Visual representation of real-world impact

### User Interface
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Professional Styling**: She Can Foundation purple/pink theme
- **Intuitive Navigation**: Easy-to-use interface for all users
- **Real-time Updates**: Live data updates without page refresh

## Technology Stack

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **JSON File Database**: Lightweight data storage
- **CORS**: Cross-origin resource sharing
- **fs-extra**: Enhanced file system operations

### Frontend
- **React**: User interface library
- **React Router**: Client-side routing
- **CSS3**: Custom styling with gradients and animations
- **Fetch API**: HTTP client for API communication

## Installation

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd intern-portal
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install

   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Return to root directory**
   ```bash
   cd ..
   ```

## Running the Application

### Development Mode

1. **Start the backend server**
   ```bash
   cd server
   node index.js
   ```
   Server will run on `http://localhost:5000`

2. **Start the frontend (in a new terminal)**
   ```bash
   cd client
   npm start
   ```
   Frontend will run on `http://localhost:3000`

### Alternative: Run both simultaneously
```bash
# From root directory
npm run dev
```

## Project Structure

```
intern-portal/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service layer
│   │   └── App.js         # Main application component
│   └── package.json
├── server/                # Node.js backend
│   ├── data/             # JSON database files
│   │   ├── interns.json  # Intern data
│   │   └── donations.json # Donation records
│   ├── index.js          # Main server file
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

### Intern Management
- `GET /api/intern/:id` - Get intern details
- `GET /api/leaderboard` - Get fundraising leaderboard

### Donation Management
- `POST /api/donation` - Record new donation
- `GET /api/health` - Server health check

## Database Schema

### Intern Object
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "referralCode": "johndoe2025",
  "totalDonations": 15000,
  "joinDate": "2025-01-01",
  "rewards": [
    {
      "name": "Welcome Badge",
      "unlocked": true,
      "description": "Joined the program"
    }
  ]
}
```

### Donation Object
```json
{
  "id": 1,
  "internId": 1,
  "amount": 5000,
  "date": "2025-01-15",
  "donor": "Anonymous"
}
```

## Features in Detail

### Dashboard
- Personal welcome message
- Total donations raised
- Referral code for sharing
- Achievement badges
- Impact metrics calculation
- Donation recording form

### Leaderboard
- Ranked list of all interns
- Total donations per intern
- Referral codes display
- Real-time updates

### Rewards System
- **Welcome Badge**: Automatically unlocked on signup
- **First Donation**: Unlocked after receiving first donation
- **Top Performer**: Unlocked at Rs.10,000 raised
- **Team Leader**: Unlocked at Rs.50,000 raised

### Impact Metrics
- **Skills Training**: 1 woman per Rs.500 raised
- **Education**: 1 month per Rs.1,000 raised
- **Healthcare**: 1 woman per Rs.750 raised

## Responsive Design

The application is fully responsive with breakpoints:
- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## Security Features

- Input validation on all forms
- Error handling for API requests
- CORS configuration
- Data sanitization

## Testing

### Manual Testing
1. User registration and login
2. Dashboard functionality
3. Donation recording
4. Leaderboard updates
5. Responsive design across devices

### API Testing
Use tools like Postman or curl to test API endpoints:
```bash
# Health check
curl http://localhost:5000/api/health

# Get leaderboard
curl http://localhost:5000/api/leaderboard
```

## Deployment

### Production Considerations
1. **Environment Variables**: Set production API URLs
2. **Database**: Consider migrating to a proper database (MongoDB, PostgreSQL)
3. **Security**: Implement proper authentication and authorization
4. **HTTPS**: Enable SSL certificates
5. **Performance**: Implement caching and optimization

### Build for Production
```bash
cd client
npm run build
```

### Frontend (Vercel)
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Backend (Render)
1. Push to GitHub
2. Create new web service on Render
3. Connect repository
4. Deploy

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For technical support or questions:
- Check the API health endpoint: `http://localhost:5000/api/health`
- Review browser console for frontend errors
- Check server logs for backend issues

## License

This project is licensed under the MIT License.

## Acknowledgments

- She Can Foundation for their mission of women's empowerment
- React community for excellent documentation
- Express.js team for the robust web framework

## Version History

- **v1.0.0**: Initial release with core functionality
- **v1.1.0**: Added responsive design and improved UX
- **v1.2.0**: Enhanced rewards system and impact metrics

---

**Note**: This application is designed for the She Can Foundation's intern management and fundraising tracking needs. The impact metrics are estimates based on foundation guidelines.
