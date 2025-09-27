# Better BetWay Frontend

A modern, responsive React application for the Better BetWay sports betting platform. Built with Vite, React 18, and Tailwind CSS.

## Features

- 🏈 **Sports Betting**: Comprehensive sports betting interface with live odds
- 🎰 **Casino Games**: Full casino experience with various games
- 💰 **Wallet Integration**: Cryptocurrency wallet support with MetaMask
- 🔐 **Authentication**: Secure user authentication and KYC verification
- 📱 **Responsive Design**: Mobile-first design that works on all devices
- ⚡ **Fast Performance**: Optimized with Vite for lightning-fast development
- 🎨 **Modern UI**: Beautiful interface built with Tailwind CSS

## Tech Stack

- **React 18** - Modern React with hooks and concurrent features
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API requests
- **React Context** - State management
- **Custom Hooks** - Reusable logic

## Project Structure

```
frontend/
├── public/                  # Static assets
├── src/
│   ├── assets/             # Images, icons, fonts
│   ├── components/         # Reusable UI components
│   ├── features/           # Feature-specific components
│   │   ├── auth/          # Authentication components
│   │   ├── betting/       # Betting-related components
│   │   └── wallet/        # Wallet components
│   ├── layouts/           # Page layouts
│   ├── pages/             # Full page components
│   ├── services/          # API services
│   ├── context/           # React context providers
│   ├── hooks/             # Custom React hooks
│   ├── utils/             # Utility functions
│   ├── styles/            # Global styles and theme
│   ├── App.jsx            # Main app component
│   ├── index.jsx          # Entry point
│   └── routes.jsx         # Route configuration
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm 8+ or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/better-betway/frontend.git
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update environment variables in `.env`:
```env
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=Better BetWay
# ... other variables
```

5. Start development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:3001/api` |
| `VITE_APP_NAME` | Application name | `Better BetWay` |
| `VITE_CHAIN_ID` | Blockchain chain ID | `1` |
| `VITE_RPC_URL` | Blockchain RPC URL | - |
| `VITE_SPORTS_API_KEY` | Sports API key | - |
| `VITE_ODDS_API_KEY` | Odds API key | - |
| `VITE_DEBUG` | Debug mode | `true` |

## Features Overview

### Authentication
- User registration and login
- KYC verification process
- Password reset functionality
- Two-factor authentication support

### Sports Betting
- Live sports odds display
- Match details and statistics
- Bet slip management
- Betting history and payouts
- Multiple bet types (single, accumulator, system)

### Casino
- Various casino games
- Live dealer games
- Game statistics and RTP
- Secure gaming environment

### Wallet
- MetaMask integration
- Multi-token support (ETH, USDC, USDT)
- Transaction history
- Balance management

## Component Architecture

### Core Components
- `Button` - Reusable button component with variants
- `Card` - Container component for content
- `Navbar` - Navigation header
- `Footer` - Page footer
- `OddsTable` - Sports odds display
- `BetSlip` - Betting slip management

### Feature Components
- `LoginForm` / `SignupForm` - Authentication forms
- `KYCUpload` - Document upload for verification
- `MatchList` / `MatchDetails` - Sports betting interface
- `WalletConnect` / `BalanceDisplay` - Wallet management

### Layouts
- `MainLayout` - Standard page layout with header/footer
- `DashboardLayout` - Dashboard layout with sidebar

## State Management

The application uses React Context for state management:

- `AuthContext` - User authentication state
- `BettingContext` - Betting-related state

## API Integration

The frontend communicates with the backend through service modules:

- `api.js` - Base API configuration with Axios
- `authService.js` - Authentication API calls
- `sportsApi.js` - Sports data API calls
- `bettingService.js` - Betting API calls

## Styling

The application uses Tailwind CSS with custom configuration:

- Custom color palette
- Responsive design utilities
- Component-specific styles
- Dark mode support
- Animation utilities

## Testing

The project includes testing setup with Vitest:

- Unit tests for components
- Integration tests for features
- API service tests
- Custom hook tests

## Deployment

### Production Build

```bash
npm run build
```

### Environment Setup

1. Update production environment variables
2. Configure API endpoints
3. Set up CDN for static assets
4. Configure SSL certificates

### Deployment Platforms

- **Vercel** - Recommended for React apps
- **Netlify** - Good for static sites
- **AWS S3 + CloudFront** - For custom hosting
- **Docker** - For containerized deployment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Email: support@better-betway.com
- Documentation: https://docs.better-betway.com
- Issues: https://github.com/better-betway/frontend/issues
