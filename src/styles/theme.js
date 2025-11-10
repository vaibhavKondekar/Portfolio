export const lightTheme = {
  // Colors
  primary: '#003049',          // Navy blue - Primary brand color
  secondary: '#669bbc',        // Light blue - Secondary brand color
  background: '#ffffff',       // Pure white - Clean background
  surface: '#f8f9fa',         // Light gray - Subtle surface color
  text: '#003049',            // Navy blue - Clear readable text
  textSecondary: '#669bbc',   // Light blue - Softer text
  border: '#e9ecef',          // Lighter gray - Subtle borders
  
  // Typography
  fontSizes: {
    small: '0.875rem',
    body: '1rem',
    large: '1.125rem',
    h1: '2.5rem',
    h2: '2rem',
    h3: '1.5rem'
  },
  
  // Spacing
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem'
  },
  
  // Transitions
  transition: '0.3s ease-in-out'
};

export const darkTheme = {
  // Colors
  primary: '#669bbc',          // Light blue - Primary in dark mode
  secondary: '#003049',        // Navy blue - Secondary in dark mode
  background: '#1a1a1a',       // Dark gray - Dark mode background
  surface: '#2d2d2d',         // Slightly lighter gray - Dark surface
  text: '#ffffff',            // White - Clear readable text
  textSecondary: '#669bbc',   // Light blue - Softer text
  border: '#404040',          // Medium gray - Subtle borders
  
  // Keep the same typography and spacing as light theme
  fontSizes: lightTheme.fontSizes,
  spacing: lightTheme.spacing,
  transition: lightTheme.transition
};
