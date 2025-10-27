import { useState, useEffect } from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import { BilingualViewer } from '@/components/bilingual-viewer';
import { sampleContent } from '@/lib/sample-content';
import type { BilingualContent } from '@/lib/types';

// Extend Window interface to support content injection
declare global {
  interface Window {
    BILINGUAL_CONTENT?: BilingualContent;
    updateContent?: (content: BilingualContent) => void;
    loadContentFromUrl?: (url: string) => Promise<void>;
  }
}

function App() {
  const [content, setContent] = useState<BilingualContent>(
    // Try to load from window.BILINGUAL_CONTENT first, fallback to sample
    window.BILINGUAL_CONTENT || sampleContent
  );

  useEffect(() => {
    // Expose API for external content injection
    window.updateContent = (newContent: BilingualContent) => {
      setContent(newContent);
    };

    // Expose API for loading content from URL
    window.loadContentFromUrl = async (url: string) => {
      try {
        const response = await fetch(url);
        const data = await response.json();
        setContent(data);
      } catch (error) {
        console.error('Failed to load content from URL:', error);
      }
    };

    // Check if content was provided via window object after mount
    if (window.BILINGUAL_CONTENT && window.BILINGUAL_CONTENT !== content) {
      setContent(window.BILINGUAL_CONTENT);
    }

    return () => {
      // Cleanup
      delete window.updateContent;
      delete window.loadContentFromUrl;
    };
  }, []);

  return (
    <ThemeProvider defaultTheme="light" storageKey="bilingual-viewer-theme">
      <div className="min-h-screen bg-background">
        <BilingualViewer content={content} />
      </div>
    </ThemeProvider>
  );
}

export default App;
