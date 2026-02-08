import { Languages } from "lucide-react";
import { useEffect, useState, useMemo } from "react";

/**
 * Language Selector Component
 * Integrates with Google Translate Widget for multilingual support
 * Uses robust initialization logic matching the main dashboard Header.
 */
interface LanguageSelectorProps {
  className?: string;
}

export const LanguageSelector = ({ className }: LanguageSelectorProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Generate a unique ID for this instance to prevent conflicts upon re-mounting
  const WIDGET_ID = useMemo(() => `google_translate_element_${Math.random().toString(36).substr(2, 9)}`, []);

  useEffect(() => {
    // Initialize Google Translate widget
    const initializeGoogleTranslate = () => {
      const element = document.getElementById(WIDGET_ID);
      if (!element) return;

      // Clear any existing content to ensure fresh render on navigation
      element.innerHTML = '';

      if (window.google && window.google.translate) {
        try {
          new window.google.translate.TranslateElement({
            pageLanguage: 'en',
            includedLanguages: 'en,hi,bn,te,mr,ta,gu,ur,kn,ml,or,pa,as',
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false
          }, WIDGET_ID);
          console.log('✅ Google Translate widget initialized successfully with ID:', WIDGET_ID);
          setIsLoaded(true);
        } catch (error) {
          console.error('❌ Failed to initialize Google Translate:', error);
          // Even if it fails (e.g. already initialized), we mark as loaded so the icon doesn't pulse forever
          setIsLoaded(true);
        }
      }
    };

    // Check if script is already present
    const existingScript = document.querySelector('script[src*="translate.google.com/translate_a/element.js"]');

    if (!existingScript) {
      const script = document.createElement('script');
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);

      // Define global callback if not exists
      if (!window.googleTranslateElementInit) {
        window.googleTranslateElementInit = initializeGoogleTranslate;
      }
    }

    // Try to initialize immediately if Google Translate is loaded
    if (window.google && window.google.translate) {
      setTimeout(initializeGoogleTranslate, 500); // 500ms delay to ensure DOM is ready during navigation
    } else {
      // Wait for Google Translate script to load
      let attempts = 0;
      const checkGoogleTranslate = setInterval(() => {
        attempts++;
        if (window.google && window.google.translate) {
          clearInterval(checkGoogleTranslate);
          initializeGoogleTranslate();
        } else if (attempts > 50) {
          // Stop after 5 seconds
          clearInterval(checkGoogleTranslate);
          console.warn('⚠️ Google Translate script failed to load');
        }
      }, 100);
    }
  }, [WIDGET_ID]);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Only show icon if NOT loaded yet (placeholder) */}
      {!isLoaded && <Languages className="w-4 h-4 text-slate-400 animate-pulse" />}

      <div id={WIDGET_ID} className="translate-widget min-w-[30px] flex items-center"></div>
    </div>
  );
};

// TypeScript declarations for Google Translate
declare global {
  interface Window {
    google: {
      translate: {
        TranslateElement: {
          new(
            config: {
              pageLanguage: string;
              includedLanguages: string;
              layout: any;
              autoDisplay: boolean;
            },
            elementId: string
          ): void;
          InlineLayout: {
            SIMPLE: any;
          };
        };
      };
    };
    googleTranslateElementInit?: () => void;
  }
}
