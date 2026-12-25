import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import { ChatProvider } from "./components/chat/ChatProvider";
import LoadingScreen from "./components/LoadingScreen";

const queryClient = new QueryClient();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide loader after content is ready (sections mounted) or timeout
    const contentTimer = setTimeout(() => setIsLoading(false), 8000);
    return () => clearTimeout(contentTimer);
  }, []);

  // Initialize loading state tracking - only show preloader on initial load/hard reload
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // If this is a fresh visit (not previously tracked), show the preloader
    const previouslyVisited = localStorage.getItem('portfolio_visited');
    if (!previouslyVisited) {
      localStorage.setItem('portfolio_visited', '1');
      // Stay in loading state - LoadingScreen will manage its own timing
    }
  }, []);

  if (isLoading) return <LoadingScreen isLoading={isLoading} />;

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {/* Outer wrapper preventing overflow */}
          <div className="relative w-full max-w-full overflow-x-clip">
            <style>{`
              #subject,
              #message,
              #name,
              #email {
                background-color: hsl(var(--background));
                border-color: hsl(var(--input));
                color: hsl(var(--foreground));
                caret-color: hsl(var(--foreground));
              }

              #subject::placeholder,
              #message::placeholder,
              #name::placeholder,
              #email::placeholder {
                color: hsl(var(--muted-foreground));
                opacity: 1;
              }

              #subject:focus-visible,
              #message:focus-visible,
              #name:focus-visible,
              #email:focus-visible {
                border-color: hsl(var(--ring));
                outline: 2px solid hsl(var(--ring) / 0.45);
                outline-offset: 1px;
              }

              #subject:disabled,
              #message:disabled,
              #name:disabled,
              #email:disabled,
              #subject[readonly],
              #message[readonly],
              #name[readonly],
              #email[readonly] {
                background-color: hsl(var(--muted));
                color: hsl(var(--muted-foreground));
                cursor: not-allowed;
              }

              #subject:autofill,
              #message:autofill,
              #name:autofill,
              #email:autofill,
              #subject:-webkit-autofill,
              #message:-webkit-autofill,
              #name:-webkit-autofill,
              #email:-webkit-autofill,
              #subject:-webkit-autofill:hover,
              #message:-webkit-autofill:hover,
              #name:-webkit-autofill:hover,
              #email:-webkit-autofill:hover,
              #subject:-webkit-autofill:focus,
              #message:-webkit-autofill:focus,
              #name:-webkit-autofill:focus,
              #email:-webkit-autofill:focus {
                -webkit-text-fill-color: hsl(var(--foreground));
                caret-color: hsl(var(--foreground));
                box-shadow: 0 0 0 1000px hsl(var(--background)) inset;
              }
            `}</style>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <ChatProvider>
                {/* Responsive container: prevents any child element from exceeding viewport */}
                <div className="mx-auto w-full min-w-0 max-w-[100vw] px-4 sm:px-6 lg:px-8">
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:slug" element={<BlogPost />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </div>
              </ChatProvider>
            </BrowserRouter>
          </div>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
};

export default App;
