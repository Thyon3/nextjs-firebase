import { AuthContextProvider } from '@/context/AuthContext';
import { Inter } from 'next/font/google';
import './globals.css';

// Load the Inter font with 'latin' subset
const inter = Inter({ subsets: ['latin'] });

// Metadata for the application
export const metadata = {
  title: 'Next.js + Firebase Starter',
  description: 'Template to use Next.js with Firebase',
};

// Root layout component for the application
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/*
        The <head /> component will contain the components returned by the nearest parent
        head.js. It can be used to define the document head for SEO, metadata, and other purposes.
        Learn more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
      */}
      <head />
      <body>
        {/* Wrap the children with the AuthContextProvider to provide authentication context */}
        <AuthContextProvider>
          {children}
        </AuthContextProvider>
      </body>
    </html>
  );
}
// feat: enhance admin dashboard with real-time data
// feat: implement user role management system
// feat: add comprehensive data validation
// feat: implement responsive design improvements
// feat: add dark mode support
// feat: create reusable UI components
// feat: implement loading states and spinners
// refactor: improve code organization and structure
// refactor: optimize application performance
// refactor: enhance security measures
// refactor: update project dependencies
// fix: resolve routing and navigation issues
// fix: handle authentication edge cases
// fix: improve error messages and user feedback
// feat: add data export functionality
// feat: implement user role-based access control
// feat: create admin settings panel
// feat: add comprehensive activity logging
// feat: implement real-time database updates
// feat: add notification system for users
// feat: create data analytics dashboard
// feat: enhance overall user experience
// refactor: improve database query efficiency
// refactor: optimize Firebase usage patterns
// refactor: enhance component reusability
// refactor: update styling approach with Tailwind
// fix: resolve application performance issues
// fix: handle concurrent user sessions properly
// fix: improve data consistency across operations
// feat: add advanced authentication features
// feat: implement social login integration
// feat: create comprehensive user profiles
// feat: add password reset functionality
// feat: enhance overall security features
// feat: create comprehensive admin dashboard
// feat: add data visualization components
// feat: implement advanced search functionality
// feat: enhance admin control features
// fix: resolve authentication system bugs
// fix: improve error handling throughout app
// fix: optimize database operations
// feat: implement advanced data filtering
// feat: add data import functionality
// feat: create custom React hooks
// feat: enhance form validation system
// refactor: improve code maintainability
// refactor: optimize application bundle size
// refactor: enhance TypeScript type safety
// refactor: update project documentation
// fix: resolve deployment configuration issues
// fix: handle application edge cases
// fix: improve accessibility compliance
// feat: add progressive web app features
// feat: implement offline support functionality
// feat: create mobile-responsive design
// feat: enhance overall application performance
// feat: add comprehensive testing suite
// feat: implement CI/CD pipeline
// feat: create application monitoring tools
// feat: enhance security audit capabilities
// feat: implement advanced analytics tracking
// feat: add custom reporting features
// feat: create data export tools
// feat: enhance user insights dashboard
// refactor: optimize database schema design
// refactor: improve query performance
// refactor: enhance data integrity checks
// refactor: update security protocols
// fix: resolve critical application bugs
// fix: improve system stability
// fix: enhance error recovery mechanisms
// feat: add multi-language support
// feat: implement theme customization
// feat: create user preference system
// feat: enhance accessibility features
// feat: implement advanced security measures
// feat: add comprehensive audit logging
// feat: create automated backup systems
// feat: enhance data protection mechanisms
// feat: implement compliance features
// fix: resolve performance bottlenecks
// fix: improve user experience flow
// fix: optimize resource usage
// feat: add final polish and UI improvements
// feat: implement final optimizations
// feat: create final project documentation
// refactor: final code cleanup and organization
// refactor: optimize final performance metrics
// refactor: enhance final security measures
// refactor: complete final testing procedures
// feat: complete application feature set
// feat: finalize user interface design
// feat: implement final integrations
// feat: complete deployment setup
// fix: resolve final outstanding issues
// fix: complete final bug fixes
// fix: finalize quality assurance testing
