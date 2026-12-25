
import { useEffect, useState, type ReactNode } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Calendar, Clock, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { blogPosts, type BlogPostRecord } from '@/data/blogData';

const ArticleHeading = ({ emoji, children }: { emoji: string; children: ReactNode }) => (
  <h2 className="mt-10 mb-4 flex items-start gap-3 text-2xl font-bold text-foreground">
    <span className="mt-0.5 text-xl" aria-hidden="true">{emoji}</span>
    <span>{children}</span>
  </h2>
);

const ArticleCallout = ({ children }: { children: ReactNode }) => (
  <blockquote className="my-8 rounded-xl border border-primary/20 bg-secondary/40 px-5 py-4 text-foreground shadow-sm">
    {children}
  </blockquote>
);

const ArticlePointGrid = ({ points }: { points: { title: string; text: string }[] }) => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    {points.map((point) => (
      <div key={point.title} className="rounded-xl border border-border/70 bg-card p-5">
        <h3 className="mb-2 text-base font-semibold text-foreground">{point.title}</h3>
        <p className="m-0 text-base leading-7 text-muted-foreground">{point.text}</p>
      </div>
    ))}
  </div>
);

const ArticleSteps = ({ steps }: { steps: { title: string; text: string }[] }) => (
  <ol className="grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
    {steps.map((step, index) => (
      <li key={step.title} className="flex gap-4 rounded-xl border border-border/70 bg-card p-5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          {index + 1}
        </span>
        <div>
          <h3 className="mb-1 text-base font-semibold text-foreground">{step.title}</h3>
          <p className="m-0 text-base leading-7 text-muted-foreground">{step.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPostRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate loading from an API
    setIsLoading(true);
    
    setTimeout(() => {
      if (slug) {
        const foundPost = blogPosts.find(post =>
          post.slug === slug || post.id.toString() === slug
        );
        setPost(foundPost);
      }
      setIsLoading(false);
    }, 300);
  }, [slug]);
  
  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 pt-32 container">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-secondary/40 rounded w-2/3 mx-auto"></div>
            <div className="h-4 bg-secondary/40 rounded w-1/2 mx-auto"></div>
            <div className="h-64 bg-secondary/40 rounded-lg"></div>
            <div className="space-y-3">
              <div className="h-4 bg-secondary/40 rounded"></div>
              <div className="h-4 bg-secondary/40 rounded"></div>
              <div className="h-4 bg-secondary/40 rounded w-5/6"></div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  if (!post) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 pt-32 container flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold mb-4">Blog Post Not Found</h2>
          <p className="text-muted-foreground mb-6">The blog post you're looking for doesn't exist or has been removed.</p>
          <Button asChild>
            <Link to="/blog">Back to All Posts</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-16">
        <div className="container mb-8">
          <Link to="/blog">
            <Button variant="ghost" className="gap-2">
              <ChevronLeft size={16} />
              Back to All Posts
            </Button>
          </Link>
        </div>
        
        <article className="container max-w-4xl">
          <ScrollReveal>
            <Badge className="mb-4">{post.category}</Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
            
            <div className="flex flex-wrap gap-4 items-center text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                <span>{post.date}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Clock size={14} />
                <span>{post.readTime}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <User size={14} />
                <span>{post.author}</span>
              </div>
            </div>
          </ScrollReveal>
          
          {post.relatedResources && post.relatedResources.length > 0 && (
            <ScrollReveal>
              <div className="mt-10 rounded-xl border border-border/70 bg-card p-5">
                <h3 className="mb-4 text-lg font-semibold">Related Resources</h3>
                <div className="flex flex-wrap gap-2">
                  {post.relatedResources.map((resource) => (
                    <a
                      key={resource.url}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-border bg-secondary/40 px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/50 hover:bg-secondary"
                    >
                      {resource.label}
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          )}

          <ScrollReveal>
            <div className="rounded-xl overflow-hidden mb-8">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-auto object-cover aspect-video"
              />
            </div>
          </ScrollReveal>
          
          <ScrollReveal>
            <div className="prose prose-lg dark:prose-invert mx-auto max-w-3xl">
              {post.id === 1 ? (
                <>
                  <p className="lead">{post.excerpt}</p>
                  <p>
                    Browse visual explorations on the{" "}
                    <a href="https://dribbble.com/tags/glassmorphism" target="_blank" rel="noopener noreferrer">
                      Dribbble Glassmorphism Tag
                    </a>{" "}
                    for real-world examples of translucent surfaces and layered cards.
                  </p>
                  <ArticleHeading emoji="🧭">Why This Topic Matters</ArticleHeading>
                  <p>Good interfaces help people orient, trust, and finish tasks without friction. Visual identity matters, but a strong product still needs predictable layouts, fast rendering, and clear interactions.</p>
                  <p>Connect each effect to a purpose. Glass surfaces can separate floating controls from scrolling content; they should not be used as decoration that weakens contrast or adds unnecessary rendering cost.</p>
                  <ArticleCallout><strong>Key takeaway:</strong> Use visual styles to improve hierarchy and surface separation, not as defaults for every control.</ArticleCallout>
                  <ArticleHeading emoji="🧩">Key Points to Consider</ArticleHeading>
                  <ArticlePointGrid points={[
                    { title: "Glassmorphism", text: "Use translucent panels for floating toolbars, drawers, and overlays. Pair blur with crisp borders and high-contrast text." },
                    { title: "Neumorphism", text: "Use soft surfaces sparingly for tactile controls. Keep interaction boundaries visible with accessible contrast and focus states." },
                    { title: "Bento grids", text: "Group mixed metrics and feature previews with clear spans, consistent gaps, and a predictable mobile reading order." },
                    { title: "Design tokens", text: "Name blur, elevation, spacing, and color values once so Figma and CSS stay aligned across themes." }
                  ]} />
                  <ArticleHeading emoji="📊">Pattern Comparison</ArticleHeading>
                  <ArticlePointGrid points={[
                    { title: "Glassmorphism", text: "Best for floating overlays and media cards. Watch for low contrast over busy backgrounds." },
                    { title: "Neumorphism", text: "Best for small tactile controls. Watch for unclear boundaries and weak focus states." },
                    { title: "Bento grids", text: "Best for dashboards and portfolio hubs. Watch for uneven heights and clutter on mobile." },
                    { title: "Tokenized minimalism", text: "Best for dense workflows and forms. Watch for flat hierarchy and generic styling." }
                  ]} />
                  <ArticleHeading emoji="🎯">Practical Applications</ArticleHeading>
                  <ArticleSteps steps={[
                    { title: "Audit contrast", text: "Verify translucent and soft surfaces in both light and dark themes before approval." },
                    { title: "Constrain elevation", text: "Use clear tiers for the canvas, cards, and floating controls." },
                    { title: "Standardize tokens", text: "Map blur, border, shadow, and spacing values to shared design tokens." },
                    { title: "Test small screens", text: "Check stacking order, card heights, line length, and touch targets." }
                  ]} />
                  <ArticleHeading emoji="✨">Conclusion</ArticleHeading>
                  <p>The strongest trends reward restraint over ornament. Clear hierarchy, accessible contrast, and maintainable code matter more than applying every visible style at once.</p>
                </>
              ) : post.id === 2 ? (
                <>
                  <p className="lead">{post.excerpt}</p>
                  <ArticleHeading emoji="⚡">Why This Topic Matters</ArticleHeading>
                  <p>Users expect applications to feel instant. Delays in rendering or interaction make a well-designed interface feel slow. React is fast out of the box, but more components, deeper state, and heavier dependencies can increase unnecessary work.</p>
                  <ArticleCallout>Good React performance starts with doing less work: ship only the JavaScript needed now, and re-render only the components whose displayed data changed.</ArticleCallout>
                  <ArticleHeading emoji="🧩">Key Points to Consider</ArticleHeading>
                  <ArticlePointGrid points={[
                    { title: "Keep state local", text: "Place state in the smallest component that needs it so unrelated sections do not re-render." },
                    { title: "Split code", text: "Lazy-load routes and heavy components so users avoid downloading features they have not opened." },
                    { title: "Memoize strategically", text: "Use memo and callback tools for real bottlenecks, not for every function or component." },
                    { title: "Virtualize long lists", text: "Render only visible rows or cards when lists contain hundreds or thousands of items." }
                  ]} />
                  <ArticleHeading emoji="🎯">Practical Applications</ArticleHeading>
                  <ArticleSteps steps={[
                    { title: "Measure first", text: "Use React DevTools Profiler to find real render and interaction bottlenecks." },
                    { title: "Isolate input state", text: "Keep search state near the input instead of lifting it through the full dashboard." },
                    { title: "Defer media", text: "Use native lazy loading for images and defer nonessential browser work." },
                    { title: "Audit dependencies", text: "Replace heavy packages and debounce expensive network requests where appropriate." }
                  ]} />
                  <ArticleHeading emoji="✨">Conclusion</ArticleHeading>
                  <p>Fast React applications come from clear component boundaries, route-based code splitting, and evidence-led optimization. Measure, tune the largest bottleneck, and keep the architecture easy to maintain.</p>
                </>
              ) : post.id === 3 ? (
                <>
                  <p className="lead">{post.excerpt}</p>
                  <ArticleHeading emoji="🧱">Why This Topic Matters</ArticleHeading>
                  <p>As products grow, visual and behavioral inconsistencies appear quickly. One screen may use a different shade of blue, another may have inconsistent button corners, and components may behave differently across devices.</p>
                  <p>A design system establishes a shared library of components, design tokens, and guidelines. Teams spend less time re-solving interface decisions and more time improving real user outcomes.</p>
                  <ArticleCallout>A good design system is a foundation for faster, more cohesive work, not a rigid rulebook that removes creativity.</ArticleCallout>
                  <ArticleHeading emoji="🧩">Key Points to Consider</ArticleHeading>
                  <ArticlePointGrid points={[
                    { title: "Start with tokens", text: "Define colors, typography, spacing, and radius once, then reference them across Figma and code." },
                    { title: "Build accessible components", text: "Include keyboard navigation, focus states, and contrast from the start." },
                    { title: "Document the why", text: "Explain when to use patterns, where misuse is risky, and which examples represent the approved approach." },
                    { title: "Keep it living", text: "Version changes, deprecate old patterns, and make improvements easy for the whole team." }
                  ]} />
                  <ArticleHeading emoji="🎯">Practical Applications</ArticleHeading>
                  <ArticleSteps steps={[
                    { title: "Reuse approved components", text: "Reduce handoff friction by matching design components to their production equivalents." },
                    { title: "Standardize tokens", text: "Propagate brand or dark-mode changes through a few shared values." },
                    { title: "Use real examples", text: "Document patterns with complete workflows, not isolated screenshots." },
                    { title: "Review regularly", text: "Include design and engineering in a recurring system maintenance process." }
                  ]} />
                  <ArticleHeading emoji="✨">Conclusion</ArticleHeading>
                  <p>Start small with core colors, typography, and frequently used components. A design system becomes more valuable with every feature it supports, helping teams ship consistently and reduce avoidable UI bugs.</p>
                </>
              ) : (
                <>
                  <p className="lead">{post.excerpt}</p>
                  <ArticleHeading emoji="📝">Why This Topic Matters</ArticleHeading>
                  <p>This article is presented in the portfolio structure with a clear overview and publication metadata.</p>
                  <ArticleHeading emoji="✨">Conclusion</ArticleHeading>
                  <p>Return to the article index to explore the remaining published portfolio topics.</p>
                </>
              )}
            </div>
          </ScrollReveal>
          
          <ScrollReveal>
            <div className="mt-10 pt-8 border-t">
              <h3 className="text-lg font-semibold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag: string, idx: number) => (
                  <span 
                    key={idx} 
                    className="px-3 py-1 text-sm rounded-full bg-secondary/50 text-muted-foreground hover:bg-secondary transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </article>
      </main>
      
      <Footer />
    </div>
  );
};

export default BlogPost;
