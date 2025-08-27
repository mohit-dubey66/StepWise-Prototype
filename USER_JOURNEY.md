# StepWise User Journey: Complete Step-by-Step Guide

## Overview
StepWise is a career transformation platform that helps users learn industry-ready skills through a structured weekly learning system. This document outlines the complete user journey from first visit to skill mastery.

---

## Step 1: Landing Page Experience
**File:** `src/pages/LandingPage.tsx`

### What the User Sees:
- Hero section with compelling headline: "One step at a time for your career switch"
- Value proposition: "StepWise helps you learn the next right skill each week — no noise, just progress"
- Three key features: Focused Learning, Progressive Growth, Time Efficient
- Call-to-action buttons to get started

### What Happens Behind the Scenes:
- **Animation System**: Framer Motion orchestrates staggered animations for each section
- **Page Transitions**: PageTransition component provides smooth entry animations
- **Responsive Design**: Tailwind CSS ensures optimal viewing across all devices
- **No Data Persistence**: This is a pure marketing page with no user data collection

### Technical Details:
- Uses motion components with delay-based animations (0.2s, 0.3s, 0.4s intervals)
- Implements hover states and micro-interactions on buttons
- Gradient backgrounds and backdrop blur effects for modern aesthetics
- SVG underline animation on the "career switch" text

---

## Step 2: Role Selection Process
**File:** `src/pages/RoleSelectionPage.tsx`

### What the User Sees:
- Grid of 6 career roles: Product Manager, Data Analyst, UX Designer, Software Engineer, Digital Marketer, Data Scientist
- Each role card shows an emoji icon, title, and brief description
- Visual feedback when selecting a role (border color change, check mark)
- "Continue to Skills" button becomes active after selection

### What Happens Behind the Scenes:
- **State Management**: `selectedRole` state tracks user's choice
- **Local Storage**: Selected role data is immediately saved to `localStorage` with key `stepwise-role`
- **Data Structure**: Stores `{ roleId, roleName, roleIcon }` object
- **Navigation**: React Router programmatically navigates to `/skills` page
- **Persistence**: Role selection persists across browser sessions

### Technical Details:
```javascript
// Data saved to localStorage
{
  roleId: "pm",           // Used to fetch skills from skillsData
  roleName: "Product Manager",
  roleIcon: "📊"
}
```

### Animation Sequence:
1. Cards animate in with staggered delays (0.3s + index * 0.1s)
2. Selection triggers scale animation and check mark appearance
3. Button state changes with smooth transitions

---

## Step 3: Weekly Skills Dashboard
**File:** `src/pages/WeeklySkillsPage.tsx`

### What the User Sees:
- Weekly progress tracker showing current week and completion percentage
- Grid of skill cards, each representing one week of learning
- Skills are locked/unlocked based on weekly progression
- Industry insights and trending information for each skill
- Resources and completion tracking

### What Happens Behind the Scenes:
- **Weekly System Initialization**: `initializeWeeklyProgress()` creates or loads progress data
- **Time-Based Unlocking**: `calculateCurrentWeek()` determines which skills are available
- **Progress Persistence**: All progress saved to `localStorage` with key `stepwise-weekly-progress`
- **Real-time Updates**: 1-second interval checks for week transitions
- **Skill Data Loading**: Fetches skills from `skillsData` based on selected role

### Data Structures:
```javascript
// Weekly Progress Object
{
  currentWeek: 1,
  weekStartDate: "2025-01-27T10:30:00.000Z",
  completedWeeks: [1, 2],
  fastForwardMode: false  // Demo mode for quick testing
}

// Skill Object Structure
{
  id: 1,
  name: "User Story Writing",
  description: "Learn to write clear, actionable user stories...",
  estimatedTime: "3-4 hours",
  difficulty: "Beginner",
  resources: ["Article: User Story Best Practices", "Template: Story Writing Framework"],
  industryRelevance: {
    points: ["95% of Agile teams use user stories...", "Product roles require..."],
    demandLevel: "Very High"
  },
  trendingInsights: {
    badge: "🔥 Essential",
    insight: "Featured in 89% of Product Manager job descriptions this year",
    growthStat: "Demand grew 34% in 2024"
  }
}
```

### Weekly Progression Logic:
1. **Normal Mode**: New week unlocks every 7 days
2. **Fast Forward Mode**: New week unlocks every 10 seconds (for demo)
3. **Week Calculation**: `(currentTime - startTime) / weekDuration + 1`
4. **Unlock Logic**: Skills unlock when `weekNumber <= currentWeek`

---

## Step 4: Individual Skill Cards
**File:** `src/components/WeeklySkillCard.tsx`

### What the User Sees:
- **Locked State**: Gray card with lock icon and countdown timer
- **Unlocked State**: Full-color card with all information visible
- **Current Week**: Highlighted with special border and "current" styling
- **Completed State**: Green checkmark and "Completed" badge

### What Happens Behind the Scenes:
- **Resource URL Generation**: `getResourceUrl()` creates realistic URLs based on resource type and content
- **Industry Insights**: Clickable sections that open detailed popups
- **Completion Tracking**: Updates `completedWeeks` array in localStorage
- **Confetti Animation**: Triggers celebration effects on completion
- **Toast Notifications**: Shows motivational messages after completion

### Resource URL Logic:
The system intelligently generates URLs based on resource patterns:
- **Articles**: Link to Medium, Atlassian, or relevant industry sites
- **Courses**: Direct to Coursera, Codecademy, or Khan Academy
- **Tools**: Link to official documentation or tutorials
- **Templates**: Connect to Office templates or industry-specific resources

### State Management:
```javascript
// Card states determined by:
const isUnlocked = weekNumber <= currentWeek;
const isCompleted = completedWeeks.includes(weekNumber);
const isCurrent = weekNumber === currentWeek && !isCompleted;
```

---

## Step 5: Industry Insights System
**File:** `src/components/IndustryInsightPopup.tsx`

### What the User Sees:
- Modal popup with detailed industry relevance information
- Market demand indicators (Critical, Very High, High)
- Trending insights with growth statistics
- Professional context for why the skill matters

### What Happens Behind the Scenes:
- **Data-Driven Content**: All insights pulled from `skillsData.ts` with real industry statistics
- **Modal Management**: AnimatePresence handles smooth popup transitions
- **Backdrop Interaction**: Click outside to close functionality
- **Responsive Design**: Adapts to different screen sizes

### Industry Data Structure:
```javascript
industryRelevance: {
  points: [
    "95% of Agile teams use user stories as their primary requirement format",
    "Product roles at top tech companies require strong story writing skills"
  ],
  demandLevel: "Very High"  // Critical | Very High | High
}
```

---

## Step 6: Progress Tracking System
**File:** `src/pages/ProgressPage.tsx`

### What the User Sees:
- Complete overview of all skills in the learning path
- Visual progress indicators for each week
- Completion percentage and statistics
- Congratulatory state when path is finished

### What Happens Behind the Scenes:
- **Progress Calculation**: `completedWeeks.length / totalSkills * 100`
- **Completion Detection**: Triggers confetti when all skills are completed
- **Confetti Management**: Prevents duplicate celebrations using localStorage flags
- **Reset Functionality**: Allows users to restart their learning journey

### Completion Celebration:
```javascript
// Confetti trigger logic
if (completedWeeks.length === totalSkills && totalSkills > 0) {
  // Multi-stage confetti animation
  // 1. Main burst from center
  // 2. Left-side burst at 60° angle
  // 3. Right-side burst at 120° angle
}
```

---

## Step 7: Profile Management
**File:** `src/pages/ProfilePage.tsx`

### What the User Sees:
- User profile with avatar, name, and career track information
- Achievement badges and statistics
- Learning journey timeline
- Industry insights and daily motivation

### What Happens Behind the Scenes:
- **Mock Data**: Currently uses predefined user data (ready for backend integration)
- **Achievement Calculation**: Real-time computation of completed skills and streaks
- **Progress Visualization**: Dynamic progress bars and completion indicators
- **Motivational Content**: Rotating insights and encouragement messages

### Profile Data Structure:
```javascript
// Mock user data (ready for API integration)
{
  name: "Ananya Sharma",
  email: "ananya.sharma@example.com",
  tagline: "Aspiring Product Manager | Loves solving problems",
  avatar: "https://images.pexels.com/photos/...",
  joinDate: "January 2025",
  streakDays: 5
}
```

---

## Step 8: Notification & Feedback Systems

### New Week Notifications
**File:** `src/components/IndustryUnlockBanner.tsx`

- **Trigger**: When `calculateCurrentWeek()` returns a higher value
- **Content**: Shows new skill name and trending insight
- **Animation**: Slides down from top with confetti effect
- **Persistence**: Uses localStorage to prevent duplicate notifications

### Motivational Toasts
**File:** `src/components/MotivationalToast.tsx`

- **Trigger**: After completing any skill
- **Content**: Random motivational message from predefined array
- **Duration**: Auto-dismisses after 3 seconds
- **Animation**: Slides up from bottom with scale effect

### Reminder System
**File:** `src/components/ReminderBanner.tsx`

- **Logic**: Shows when user has incomplete current week skill
- **Dismissal**: Can be dismissed for the current day
- **Persistence**: Tracks dismissal state in localStorage

---

## Step 9: Data Persistence Strategy

### localStorage Keys Used:
```javascript
'stepwise-role'              // Selected career role
'stepwise-weekly-progress'   // Week progression and completions
'stepwise-confetti-shown'    // Prevents duplicate celebrations
'stepwise-banner-dismissed'  // Reminder banner dismissal
'industry-banner-week-X'     // New week notification tracking
```

### Data Flow:
1. **Role Selection** → Saves role data → Loads corresponding skills
2. **Week Progression** → Updates currentWeek → Unlocks new skills
3. **Skill Completion** → Updates completedWeeks → Triggers celebrations
4. **Progress Tracking** → Calculates percentages → Shows achievements

---

## Step 10: Technical Architecture

### Component Hierarchy:
```
App.tsx
├── Layout.tsx
│   ├── Header.tsx
│   └── Footer.tsx
├── LandingPage.tsx
├── RoleSelectionPage.tsx
├── WeeklySkillsPage.tsx
│   ├── WeeklyProgressTracker.tsx
│   ├── WeeklySkillCard.tsx
│   ├── IndustryInsightPopup.tsx
│   ├── IndustryUnlockBanner.tsx
│   └── MotivationalToast.tsx
├── ProgressPage.tsx
└── ProfilePage.tsx
```

### State Management:
- **Local State**: React useState for component-specific data
- **Persistence**: localStorage for cross-session data
- **Real-time Updates**: setInterval for time-based progressions
- **Navigation**: React Router for page transitions

### Animation System:
- **Framer Motion**: All animations and transitions
- **Staggered Animations**: Sequential element appearances
- **Micro-interactions**: Hover states and button feedback
- **Page Transitions**: Smooth navigation between routes

---

## Step 11: User Experience Patterns

### Progressive Disclosure:
- Skills unlock gradually to prevent overwhelm
- Industry insights available on-demand
- Advanced features revealed as users progress

### Gamification Elements:
- Weekly progression system
- Completion badges and achievements
- Streak tracking and celebrations
- Progress visualization

### Feedback Loops:
- Immediate visual feedback on interactions
- Motivational messages after completions
- Progress indicators throughout the journey
- Industry relevance context for motivation

---

## Step 12: Future Enhancement Points

### Backend Integration Ready:
- User authentication system
- Progress synchronization across devices
- Social features and community
- Advanced analytics and recommendations

### Scalability Considerations:
- Modular skill data structure
- Extensible role system
- Configurable time intervals
- Multi-language support preparation

### Performance Optimizations:
- Lazy loading for skill resources
- Image optimization for avatars
- Caching strategies for skill data
- Progressive web app capabilities

---

## Conclusion

StepWise provides a comprehensive, gamified learning experience that transforms career development into an engaging, week-by-week journey. The system balances structure with flexibility, providing clear progression while maintaining user motivation through industry-relevant insights and celebration of achievements.

The technical architecture supports both current functionality and future enhancements, making it ready for production deployment and scaling to serve thousands of career-switching professionals.