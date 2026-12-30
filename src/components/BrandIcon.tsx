import { Database } from 'lucide-react';

interface BrandIconProps {
  iconKey?: string;
  className?: string;
}

export function BrandIcon({ iconKey, className = 'w-4 h-4' }: BrandIconProps) {
  if (!iconKey) return null;

  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M11.9 2C7.8 2 8 3.8 8 3.8V6h4.2v.8H6.4S3 6.4 3 10.6s3 4.1 3 4.1h1.7v-2s-.1-3 2.9-3h4.9s2.7 0 2.7-2.6V4.6S18.6 2 11.9 2zm-2.3 1.7a.9.9 0 110 1.8.9.9 0 010-1.8z" fill="#4B8BBE"/>
          <path d="M12.1 22c4.1 0 3.9-1.8 3.9-1.8V18h-4.2v-.8h5.8s3.4.4 3.4-3.8-3-4.1-3-4.1h-1.7v2s.1 3-2.9 3H8.5s-2.7 0-2.7 2.6v2.5S5.4 22 12.1 22zm2.3-1.7a.9.9 0 110-1.8.9.9 0 010 1.8z" fill="#FFD43B"/>
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2L3.3 7v10L12 22l8.7-5V7L12 2z" fill="#3B6EA5"/>
          <path d="M15.6 14.3a4 4 0 110-4.6" stroke="#F5F7FF" strokeWidth="2.1" strokeLinecap="round"/>
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E"/>
          <path d="M11 10.5v5.1c0 1.3-.7 2-1.9 2-.7 0-1.3-.3-1.6-.9M17.3 11.4c-.3-.6-.9-.9-1.6-.9-.9 0-1.5.5-1.5 1.2 0 .8.6 1.1 1.6 1.5 1.3.5 2 1.1 2 2.3 0 1.4-1.1 2.2-2.6 2.2-1.2 0-2-.5-2.5-1.3" stroke="#121418" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      );
    case 'database':
      return <Database className={`${className} text-[#6BAAFF]`} aria-hidden="true" />;
    case 'scikitlearn':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="9" cy="14" r="5" fill="#F89939" fillOpacity="0.9"/>
          <circle cx="16.5" cy="9" r="3.5" fill="#3499CD"/>
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" fill="#4DABCF" fillOpacity="0.22" stroke="#4DABCF" strokeWidth="1.5"/>
          <path d="M12 2.5v19M4 7l8 4.5L20 7M4 17l8-4.5 8 4.5" stroke="#4DABCF" strokeWidth="1.2"/>
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="4" width="2.4" height="16" rx="1" fill="#F5F7FF"/>
          <rect x="10.8" y="3" width="2.4" height="5" rx="1" fill="#FFD43B"/>
          <rect x="10.8" y="10" width="2.4" height="11" rx="1" fill="#E70488"/>
          <rect x="15.6" y="4" width="2.4" height="16" rx="1" fill="#F5F7FF"/>
        </svg>
      );
    case 'opencv':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="7" r="3.6" stroke="#FF4B4B" strokeWidth="2"/>
          <circle cx="7.4" cy="15.5" r="3.6" stroke="#22C55E" strokeWidth="2"/>
          <circle cx="16.6" cy="15.5" r="3.6" stroke="#368BFF" strokeWidth="2"/>
        </svg>
      );
    case 'ros2':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="2.2" fill="#F5F7FF"/>
          <circle cx="12" cy="7" r="2.2" fill="#6BAAFF"/>
          <circle cx="17" cy="7" r="2.2" fill="#F5F7FF"/>
          <circle cx="7" cy="12" r="2.2" fill="#8B5CFF"/>
          <circle cx="12" cy="12" r="2.2" fill="#F5F7FF"/>
          <circle cx="17" cy="12" r="2.2" fill="#8B5CFF"/>
          <circle cx="7" cy="17" r="2.2" fill="#F5F7FF"/>
          <circle cx="12" cy="17" r="2.2" fill="#6BAAFF"/>
          <circle cx="17" cy="17" r="2.2" fill="#F5F7FF"/>
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" fill="#E34F26"/>
          <path d="M16 7H8l.3 3.2H15l-.4 4.3-2.6.9-2.6-.9-.2-1.9" stroke="#F5F7FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" fill="#264DE4"/>
          <path d="M8 7h8l-.6 6.8L12 15.2l-3.4-1.4" stroke="#F5F7FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M9.5 3h5M10.5 3v5.5L5.5 18a2 2 0 001.8 2.9h9.4a2 2 0 001.8-2.9l-5-9.5V3" stroke="#F5F7FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7.8 14.5h8.4" stroke="#6BAAFF" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="#00758F" strokeWidth="1.7"/>
          <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" stroke="#F29111" strokeWidth="1.7"/>
          <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" stroke="#00758F" strokeWidth="1.4"/>
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032"/>
          <circle cx="12" cy="8.5" r="1.4" fill="#F5F7FF"/>
          <circle cx="12" cy="15.5" r="1.4" fill="#F5F7FF"/>
          <circle cx="15.5" cy="12" r="1.4" fill="#F5F7FF"/>
          <path d="M12 9.9v4.2M12.8 9.5l2 2" stroke="#F5F7FF" strokeWidth="1.2"/>
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#F5F7FF" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0112 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9v2.81c0 .27.18.6.69.49A10.22 10.22 0 0022 12.23C22 6.58 17.52 2 12 2z"/>
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M16.5 3L21 5.2v13.6L16.5 21 3 12l13.5-9z" fill="#007ACC" fillOpacity="0.25"/>
          <path d="M16.5 3v18L21 18.8V5.2L16.5 3z" fill="#23A9F2"/>
          <path d="M16.5 7L4 16.5M16.5 17L4 7.5" stroke="#368BFF" strokeWidth="2.1" strokeLinecap="round"/>
        </svg>
      );
    case 'ubuntu':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#E95420"/>
          <circle cx="12" cy="12" r="4.2" stroke="#F5F7FF" strokeWidth="1.5"/>
          <circle cx="12" cy="6.2" r="1.4" fill="#F5F7FF"/>
          <circle cx="7" cy="15" r="1.4" fill="#F5F7FF"/>
          <circle cx="17" cy="15" r="1.4" fill="#F5F7FF"/>
        </svg>
      );
    case 'jupyter':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="8.5" ry="4" stroke="#F37626" strokeWidth="1.7" transform="rotate(-14 12 12)"/>
          <circle cx="6.5" cy="5.5" r="1.7" fill="#929BAF"/>
          <circle cx="17.5" cy="18.5" r="1.9" fill="#929BAF"/>
          <circle cx="17.5" cy="6.5" r="1.2" fill="#F37626"/>
        </svg>
      );
    default:
      return null;
  }
}