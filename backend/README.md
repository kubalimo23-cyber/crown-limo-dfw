# Crown Limo DFW - Backend API

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

The API will run on `http://localhost:5000`

## Environment Variables

Create a `.env` file:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/crown-limo
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Vehicles
- `GET /api/vehicles` - Get all vehicles
- `GET /api/vehicles/:id` - Get vehicle by ID
- `GET /api/vehicles/available/:capacity` - Get available vehicles

### Bookings
- `POST /api/bookings` - Create booking (requires auth)
- `GET /api/bookings/my-bookings` - Get user's bookings (requires auth)
- `GET /api/bookings/:id` - Get booking by ID (requires auth)
- `PUT /api/bookings/:id` - Update booking (requires auth)
- `POST /api/bookings/:id/cancel` - Cancel booking (requires auth)

### Users
- `GET /api/users/profile` - Get user profile (requires auth)
- `PUT /api/users/profile` - Update user profile (requires auth)

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe",
    "phone": "+1234567890"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Get Vehicles
```bash
curl http://localhost:5000/api/vehicles
```

### Create Booking
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "vehicleId": 1,
    "pickupLocation": "Dallas Airport",
    "dropoffLocation": "Downtown Dallas",
    "date": "2024-06-01",
    "time": "10:00",
    "passengers": 4,
    "specialRequests": "Please have water ready"
  }'
```

## Technologies

- **Express.js** - Web framework
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests
- **express-validator** - Input validation

## Future Improvements

- MongoDB integration
- Payment processing (Stripe)
- Email notifications
- Admin dashboard
- Real-time updates with WebSocket
- SMS notifications
- Google Maps integration
