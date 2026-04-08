# Interactive Calendar Component

A polished, fully-responsive React/Next.js calendar component inspired by physical wall calendars. Features a beautiful UI with date range selection, integrated notes, dark mode, and smooth animations.

## ✨ Features

### Core Features
- **Wall Calendar Aesthetic**: Beautiful hero image section with gradient backgrounds that change by month
- **Date Range Selection**: Click two dates to select a range with visual feedback
  - Start date highlighted with gradient
  - End date highlighted with gradient
  - Days in between showing range indicator
  - Clear selection button
- **Integrated Notes**: Write and save notes for selected dates
  - Auto-saves to localStorage
  - Real-time updates as you type
  - Visual feedback when notes are saved
- **Fully Responsive Design**:
  - Desktop (1200px+): Side-by-side layout with calendar and notes panels
  - Tablet (768px-1024px): Stacked layout, adjusted sizing
  - Mobile (480px-768px): Optimized touch interactions, compact spacing
  - Ultra-mobile (<480px): Full mobile optimization

### Creative Features
- **Dark Mode Toggle**: Switch between light and dark themes with smooth transitions
- **Seasonal Gradients**: Hero image background changes color based on the month
- **Holiday Markers**: Emoji-based holiday indicators (New Year, Valentine's, Independence Day, Halloween, Christmas, etc.)
- **Smooth Animations**: 
  - Pulse effect on date selection
  - Slide-in for range info
  - Hover effects on interactive elements
  - Fade-in on page load
- **Data Persistence**: Notes and theme preference saved to localStorage
- **Accessibility**: Keyboard-friendly, clear visual states, semantic HTML

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
.
├── app/
│   ├── layout.tsx             # Root layout wrapper
│   ├── page.tsx               # Home page component
│   └── globals.css            # Global styles & reset
├── components/
│   ├── Calendar.tsx           # Main calendar component (client)
│   └── Calendar.module.css    # Calendar styling & responsive design
├── .gitignore                 # Git ignore file
├── next.config.js             # Next.js configuration
├── tsconfig.json              # TypeScript configuration
├── package.json               # Dependencies & scripts
└── README.md                  # This file
```

## 🎯 How to Use

1. **Select a Date Range**:
   - Click on the first date (start date)
   - Click on the second date (end date)
   - The range will be highlighted in blue
   - All in-between dates show a light blue background

2. **Add Notes**:
   - After selecting dates, the notes section shows the selected date
   - Type in the textarea to add notes
   - Notes are automatically saved to localStorage
   - Each date can have its own notes

3. **Clear Selection**:
   - Click the "Clear Selection" button to reset
   - Select new dates to create a new range

4. **Navigate Months**:
   - Use the "← Prev" and "Next →" buttons to navigate months
   - The hero image background changes color by month
   - Holidays automatically appear as emoji markers

5. **Toggle Dark Mode**:
   - Click the moon/sun button in the header
   - Your theme preference is saved

## 🎨 Component Details

### State Management
- **`currentDate`**: Tracks the month/year being displayed
- **`dateRange`**: Stores selected start and end dates
- **`notes`**: Object mapping date strings to note content
- **`selectedDateNotes`**: Current notes in the textarea
- **`theme`**: Light/dark mode preference
- **`isMobile`**: Responsive breakpoint tracker

### Key Functions
- `getDaysInMonth()`: Calculate days in current month
- `getFirstDayOfMonth()`: Get starting day of week
- `isSameDay()`: Check if two dates are the same
- `isInRange()`: Check if date falls within selected range
- `handleDateClick()`: Handle date selection logic
- `getHeroImage()`: Return gradient for current month
- `getHolidays()`: Return holiday markers for month

## 📱 Responsive Breakpoints

| Breakpoint | Layout | Features |
|-----------|--------|----------|
| 1024px+ | Desktop | Side-by-side panels, full-height layout |
| 768px-1024px | Tablet | Stacked layout, adjusted padding |
| 480px-768px | Mobile | Compact spacing, touch-optimized |
| <480px | Ultra-mobile | Minimal padding, full-width |

## 💾 Data Storage

All data is stored locally in the browser using localStorage:
- **`calendarData`**: JSON object containing:
  - `notes`: Dictionary of date strings → note content
  - `theme`: Current theme preference ('default' or 'dark')

## 🎨 Styling Highlights

- **Color Palette**:
  - Primary: `#667eea` (purple)
  - Secondary: `#764ba2` (dark purple)
  - Accent: `#4ecdc4` (teal)
  - Background: `#f8f9fa` (light gray)
  - Dark mode: `#1a1a1a` (dark)

- **Typography**: System font stack for optimal performance
- **Animations**: Smooth transitions and transforms
- **Shadows**: Subtle elevation for depth

## 🔧 Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full support (iOS Safari, Chrome Mobile)

## 📝 Future Enhancement Ideas

- Integration with a backend API for multi-device sync
- Recurring events/reminders
- Color-coded event categories
- Calendar sharing functionality
- Ical/Google Calendar export
- Weekly/yearly calendar views
- Event time selection
- Multiple calendars support

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Development Notes

- Built with React 18 and Next.js 14
- TypeScript for type safety
- CSS Modules for style encapsulation
- localStorage for persistence
- Responsive design using CSS Grid and Flexbox

---

**Enjoy your interactive calendar! 🗓️**
