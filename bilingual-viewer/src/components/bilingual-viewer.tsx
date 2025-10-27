import { useState, useRef, useEffect } from 'react';
import {
  Moon,
  Sun,
  Languages,
  Eye,
  EyeOff,
  Lightbulb,
  MessageCircle,
  HelpCircle,
  Sparkles,
  FileText,
  Github,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useTheme } from '@/components/theme-provider';
import type { BilingualContent, DisplayMode, InsightItem } from '@/lib/types';
import { cn } from '@/lib/utils';

interface BilingualViewerProps {
  content: BilingualContent;
}

const InsightIcon = ({ type }: { type: InsightItem['type'] }) => {
  const iconClass = 'h-3.5 w-3.5';
  switch (type) {
    case 'observation':
      return <Eye className={iconClass} />;
    case 'analysis':
      return <Lightbulb className={iconClass} />;
    case 'question':
      return <HelpCircle className={iconClass} />;
    case 'suggestion':
      return <Sparkles className={iconClass} />;
  }
};

const InsightTypeLabel = ({ type }: { type: InsightItem['type'] }) => {
  const labels = {
    observation: 'Observation',
    analysis: 'Analysis',
    question: 'Question',
    suggestion: 'Suggestion',
  };
  return labels[type];
};

export function BilingualViewer({ content }: BilingualViewerProps) {
  const [displayMode, setDisplayMode] = useState<DisplayMode>('both');
  const [showInsights, setShowInsights] = useState(true);
  const [hoveredParagraphs, setHoveredParagraphs] = useState<string[]>([]);
  const [hoveredInsightIndex, setHoveredInsightIndex] = useState<number | null>(null);
  const [showRawContent, setShowRawContent] = useState(false);
  const [showBadge, setShowBadge] = useState(true);
  const { theme, setTheme } = useTheme();

  const paragraphRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const insightRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const contentScrollRef = useRef<HTMLDivElement | null>(null);
  const insightScrollRef = useRef<HTMLDivElement | null>(null);
  const isScrollingSynced = useRef(false);
  const scrollTimeoutRef = useRef<number | undefined>(undefined);

  const insights = content.insights || [];

  // Helper: Get paragraph IDs in range
  const getParagraphsInRange = (start: string, end?: string): string[] => {
    const startIndex = content.paragraphs.findIndex((p) => p.id === start);
    if (startIndex === -1) return [];

    if (!end) return [start];

    const endIndex = content.paragraphs.findIndex((p) => p.id === end);
    if (endIndex === -1) return [start];

    return content.paragraphs
      .slice(startIndex, endIndex + 1)
      .map((p) => p.id);
  };

  // Helper: Get insights for a paragraph
  const getInsightsForParagraph = (paragraphId: string): number[] => {
    return insights
      .map((insight, index) => {
        const range = getParagraphsInRange(
          insight.paragraphRange.start,
          insight.paragraphRange.end
        );
        return range.includes(paragraphId) ? index : -1;
      })
      .filter((index) => index !== -1);
  };

  // Handle hovering over paragraph
  const handleParagraphHover = (paragraphId: string | null) => {
    if (!paragraphId) {
      setHoveredParagraphs([]);
      return;
    }
    setHoveredParagraphs([paragraphId]);
  };

  // Handle hovering over insight
  const handleInsightHover = (insightIndex: number | null) => {
    setHoveredInsightIndex(insightIndex);

    if (insightIndex === null) {
      setHoveredParagraphs([]);
      return;
    }

    const insight = insights[insightIndex];
    if (!insight) return;

    const range = getParagraphsInRange(
      insight.paragraphRange.start,
      insight.paragraphRange.end
    );
    setHoveredParagraphs(range);
  };

  // Scroll synchronization: Bidirectional sync between content and insights
  useEffect(() => {
    const contentScroll = contentScrollRef.current;
    const insightScroll = insightScrollRef.current;

    if (!contentScroll || !insightScroll) return;

    const handleContentScroll = () => {
      // If currently in a programmatic scroll, ignore this event
      if (isScrollingSynced.current) return;

      // Clear any pending scroll sync
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      // Debounce: wait for user to stop scrolling
      scrollTimeoutRef.current = setTimeout(() => {
        // Find first visible paragraph
        const viewportHeight = contentScroll.clientHeight;
        let firstVisibleParagraph: string | null = null;

        for (const p of content.paragraphs) {
          const el = paragraphRefs.current[p.id];
          if (!el) continue;

          const rect = el.getBoundingClientRect();
          const containerRect = contentScroll.getBoundingClientRect();

          if (rect.top >= containerRect.top && rect.top <= containerRect.top + viewportHeight / 2) {
            firstVisibleParagraph = p.id;
            break;
          }
        }

        if (!firstVisibleParagraph) return;

        // Find first insight for this paragraph
        const insightIndices = getInsightsForParagraph(firstVisibleParagraph);
        if (insightIndices.length === 0) return;

        const firstInsightIndex = insightIndices[0];
        const insightEl = insightRefs.current[firstInsightIndex];

        if (insightEl) {
          // Lock to prevent reverse sync
          isScrollingSynced.current = true;
          insightEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

          // Unlock after animation completes (~500ms for smooth scroll)
          setTimeout(() => {
            isScrollingSynced.current = false;
          }, 600);
        }
      }, 150); // Debounce delay
    };

    const handleInsightScroll = () => {
      // If currently in a programmatic scroll, ignore this event
      if (isScrollingSynced.current) return;

      // Clear any pending scroll sync
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      // Debounce: wait for user to stop scrolling
      scrollTimeoutRef.current = setTimeout(() => {
        // Find first visible insight
        const insightViewportHeight = insightScroll.clientHeight;
        const insightContainerRect = insightScroll.getBoundingClientRect();

        let firstVisibleInsightIndex: number | null = null;

        for (let i = 0; i < insights.length; i++) {
          const el = insightRefs.current[i];
          if (!el) continue;

          const rect = el.getBoundingClientRect();

          if (rect.top >= insightContainerRect.top && rect.top <= insightContainerRect.top + insightViewportHeight / 2) {
            firstVisibleInsightIndex = i;
            break;
          }
        }

        if (firstVisibleInsightIndex === null) return;

        // Get the paragraph range for this insight
        const insight = insights[firstVisibleInsightIndex];
        const paragraphId = insight.paragraphRange.start;
        const paragraphEl = paragraphRefs.current[paragraphId];

        if (paragraphEl) {
          // Lock to prevent reverse sync
          isScrollingSynced.current = true;
          paragraphEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

          // Unlock after animation completes (~500ms for smooth scroll)
          setTimeout(() => {
            isScrollingSynced.current = false;
          }, 600);
        }
      }, 150); // Debounce delay
    };

    contentScroll.addEventListener('scroll', handleContentScroll);
    insightScroll.addEventListener('scroll', handleInsightScroll);
    return () => {
      contentScroll.removeEventListener('scroll', handleContentScroll);
      insightScroll.removeEventListener('scroll', handleInsightScroll);
      // Clean up any pending timeouts
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [content.paragraphs, insights]);

  const toggleDisplayMode = () => {
    const modes: DisplayMode[] = ['both', 'primary', 'secondary'];
    const currentIndex = modes.indexOf(displayMode);
    setDisplayMode(modes[(currentIndex + 1) % modes.length]);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  // Check if a paragraph is highlighted
  const isParagraphHighlighted = (paragraphId: string) => {
    return hoveredParagraphs.includes(paragraphId);
  };

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="flex items-center justify-between px-16 py-3">
            <div className="flex items-center space-x-3">
              <h1 className="text-sm font-medium text-muted-foreground">
                Bilingual Content Viewer
              </h1>
              <a
                href="https://github.com/pandazki/blessed-skills"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDisplayMode}
              >
                <Languages className="h-4 w-4" />
              </Button>
              <Separator orientation="vertical" className="h-6" />
              {content.rawContent && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowRawContent(true)}
                  >
                    <FileText className="h-4 w-4" />
                  </Button>
                  <Separator orientation="vertical" className="h-6" />
                </>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowInsights(!showInsights)}
              >
                {showInsights ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
              <Button variant="ghost" size="sm" onClick={toggleTheme}>
                {theme === 'light' ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4" />
                )}
              </Button>
            </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Content Area */}
        <ScrollArea
          className="flex-1"
          ref={(node) => {
            if (node) contentScrollRef.current = node.querySelector('[data-radix-scroll-area-viewport]');
          }}
        >
          <article className="mx-auto px-8 py-12 max-w-7xl">
            {/* Title */}
            <div className="mb-16 space-y-3 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
              {(displayMode === 'both' || displayMode === 'primary') && (
                <h1 className="text-5xl font-light tracking-tight leading-tight">
                  {content.title.primary}
                </h1>
              )}
              {displayMode === 'both' && (
                <h2 className="text-3xl font-light tracking-tight text-muted-foreground leading-relaxed">
                  {content.title.secondary}
                </h2>
              )}
              {displayMode === 'secondary' && (
                <h1 className="text-5xl font-light tracking-tight leading-tight">
                  {content.title.secondary}
                </h1>
              )}
            </div>

            <Separator className="mb-12" />

            {/* Paragraphs */}
            <div className="space-y-10">
              {content.paragraphs.map((paragraph, index) => {
                const isHighlighted = isParagraphHighlighted(paragraph.id);
                const hasActiveInsights = hoveredParagraphs.length > 0;

                return (
                  <div
                    key={paragraph.id}
                    ref={(el) => { paragraphRefs.current[paragraph.id] = el; }}
                    className={cn(
                      'paragraph-container group relative',
                      'animate-in fade-in-0 slide-in-from-bottom-4',
                      'transition-all duration-300 ease-out'
                    )}
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animationFillMode: 'backwards',
                    }}
                    onMouseEnter={() => handleParagraphHover(paragraph.id)}
                    onMouseLeave={() => handleParagraphHover(null)}
                  >
                    {/* Hover/Highlight indicator */}
                    <div
                      className={cn(
                        'absolute -left-6 top-0 bottom-0 w-1 rounded-full bg-primary',
                        'transition-all duration-300 ease-out',
                        isHighlighted
                          ? 'opacity-100 scale-y-100'
                          : 'opacity-0 scale-y-50'
                      )}
                    />

                    <div className="space-y-3">
                      {/* Primary text */}
                      {(displayMode === 'both' || displayMode === 'primary') && (
                        <p
                          className={cn(
                            'text-base leading-relaxed transition-all duration-300',
                            isHighlighted && 'text-foreground',
                            !isHighlighted &&
                              hasActiveInsights &&
                              'text-muted-foreground/50'
                          )}
                        >
                          {paragraph.primary}
                        </p>
                      )}

                      {/* Secondary text (inline style) */}
                      {displayMode === 'both' && (
                        <p
                          className={cn(
                            'text-sm leading-relaxed text-muted-foreground',
                            'pl-4 border-l-2 border-muted transition-all duration-300',
                            isHighlighted && 'border-primary/50 text-muted-foreground'
                          )}
                        >
                          {paragraph.secondary}
                        </p>
                      )}

                      {displayMode === 'secondary' && (
                        <p
                          className={cn(
                            'text-base leading-relaxed transition-all duration-300',
                            isHighlighted && 'text-foreground',
                            !isHighlighted &&
                              hasActiveInsights &&
                              'text-muted-foreground/50'
                          )}
                        >
                          {paragraph.secondary}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary with improved styling */}
            {content.summary && (
              <div className="mt-16 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
                <Separator className="mb-8" />
                <div className="space-y-6">
                  <h2 className="text-xl font-medium tracking-tight">Summary</h2>
                  <div className="relative p-8 rounded-xl bg-gradient-to-br from-muted/40 via-muted/20 to-transparent border-2 border-border/50 shadow-sm backdrop-blur-sm">
                    {/* Decorative corner accent */}
                    <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/30 rounded-tl-xl" />
                    <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary/30 rounded-br-xl" />

                    <div className="space-y-4 relative">
                      {(displayMode === 'both' || displayMode === 'primary') && (
                        <p className="text-sm leading-relaxed font-medium">
                          {content.summary.primary}
                        </p>
                      )}
                      {displayMode === 'both' &&
                        content.summary.secondary &&
                        content.summary.secondary !== content.summary.primary && (
                        <>
                          <Separator className="opacity-30" />
                          <p className="text-xs leading-relaxed text-muted-foreground">
                            {content.summary.secondary}
                          </p>
                        </>
                      )}
                      {displayMode === 'secondary' && (
                        <p className="text-sm leading-relaxed font-medium">
                          {content.summary.secondary}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Global Analysis */}
            {content.globalAnalysis && content.globalAnalysis.length > 0 && (
              <div className="mt-16 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
                <Separator className="mb-8" />
                <div className="space-y-8">
                  <h2 className="text-xl font-medium tracking-tight">Deep Analysis</h2>
                  <div className="space-y-6">
                    {content.globalAnalysis.map((analysis, index) => (
                      <div
                        key={index}
                        className="space-y-3 p-5 rounded-lg bg-accent/30 border border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-sm"
                      >
                        <h3 className="text-sm font-medium tracking-tight flex items-center gap-2">
                          <MessageCircle className="h-4 w-4 text-primary" />
                          {analysis.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {analysis.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </article>
        </ScrollArea>

        {/* Right: AI Insights Sidebar */}
        {showInsights && insights.length > 0 && (
          <>
            <Separator orientation="vertical" />
            <aside className="w-96 overflow-hidden flex flex-col">
              <div className="p-4 border-b bg-muted/20">
                <h2 className="text-sm font-medium tracking-tight">AI Insights</h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Hover over insights or paragraphs
                </p>
              </div>
              <ScrollArea
                className="flex-1"
                ref={(node) => {
                  if (node) insightScrollRef.current = node.querySelector('[data-radix-scroll-area-viewport]');
                }}
              >
                <div className="p-6 space-y-4">
                  {insights.map((insight, index) => {
                    const isHovered = hoveredInsightIndex === index;
                    const isRelated = hoveredParagraphs.length > 0 &&
                      getParagraphsInRange(insight.paragraphRange.start, insight.paragraphRange.end)
                        .some(id => hoveredParagraphs.includes(id));

                    return (
                      <div
                        key={index}
                        ref={(el) => { insightRefs.current[index] = el; }}
                        className={cn(
                          'p-4 rounded-lg border transition-all duration-300 cursor-pointer',
                          isHovered || isRelated
                            ? 'bg-card border-primary/30 shadow-md'
                            : 'bg-muted/30 border-transparent hover:border-border/50'
                        )}
                        onMouseEnter={() => handleInsightHover(index)}
                        onMouseLeave={() => handleInsightHover(null)}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={cn(
                              'mt-0.5 transition-colors duration-300',
                              isHovered || isRelated ? 'text-primary' : 'text-muted-foreground'
                            )}
                          >
                            <InsightIcon type={insight.type} />
                          </div>
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary" className="text-xs font-normal">
                                <InsightTypeLabel type={insight.type} />
                              </Badge>
                              {insight.paragraphRange.end && (
                                <span className="text-xs text-muted-foreground">
                                  ¶{content.paragraphs.findIndex(p => p.id === insight.paragraphRange.start) + 1}
                                  -
                                  {content.paragraphs.findIndex(p => p.id === insight.paragraphRange.end) + 1}
                                </span>
                              )}
                              {!insight.paragraphRange.end && (
                                <span className="text-xs text-muted-foreground">
                                  ¶{content.paragraphs.findIndex(p => p.id === insight.paragraphRange.start) + 1}
                                </span>
                              )}
                            </div>
                            <p className="text-xs leading-relaxed text-foreground/90">
                              {insight.content}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </aside>
          </>
        )}
      </div>

      {/* Raw Content Dialog */}
      <Dialog open={showRawContent} onOpenChange={setShowRawContent}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Raw Content</DialogTitle>
            <DialogDescription>
              Original unprocessed text content
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-[60vh] w-full rounded-md border p-4">
            <pre className="text-sm font-mono whitespace-pre-wrap break-words">
              {content.rawContent}
            </pre>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Bottom right corner badge */}
      {showBadge && (
        <div className="fixed bottom-4 right-4 z-50 group">
          <div className="relative flex items-center gap-2 bg-muted/50 hover:bg-muted/80 backdrop-blur-sm rounded-tl-lg rounded-bl-lg border-t border-l border-b border-border/50 pr-2 pl-3 py-1.5 transition-all">
            {/* Content */}
            <a
              href="https://github.com/pandazki/blessed-skills"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-3 w-3" />
              <span>Build Your Own</span>
            </a>

            {/* Close button */}
            <button
              onClick={() => setShowBadge(false)}
              className="flex items-center justify-center text-muted-foreground/50 hover:text-muted-foreground transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
