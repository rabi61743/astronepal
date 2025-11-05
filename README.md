# AstroNepal - Your Personal Astrology Companion

A comprehensive astrology application built with React, TypeScript, and Supabase that provides personalized horoscopes, birth chart analysis, and AI-powered astrological guidance.

## ✨ Features

### 🔐 User Authentication
- Secure email/password authentication via Supabase
- User profile management
- Protected routes and personalized experiences

### 🌟 Core Features
- **Onboarding Flow**: Collect user birth information (date, time, location)
- **Daily Horoscopes**: Personalized daily, weekly, and monthly readings for Sun, Moon, and Rising signs
- **Interactive Birth Chart**: Visual representation of planetary positions with detailed explanations
- **AI Chat Assistant**: Get personalized astrological guidance and answers to your questions
- **Profile Management**: Edit personal information and birth details
- **Data Export**: Export birth charts (PDF/PNG) and horoscope data (JSON)

### 💾 Data Persistence
- All user data stored securely in Supabase
- Real-time synchronization
- Chat history preservation
- Horoscope reading history

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository
```bash
git clone https://github.com/rabi61743/astronepal.git
cd astronepal
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
Create a `.env` file with your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run database migrations
The migrations are located in `supabase/migrations/` and will set up:
- Users table
- Profiles table
- Horoscopes table
- Birth chart data table
- Chat messages table

5. Start the development server
```bash
npm run dev
```

## 🏗️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Framer Motion
- **UI Components**: ShadCN UI
- **Backend**: Supabase (PostgreSQL, Auth, Realtime)
- **Export**: html2canvas, jsPDF

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # ShadCN UI components
│   ├── AIChat.tsx       # AI chat interface
│   ├── AuthForm.tsx     # Login/signup forms
│   ├── BirthChart.tsx   # Interactive birth chart
│   ├── DailyHoroscope.tsx # Horoscope readings
│   ├── ExportData.tsx   # Data export functionality
│   ├── OnboardingFlow.tsx # User onboarding
│   ├── ProfileEditor.tsx # Profile management
│   └── home.tsx         # Main dashboard
├── contexts/
│   └── AuthContext.tsx  # Authentication context
├── lib/
│   ├── supabase.ts      # Supabase client
│   └── utils.ts         # Utility functions
└── types/
    └── supabase.ts      # TypeScript types

supabase/
└── migrations/          # Database migrations
```

## 🎨 Features in Detail

### Authentication System
- Email/password signup and login
- Session management
- Profile creation on signup
- Secure password requirements

### Birth Chart
- Interactive SVG visualization
- 12 zodiac signs and houses
- 7 major planets with detailed descriptions
- Click to learn more about each planet
- Exportable as PDF or PNG

### Horoscope Readings
- Three time periods: Daily, Weekly, Monthly
- Three sign types: Sun, Moon, Rising
- Personalized content based on user's birth data
- Historical reading storage

### AI Chat
- Context-aware responses
- Suggested questions
- Chat history persistence
- Real-time typing indicators

### Data Export
- Birth chart as PDF
- Birth chart as PNG image
- Horoscope data as JSON
- Chat history as JSON

## 🔒 Security

- Row Level Security (RLS) enabled on Supabase tables
- Secure authentication via Supabase Auth
- Environment variables for sensitive data
- Protected routes requiring authentication

## 🌐 Deployment

The app is configured for deployment on Tempo platform with:
- Vite configuration for allowed hosts
- Error boundary for graceful error handling
- Proper .gitignore for sensitive files

## 📝 License

MIT License - feel free to use this project for learning or personal use.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

Built with ❤️ using React, TypeScript, and Supabase