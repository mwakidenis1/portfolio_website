import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";

// Define project type
type Project = {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  tags: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
};

// Create projects data
const projects: Project[] = [
  {
    id: "1",
    title: "University Chatbot (MUST) 🎓",
    description: "Flask-powered chatbot answering questions about Meru University of Science and Technology using the 2025-2026 prospectus, with progressive streaming, push-to-talk STT/TTS, multimodal document parsing, and inline widgets.",
    imageSrc: "/chatbot.png",
    tags: ["Python", "Flask", "JavaScript", "HTML", "Multimodal UX", "STT/TTS"],
    liveDemoUrl: "",
    githubUrl: "https://github.com/mwakidenis1/university-chatbot",
  },
  {
    id: "2",
    title: "ibuku ✍️",
    description: "Local-first authoring and publishing studio for novelists featuring dual-view comments, multi-strand timelines, worldbuilding codexes, offline Kokoro TTS proofreading, cover design, and PDF/EPUB 3/Shunn exports.",
    imageSrc: "/ibuku.png",
    tags: ["TypeScript", "Tauri", "Rust", "CSS", "HTML", "Kokoro TTS", "EPUB 3"],
    liveDemoUrl: "https://authoring-suite.pages.dev/",
    githubUrl: "https://github.com/mwakidenis1/ibuku",
  },
  {
    id: "3",
    title: "Commercial Parking Management System 🖥️",
    description: "Commercial parking management desktop application built with C# and .NET 8 using Windows Forms.",
    imageSrc: "/parking.jpg",
    tags: ["C#", ".NET 8", "Windows Forms", "P/Invoke", "Named Pipes", "TCP Sockets"],
    liveDemoUrl: "",
    githubUrl: "https://github.com/mwakidenis1/CCS3301-Systems-Programming-Assignment",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-12 sm:py-20 bg-secondary/50">
      <div className="container px-3 sm:px-4">
        <ScrollReveal>
          <SectionHeading 
            title="Featured Projects😁"
            subtitle="Check out some of my recent work and the problems I've solved. 🚀"
          />
        </ScrollReveal>

        <div className="space-y-20">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id}>
              <ProjectCard
                title={project.title}
                description={project.description}
                imageSrc={project.imageSrc}
                tags={project.tags}
                liveDemoUrl={project.liveDemoUrl}
                githubUrl={project.githubUrl}
                reversed={index % 2 !== 0}
              />
            </ScrollReveal>
          ))}
        </div>
        
        <ScrollReveal delay={300}>
          <div className="mt-12 text-center">
            <Button variant="outline" asChild>
              <a href="https://github.com/mwakidenis1?tab=repositories" target="_blank" rel="noopener noreferrer">
                View All Projects🧾 <span className="ml-1">🔍</span>
              </a>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ProjectsSection;
