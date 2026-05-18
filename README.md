# Crown Limo DFW

A luxury limousine booking and reservation platform for the Dallas-Fort Worth area.

## Project Structure

```
crown-limo-dfw/
├── frontend/          # React + TypeScript web app
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
├── backend/           # Express.js REST API
│   ├── src/
│   │   ├── routes/      # API route handlers
│   │   ├── middleware/  # Express middleware
│   │   ├── db.js        # Database layer
│   │   ├── app.js       # Express app
│   │   ├── server.js    # Server entry point
│   │   └── config.js    # Configuration
│   └── package.json
```

## Technology Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation

## Getting Started

### Frontend Development

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173`

### Backend Development

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

API runs on `http://localhost:5000`

## Features

### Completed ✅
- Frontend pages (Home, Fleet, Pricing, Booking)
- Backend API structure
- Authentication endpoints
- Vehicle management
- Booking system
- User management

### In Development 🚧
- Frontend-backend integration
- Payment processing
- Email notifications
- Admin dashboard
- Real-time booking updates

### TODO 📋
- MongoDB integration
- Deployment setup
- Testing suite
- Documentation
- Performance optimization

## API Documentation

See [backend/README.md](backend/README.md) for API endpoints and usage examples.

## Deployment

Frontend: Vercel, Netlify, or AWS S3 + CloudFront
Backend: Heroku, AWS Lambda, or DigitalOcean
Database: MongoDB Atlas

## License

Private - Crown Limo DFW
