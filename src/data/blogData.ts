
export type BlogPostRecord = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  date: string;
  category: string;
  readTime: string;
  author: string;
  image: string;
  tags: string[];
  relatedResources?: { label: string; url: string }[];
};

export const blogPosts: BlogPostRecord[] = [
  {
    id: 1,
    slug: "evolution-of-ui-ux-design-trends",
    title: "The Evolution of UI/UX Design Trends",
    excerpt: "Explore the latest design trends shaping modern interfaces—from neumorphism and glassmorphism to bento grids and tokenized design systems—and learn how to apply them without sacrificing clarity or speed.",
    date: "December 25, 2026",
    category: "Design",
    readTime: "5 min read",
    author: "Mwaki Denis",
    image: "/uiux.jpeg",
    tags: ["UI/UX", "Design Trends", "Web Design"],
    relatedResources: [
      { label: "Dribbble Glassmorphism Tag", url: "https://dribbble.com/tags/glassmorphism" },
      { label: "Laws of UX", url: "https://lawsofux.com/" },
      { label: "MDN backdrop-filter", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter" },
      { label: "W3C Design Tokens Format", url: "https://tr.designtokens.org/format/" },
      { label: "WebAIM Contrast Checker", url: "https://webaim.org/resources/contrastchecker/" }
    ]
  },
  {
    id: 2,
    slug: "building-performant-react-applications",
    title: "Building Performant React Applications",
    excerpt: "Learn how to optimize your React applications for better performance. From code splitting to memoization techniques, discover ways to make your app lightning fast.",
    content: "Full blog post content goes here...",
    date: "December 25, 2026",
    category: "Development",
    readTime: "8 min read",
    author: "Mwaki Denis",
    image: "/react.jpeg",
    tags: ["React", "Performance", "JavaScript"],
    relatedResources: [
      { label: "React Documentation", url: "https://react.dev/learn/render-and-commit" },
      { label: "React memo", url: "https://react.dev/reference/react/memo" },
      { label: "React lazy", url: "https://react.dev/reference/react/lazy" },
      { label: "web.dev Core Web Vitals", url: "https://web.dev/articles/vitals" },
      { label: "Chrome DevTools Performance", url: "https://developer.chrome.com/docs/devtools/performance/" }
    ]
  },
  {
    id: 3,
    slug: "power-of-design-systems-in-product-development",
    title: "The Power of Design Systems in Product Development",
    excerpt: "How design systems can streamline your workflow and improve consistency across your products. Discover the benefits of building and maintaining a robust design system.",
    content: "Full blog post content goes here...",
    date: "December 25, 2026",
    category: "Design",
    readTime: "6 min read",
    author: "Mwaki Denis",
    image: "/DesignSystem.jpeg",
    tags: ["Design Systems", "Product Design", "Consistency"],
    relatedResources: [
      { label: "Material Design 3 Tokens", url: "https://m3.material.io/foundations/design-tokens/overview" },
      { label: "Figma Design Systems", url: "https://www.figma.com/design-systems/" },
      { label: "Storybook", url: "https://storybook.js.org/" },
      { label: "Style Dictionary", url: "https://styledictionary.com/" },
      { label: "A11Y Project Checklist", url: "https://www.a11yproject.com/checklist/" }
    ]
  },
  {
    id: 4,
    slug: "concept-to-launch-project-journey",
    title: "From Concept to Launch: My Latest Project Journey",
    excerpt: "A behind-the-scenes look at the process of building a modern web application from initial concept to final deployment.",
    content: "Full blog post content goes here...",
    date: "December 25, 2026",
    category: "Case Study",
    readTime: "10 min read",
    author: "Mwaki Denis",
    image: "/SDLC.jpeg",
    tags: ["Project Management", "Web Development", "Case Study"]
  },
  {
    id: 5,
    slug: "accessibility-modern-web-applications",
    title: "Accessibility in Modern Web Applications",
    excerpt: "Why accessibility matters and how to implement it in your web projects. Learn practical tips to make your applications inclusive for all users.",
    content: "Full blog post content goes here...",
    date: "December 25, 2026",
    category: "Development",
    readTime: "7 min read",
    author: "Mwaki Denis",
    image: "/uiux.jpeg",
    tags: ["Accessibility", "Web Development", "Inclusion"]
  },
  {
    id: 6,
    slug: "future-of-frontend-development",
    title: "The Future of Frontend Development: What's Next?",
    excerpt: "Exploring upcoming technologies and methodologies that will shape frontend development in the coming years.",
    content: "Full blog post content goes here...",
    date: "December 25, 2026",
    category: "Development",
    readTime: "9 min read",
    author: "Mwaki Denis",
    image: "/react.jpeg", 
    tags: ["Frontend", "Web Development", "Technology Trends"]
  }
];
