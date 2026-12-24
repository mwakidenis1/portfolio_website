import { useState } from "react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { Filter } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Define project type
type Project = {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  tags: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
  year: string;
  type: string;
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
    year: "2026",
    type: "AI Chatbot"
  },
  {
    id: "2",
    title: "ibuku ✍️",
    description: "Local-first authoring and publishing studio for novelists featuring dual-view comments, multi-strand timelines, worldbuilding codexes, offline Kokoro TTS proofreading, cover design, and PDF/EPUB 3/Shunn exports.",
    imageSrc: "/ibuku.png",
    tags: ["TypeScript", "Tauri", "Rust", "CSS", "HTML", "Kokoro TTS", "EPUB 3"],
    liveDemoUrl: "https://authoring-suite.pages.dev/",
    githubUrl: "https://github.com/mwakidenis1/ibuku",
    year: "2026",
    type: "Desktop & Web App"
  },
  {
    id: "3",
    title: "Commercial Parking Management System 🖥️",
    description: "Commercial parking management desktop application built with C# and .NET 8 using Windows Forms.",
    imageSrc: "/parking.jpg",
    tags: ["C#", ".NET 8", "Windows Forms", "P/Invoke", "Named Pipes", "TCP Sockets"],
    liveDemoUrl: "",
    githubUrl: "https://github.com/mwakidenis1/CCS3301-Systems-Programming-Assignment",
    year: "2026",
    type: "Desktop App"
  },
];

const ProjectsSection = () => {
  const [technologyFilter, setTechnologyFilter] = useState<string>("all");
  const [isTechnologyListOpen, setIsTechnologyListOpen] = useState(false);
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [yearFilter, setYearFilter] = useState<string>("all");

  // Get unique technologies, types and years
  const technologies = Array.from(new Set(projects.flatMap(project => project.tags)));
  const types = Array.from(new Set(projects.map(project => project.type)));
  const years = Array.from(new Set(projects.map(project => project.year)));

  // Filter projects
  const filteredProjects = projects.filter(project => {
    const matchesTechnology = technologyFilter === "all" || project.tags.includes(technologyFilter);
    const matchesType = typeFilter === "all" || project.type === typeFilter;
    const matchesYear = yearFilter === "all" || project.year === yearFilter;

    return matchesTechnology && matchesType && matchesYear;
  });

  // Reset all filters
  const resetFilters = () => {
    setTechnologyFilter("all");
    setIsTechnologyListOpen(false);
    setTypeFilter("all");
    setYearFilter("all");
  };

  return (
    <section id="projects" className="py-12 sm:py-20 bg-secondary/50">
      <div className="container px-3 sm:px-4">
        <ScrollReveal>
          <SectionHeading 
            title="Featured Projects😁"
            subtitle="Check out some of my recent work and the problems I've solved. 🚀"
          />
        </ScrollReveal>

        {/* Filter controls */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 sm:mb-10">
            <div className="flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
              {/* Technology filter */}
              <div className="w-full sm:w-auto">
                <Button
                  type="button"
                  variant="outline"
                  className="gap-2"
                  aria-expanded={isTechnologyListOpen}
                  aria-controls="technology-filter-options"
                  onClick={() => setIsTechnologyListOpen(open => !open)}
                >
                  <Filter className="h-4 w-4" />
                  Technology: {technologyFilter === "all" ? "All" : technologyFilter}
                </Button>
                {isTechnologyListOpen && (
                  <div
                    id="technology-filter-options"
                    className="mt-2 flex w-full flex-wrap gap-2 rounded-md border bg-background p-3 sm:w-[min(32rem,70vw)]"
                    role="group"
                    aria-label="Filter by technology"
                  >
                    {["all", ...technologies].map(tech => (
                      <Button
                        key={tech}
                        type="button"
                        size="sm"
                        variant={technologyFilter === tech ? "default" : "outline"}
                        className="whitespace-nowrap"
                        aria-pressed={technologyFilter === tech}
                        onClick={() => {
                          setTechnologyFilter(tech);
                          setIsTechnologyListOpen(false);
                        }}
                      >
                        {tech === "all" ? "All Technologies" : tech}
                      </Button>
                    ))}
                  </div>
                )}
              </div>

              {/* Project type filter */}
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Type: {typeFilter === "all" ? "All" : typeFilter}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  collisionPadding={12}
                  className="min-w-[200px]"
                >
                  <DropdownMenuLabel>Filter by Type</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup value={typeFilter} onValueChange={setTypeFilter}>
                    <DropdownMenuRadioItem value="all">All Types</DropdownMenuRadioItem>
                    {types.map(type => (
                      <DropdownMenuRadioItem key={type} value={type}>{type}</DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Year filter */}
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Year: {yearFilter === "all" ? "All" : yearFilter}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  collisionPadding={12}
                  className="min-w-[200px]"
                >
                  <DropdownMenuLabel>Filter by Year</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup value={yearFilter} onValueChange={setYearFilter}>
                    <DropdownMenuRadioItem value="all">All Years</DropdownMenuRadioItem>
                    {years.map(year => (
                      <DropdownMenuRadioItem key={year} value={year}>{year}</DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            
            {/* Reset filters button */}
            {(technologyFilter !== "all" || typeFilter !== "all" || yearFilter !== "all") && (
              <Button variant="secondary" onClick={resetFilters}>
                Reset Filters
              </Button>
            )}
          </div>
        </ScrollReveal>
        
        {/* Projects display */}
        {filteredProjects.length > 0 ? (
          <div className="space-y-20">
            {filteredProjects.map((project, index) => (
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
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No projects match your current filters.</p>
            <Button variant="default" onClick={resetFilters} className="mt-4">
              Reset Filters
            </Button>
          </div>
        )}
        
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
