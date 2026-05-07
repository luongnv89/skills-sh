import { ArrowRight } from 'lucide-react';

const ASCII_LOGO = `███████╗██╗  ██╗██╗██╗     ██╗     ███████╗
██╔════╝██║ ██╔╝██║██║     ██║     ██╔════╝
███████╗█████╔╝ ██║██║     ██║     ███████╗
╚════██║██╔═██╗ ██║██║     ██║     ╚════██║
███████║██║  ██╗██║███████╗███████╗███████║
╚══════╝╚═╝  ╚═╝╚═╝╚══════╝╚══════╝╚══════╝`;

interface HeroProps {
  onExploreClick: () => void;
}

export function Hero({ onExploreClick }: HeroProps) {
  return (
    <section className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8 lg:gap-14">
          <div className="flex items-start justify-center lg:justify-start">
            <pre className="text-[10px] sm:text-[12px] lg:text-[14px] tracking-[-1px] leading-[125%] text-muted-foreground/60 select-none whitespace-pre font-mono overflow-x-auto">
              {ASCII_LOGO}
            </pre>
          </div>

          <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-4 lg:gap-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-foreground">
              The Agent Skills Directory
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground max-w-lg">
              Browse and discover AI agent skills. Find capabilities for your AI assistant.
            </p>

            <button
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-background font-medium text-sm rounded-md hover:bg-foreground/90 transition-colors"
            >
              Explore Skills
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}