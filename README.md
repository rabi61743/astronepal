# Astrology App - Cosmic Journey

A modern, personalized astrology application built with React, TypeScript, Tailwind CSS, and Supabase.

## Features Implemented

### ✨ User Onboarding Flow
- Multi-step form with smooth animations
- Intent selection with 6 cosmic-themed cards (Self-Discovery, Love, Career, etc.)
- Collects: Name, Birth Date, Birth Time, and Birth Location
- Form validation at each step
- Progress indicator
- **Data persisted to Supabase database**

### 🌟 Daily Horoscope
- Displays readings for Sun, Moon, and Rising signs
- Switchable views: Daily, Weekly, Monthly
- Smooth fade transitions between views
- Interactive sign selection with hover effects
- Live status indicator
- Glassmorphism card design
- **Horoscopes loaded from and saved to Supabase**

### 🪐 Birth Chart Visualization
- Interactive SVG-based zodiac wheel
- 7 planetary positions with custom colors
- Clickable planets that open detailed modals
- Hover effects with smooth animations
- House divisions and zodiac sign markers
- Planet interpretations with sign and house information
- **Birth chart data stored in Supabase**

### 💬 AI Chat Interface
- Floating chat button with gradient styling
- Conversational interface with message bubbles
- Typing indicators
- Suggested question chips
- Smooth animations for messages
- Simulated AI responses
- Scrollable message history
- **Chat history persisted to Supabase with realtime support**

### 🎨 Cosmic UI Theme
- Deep space gradient backgrounds
- Animated star field (100+ twinkling stars)
- Glassmorphism cards with backdrop blur
- Custom gradient text effects
- Purple, blue, and gold color palette
- Responsive design for all screen sizes
- Smooth micro-interactions throughout

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom cosmic theme
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router v6
- **Form Handling**: React Hook Form + Zod
- **Backend**: Supabase (PostgreSQL + Realtime)

## Database Schema

### Tables

#### `users`
Stores user profile and birth information
- `id` (UUID, Primary Key)
- `name` (TEXT)
- `birth_date` (DATE)
- `birth_time` (TIME)
- `birth_location` (TEXT)
- `intent` (TEXT)
- `sun_sign`, `moon_sign`, `rising_sign` (TEXT)
- `created_at`, `updated_at` (TIMESTAMP)

#### `horoscopes`
Stores daily/weekly/monthly horoscope readings
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key → users)
- `period` (TEXT: 'daily', 'weekly', 'monthly')
- `sign_type` (TEXT: 'sun', 'moon', 'rising')
- `content` (TEXT)
- `date` (DATE)
- `created_at` (TIMESTAMP)

#### `birth_chart_data`
Stores planetary positions for each user's birth chart
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key → users)
- `planet_name` (TEXT)
- `planet_symbol` (TEXT)
- `angle` (NUMERIC)
- `sign` (TEXT)
- `house` (INTEGER)
- `description` (TEXT)
- `color` (TEXT)
- `created_at` (TIMESTAMP)

#### `chat_messages`
Stores AI chat conversation history
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key → users)
- `message` (TEXT)
- `sender` (TEXT: 'user' or 'ai')
- `created_at` (TIMESTAMP)

### Realtime Features
All tables have realtime enabled via `supabase_realtime` publication for live updates.

## Getting Started

```bash
# Install dependencies
npm install

# Generate Supabase types
npm run types:supabase

# Run development server
npm run dev

# Build for production
npm run build
```

## Environment Variables

The following environment variables are automatically configured in Tempo:
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `SUPABASE_PROJECT_ID` - Your Supabase project ID (for type generation)

## Project Structure

```
src/
├── components/
│   ├── OnboardingFlow.tsx    # Multi-step onboarding with Supabase integration
│   ├── DailyHoroscope.tsx    # Horoscope card with Supabase data loading
│   ├── BirthChart.tsx        # Interactive SVG chart with Supabase persistence
│   ├── AIChat.tsx            # Chat interface with message history in Supabase
│   ├── home.tsx              # Main dashboard
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── supabase.ts           # Supabase client configuration
│   └── utils.ts              # Utility functions
├── types/
│   └── supabase.ts           # Auto-generated TypeScript types
├── index.css                 # Global styles + cosmic theme
└── App.tsx                   # Route configuration

supabase/
└── migrations/
    └── 20240101_create_astrology_tables.sql  # Database schema
```

## Key Features of Supabase Integration

### 1. **User Data Persistence**
- User onboarding data is saved to Supabase on completion
- Data is synced between localStorage and database
- Automatic user verification on app load

### 2. **Horoscope Management**
- Horoscopes are fetched from database based on user ID and date
- Supports daily, weekly, and monthly readings
- Cached in component state for performance

### 3. **Birth Chart Storage**
- Planetary positions stored per user
- Default chart generated on first load
- Persistent across sessions

### 4. **Chat History**
- All conversations saved to database
- Chat history loaded on component mount
- Supports pagination (limited to 50 recent messages)

### 5. **Realtime Capabilities**
- All tables configured for realtime updates
- Future support for live horoscope updates
- Multi-device synchronization ready

## API Integration Points

### OnboardingFlow Component
```typescript
// Saves user data on completion
await supabase.from('users').insert([userData])
```

### DailyHoroscope Component
```typescript
// Loads horoscopes for specific period
await supabase.from('horoscopes')
  .select('*')
  .eq('user_id', userId)
  .eq('period', period)
```

### BirthChart Component
```typescript
// Loads or creates birth chart data
await supabase.from('birth_chart_data')
  .select('*')
  .eq('user_id', userId)
```

### AIChat Component
```typescript
// Saves and loads chat messages
await supabase.from('chat_messages')
  .insert([{ user_id, message, sender }])
```

## Future Enhancements

- Real astrological calculations using ephemeris data
- User authentication with Supabase Auth
- Social features (compatibility matching, community)
- Push notifications for daily horoscopes
- Advanced chart analysis and transit tracking
- Export birth chart as PDF/image
- AI-powered personalized readings using OpenAI
- Subscription management with Stripe
- Multi-language support

## Database Migrations

To create a new migration:
```bash
# Create migration file
touch supabase/migrations/YYYYMMDD_description.sql

# Run migration (automatically done in Tempo)
# Migration will be applied to your Supabase project
```

## Type Safety

TypeScript types are automatically generated from your Supabase schema:
```bash
npm run types:supabase
```

This ensures type safety across your entire application when working with database queries.

## Security Notes

- RLS (Row Level Security) is disabled by default for development
- Enable RLS policies in production for user data protection
- Implement authentication before deploying to production
- Use Supabase Auth for secure user management

## License

MIT