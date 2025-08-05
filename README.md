# Blog Platform

A modern blog platform built with Next.js, featuring user authentication, post management, and a beautiful UI using shadcn/ui components.

## Features

### Authentication
- **Login/Register Pages**: Clean and responsive authentication forms
- **JWT Token Management**: Secure token storage with Zustand persistence
- **Protected Routes**: Automatic redirection for unauthorized users
- **User State Management**: Centralized auth state with `useAuth` hook

### Blog Post Management
- **CRUD Operations**: Create, Read, Update, Delete blog posts
- **Dashboard**: Beautiful grid layout showing all posts
- **Post Editor**: Rich text editing for creating and updating posts
- **Real-time Updates**: Immediate UI updates after operations
- **Error Handling**: Comprehensive error states and user feedback

### Modern UI/UX
- **shadcn/ui Components**: Beautiful, accessible components
- **Responsive Design**: Works perfectly on all device sizes
- **Loading States**: Smooth loading indicators
- **Toast Notifications**: User-friendly feedback with Sonner
- **Clean Navigation**: Intuitive user flow

### 🛠 Technical Stack
- **Framework**: Next.js 15 with App Router
- **State Management**: Zustand for global state
- **Styling**: Tailwind CSS with shadcn/ui
- **API**: JSONPlaceholder for mock data
- **TypeScript**: Full type safety
- **Authentication**: JWT-based with localStorage persistence

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Authentication
1. **Landing**: Hero Section at `/`
1. **Register**: Create a new account at `/register`
2. **Login**: Sign in with your credentials at `/login`
3. **Dashboard**: Access your posts at `/dashboard`

### Managing Posts
1. **View Posts**: All posts are displayed on the dashboard
2. **Create Post**: Click "Create Post" button to add new content
3. **Edit Post**: Use the dropdown menu on each post card
4. **Delete Post**: Remove posts with confirmation dialog

### Navigation
- **Home**: Redirects to dashboard if authenticated, login if not
- **Dashboard**: Protected route showing all posts
- **Create**: `/dashboard/create` - Add new posts
- **Edit**: `/dashboard/edit/[id]` - Modify existing posts

## Key Components

### Authentication Store (`lib/auth-store.ts`)
- Manages user authentication state
- Handles login/logout operations
- Persists JWT tokens
- Provides `useAuth` hook functionality

### Posts Store (`lib/posts-store.ts`)
- Manages blog post CRUD operations
- Handles API calls to JSONPlaceholder
- Provides loading and error states
- Implements `usePosts` hook

### Protected Route (`components/protected-route.tsx`)
- HOC for protecting routes
- Redirects unauthorized users
- Shows loading states during auth checks

## API Integration

The application uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as a mock API:

- **Posts**: `https://jsonplaceholder.typicode.com/posts`
- **Users**: `https://jsonplaceholder.typicode.com/users`

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality
- **TypeScript**: Full type safety
- **ESLint**: Code linting
- **Prettier**: Code formatting (if configured)

## License

This project is open source and available under the [MIT License](LICENSE).



