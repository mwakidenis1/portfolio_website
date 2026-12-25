
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SectionHeading from '@/components/SectionHeading';
import ScrollReveal from '@/components/ScrollReveal';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Calendar, Clock, User, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { blogPosts, type BlogPostRecord } from '@/data/blogData';

const BlogPost = () => {
  const { id } = useParams();
  const [post, setPost] = useState<BlogPostRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate loading from an API
    setIsLoading(true);
    
    setTimeout(() => {
      if (id) {
        const foundPost = blogPosts.find(post => post.id.toString() === id);
        setPost(foundPost);
      }
      setIsLoading(false);
    }, 300);
  }, [id]);
  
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
            <div className="prose prose-lg dark:prose-invert max-w-none">
              {post.id === 1 ? (
                <>
                  <p className="lead">{post.excerpt}</p>
                  <p>Browse visual explorations on the <a href="https://dribbble.com/tags/glassmorphism" target="_blank" rel="noopener noreferrer">Dribbble Glassmorphism Tag</a> for real-world examples of translucent surfaces and layered cards.</p>
                  <h2>Why This Topic Matters</h2>
                  <p>User interfaces shape how quickly people orient themselves, trust a product, and complete tasks without friction. Teams constantly balance visual identity against product speed: interfaces need enough character to stand out in crowded markets while staying predictable enough to ship across web and mobile without layout bloat.</p>
                  <p>When visual styling stays tied to function—such as separating floating controls from scrolling content—design improves scannability and lowers cognitive load. When styling is applied purely for decoration, contrast drops, rendering slows down, and design systems become harder to maintain.</p>
                  <blockquote><strong>Key Takeaway:</strong> Treat visual styles like glassmorphism and neumorphism as tools for visual hierarchy and surface separation, not defaults for every control.</blockquote>
                  <h2>Key Points to Consider</h2>
                  <ul>
                    <li><strong>Glassmorphism for layered focus:</strong> Translucent panels with background blur and crisp hairline borders help floating toolbars, drawers, and modals sit clearly above rich media without hiding underlying context.</li>
                    <li><strong>Neumorphism with strict contrast discipline:</strong> Soft extruded or inset surfaces work best on restrained, low-density controls—never on full forms, dense tables, or primary action buttons where low edge contrast slows scanning.</li>
                    <li><strong>Bento-grid modularity:</strong> Card-based layouts with clear spans organize mixed metrics, feature previews, and status blocks so users can scan complex dashboards at a glance.</li>
                    <li><strong>Design tokens and component parity:</strong> Naming surface blur, elevation shadows, and spacing as shared tokens keeps Figma components aligned with CSS variables and frontend code.</li>
                  </ul>
                  <div className="my-8 overflow-x-auto">
                    <table>
                      <thead><tr><th>Style / Pattern</th><th>Best Use Case</th><th>Main Risk to Watch</th></tr></thead>
                      <tbody>
                        <tr><td><strong>Glassmorphism</strong></td><td>Floating overlays, navigation bars, media cards</td><td>Low text contrast over busy or bright backgrounds</td></tr>
                        <tr><td><strong>Neumorphism</strong></td><td>Tactile toggles, dials, small status widgets</td><td>Unclear interactive boundaries and weak focus states</td></tr>
                        <tr><td><strong>Bento Grids</strong></td><td>Feature overviews, dashboards, portfolio hubs</td><td>Uneven card heights or clutter on narrow screens</td></tr>
                        <tr><td><strong>Tokenized Minimalism</strong></td><td>Core workflows, forms, high-density apps</td><td>Looking generic if hierarchy and type scale are flat</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <h2>Practical Applications</h2>
                  <p>Apply these patterns intentionally during component audits and new feature builds:</p>
                  <ol>
                    <li><strong>Audit contrast first:</strong> Pair translucent or soft-shaded surfaces with high-contrast text containers and verify legibility across light and dark themes before approving a mockup.</li>
                    <li><strong>Constrain elevation levels:</strong> Limit surface depth steps to two or three clear tiers—base canvas, elevated card, and floating overlay—so users immediately read what is interactive.</li>
                    <li><strong>Standardize tokens in code:</strong> Map visual properties like blur radius, border alpha, and shadow offset directly to design tokens so developers do not hardcode one-off styles.</li>
                    <li><strong>Test across screen sizes:</strong> Verify how multi-column bento cards stack on mobile viewports so reading order stays logical and touch targets remain easy to reach.</li>
                  </ol>
                  <h2>Conclusion</h2>
                  <p>The strongest UI/UX trends reward restraint over ornament. Whether a product uses glassmorphism to frame overlays, bento grids to group information, or clean minimal surfaces for daily tasks, lasting value comes from clear hierarchy, accessible contrast, and maintainable code.</p>
                </>
              ) : post.id === 2 ? (
                <>
                  <p className="lead">{post.excerpt}</p>
                  <h2>Why This Topic Matters</h2>
                  <p>Users expect web applications to feel instant. Even a half-second delay in rendering or responding to a click can make an otherwise well-designed interface feel sluggish and frustrating. React is fast out of the box, but as an application grows—more components, deeper state trees, heavier third-party libraries—unnecessary re-renders and bloated JavaScript bundles start to creep in.</p>
                  <p>Optimizing performance isn't just about chasing benchmark scores. It directly affects user retention, mobile battery life, and accessibility for people on older devices or slower networks. When you build with performance in mind, your app stays responsive as features scale rather than turning into a bottleneck you have to rewrite later.</p>
                  <blockquote>Great React performance starts with doing less work: ship only the JavaScript the user needs right now, and only re-render components when the data they actually display has changed.</blockquote>
                  <h2>Key Points to Consider</h2>
                  <p>Before reaching for advanced hooks or micro-optimizations, always measure first using React DevTools Profiler to find the real bottlenecks. Once you know where time is being spent, focus on the highest-impact fixes:</p>
                  <ul>
                    <li><strong>Keep state as local as possible</strong> — Lifting state too high forces entire sections of the component tree to re-render on every keystroke or toggle. Push state down to the smallest component that needs it.</li>
                    <li><strong>Use code splitting and lazy loading</strong> — Wrap routes and heavy components (like charts, modals, or rich-text editors) in <code>React.lazy</code> and <code>Suspense</code> so users don't download code they haven't navigated to yet.</li>
                    <li><strong>Memoize strategically</strong> — Apply <code>React.memo</code>, <code>useMemo</code>, and <code>useCallback</code> to prevent expensive recalculations and unnecessary child re-renders, rather than wrapping every single function blindly.</li>
                    <li><strong>Virtualize long lists</strong> — If you're rendering hundreds or thousands of rows, use windowing libraries so only the items currently visible in the viewport exist in the DOM.</li>
                  </ul>
                  <h2>Practical Applications</h2>
                  <p>In day-to-day frontend work, small architectural habits pay off fast. Imagine a dashboard with a live search bar, a heavy analytics chart, and a sidebar navigation menu. If the search input state lives at the top of the page, typing a single letter re-renders the entire chart and sidebar every time. Moving that search state into its own isolated component immediately eliminates the lag without adding a single optimization hook.</p>
                  <p>Similarly, deferring image loading with <code>loading="lazy"</code>, debouncing API search requests, and auditing your bundle size to replace heavy dependencies with lighter alternatives will cut initial load times dramatically.</p>
                  <h2>Conclusion</h2>
                  <p>Building performant React applications is less about memorizing clever tricks and more about understanding how React renders and how the browser executes your bundle. Start with clean component boundaries, split your code by route, measure before you optimize, and let real user experience guide your decisions. When you combine thoughtful architecture with targeted tuning, your React apps stay fast, clean, and enjoyable to use at any scale.</p>
                </>
              ) : post.id === 3 ? (
                <>
                  <p className="lead">{post.excerpt}</p>
                  <h2>Why This Topic Matters</h2>
                  <p>As products grow from a quick prototype into a full suite of features, visual and behavioral inconsistencies sneak in fast. One page uses a slightly different shade of blue, another has a button with sharper corners, and modals behave one way on desktop and another on mobile. Without a shared source of truth, both designers and engineers end up solving the same UI problems over and over again.</p>
                  <p>A design system fixes this at the root. Instead of treating every new screen as a blank canvas, it establishes a living library of reusable components, design tokens, and clear guidelines. That frees teams to spend less time debating padding or button states and more time solving real user problems.</p>
                  <blockquote>A good design system isn't a rigid rulebook that kills creativity—it's the foundation that lets teams move faster while keeping the product unmistakably cohesive.</blockquote>
                  <h2>Key Points to Consider</h2>
                  <p>You don't need a massive team to benefit from a design system, but building one that actually gets used requires intentional structure:</p>
                  <ul>
                    <li><strong>Start with design tokens</strong> — Define core primitives like color palettes, typography scales, spacing units, and border radii once, and reference them across both Figma and your codebase so global updates take minutes instead of days.</li>
                    <li><strong>Build composable, accessible components</strong> — Focus on reliable building blocks (buttons, inputs, cards, alerts, navigation) with built-in keyboard navigation, focus states, and contrast compliance from the start.</li>
                    <li><strong>Document the "why," not just the "what"</strong> — A component library without usage guidelines leads to misuse. Include brief notes on when to use a pattern, common pitfalls, and real-world examples.</li>
                    <li><strong>Treat it as a living product</strong> — Products evolve, and your system should evolve with them. Make it easy for teammates to propose improvements, deprecate outdated patterns, and version changes cleanly.</li>
                  </ul>
                  <h2>Practical Applications</h2>
                  <p>In day-to-day product development, a solid design system cuts handoff friction in half. When a designer drops a new checkout flow into Figma using existing tokens and components, an engineer can assemble the UI in a fraction of the time using the exact matching code components—no pixel-pushing back-and-forth required.</p>
                  <p>It also pays off heavily when scaling across platforms or launching new features under tight deadlines. Whether you are refining a landing page, building a complex dashboard, or updating your brand's dark mode palette, changing a single token propagates cleanly across the entire experience.</p>
                  <h2>Conclusion</h2>
                  <p>Building and maintaining a design system is an upfront investment that compounds with every feature you ship. Start small—document your core colors, typography, and most-used UI components—and let the system grow alongside your product. When design and engineering speak the same visual language, you ship faster, reduce bugs, and deliver an experience that feels effortless and trustworthy to your users.</p>
                </>
              ) : (
                <>
                  <p className="lead">{post.excerpt}</p>
                  <p>This is a full blog post content. In a real application, this would be loaded from a CMS or database.</p>
                  <h2>Why This Topic Matters</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                  <h2>Conclusion</h2>
                  <p>This article will be expanded with publication-ready content before it is released.</p>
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
