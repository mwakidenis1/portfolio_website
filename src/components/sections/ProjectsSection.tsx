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

const projects: Project[] = [
  {
    id: "university-chatbot",
    title: "University Chatbot (MUST)",
    description: "A chatbot project for Meru University of Science and Technology.",
    imageSrc: "/placeholder.svg",
    tags: ["JavaScript", "Python", "HTML", "Flask"],
    githubUrl: "https://github.com/mwakidenis1/university-chatbot",
    year: "2026",
    type: "Python"
  },
  {
    id: "meta-onion",
    title: "meta-onion",
    description: "Educational project. Use only in authorized environments. The repository owner is not responsible for misuse; users are responsible for their actions.",
    imageSrc: "/placeholder.svg",
    tags: ["Reverse Shell", "Orchestration Framework", "Tor", "Orchestration", "Reverse Proxy", "Nginx Proxy", "Onion"],
    githubUrl: "https://github.com/mwakidenis1/meta-onion",
    year: "2026",
    type: "Shell"
  },
  {
    id: "ibuku",
    title: "ibuku",
    description: "A private, local-first authoring and publishing studio for novelists with multi-strand timelines, living codexes, dual-view comments, and typesetting.",
    imageSrc: "/placeholder.svg",
    tags: ["JavaScript", "CSS", "Shell", "HTML", "Swift", "Rust", "Windows 10"],
    githubUrl: "https://github.com/mwakidenis1/ibuku",
    year: "2026",
    type: "TypeScript"
  },
  {
    id: "CCS3301-Systems-Programming-Assignment",
    title: "CCS3301 Systems Programming Assignment",
    description: "A C# Windows Forms desktop application on .NET 8 that simulates a commercial parking operation.",
    imageSrc: "/placeholder.svg",
    tags: ["Markdown", "Kernel", "Sockets", "Memory Management", "Windows Forms", "Process Management", "Input/Output"],
    githubUrl: "https://github.com/mwakidenis1/CCS3301-Systems-Programming-Assignment",
    year: "2026",
    type: "C#"
  },
];

const ProjectsSection = () => {
  const [technologyFilter, setTechnologyFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [yearFilter, setYearFilter] = useState<string>("all");

  const technologies = Array.from(new Set(projects.flatMap(project => project.tags)));
  const types = Array.from(new Set(projects.map(project => project.type)));
  const years = Array.from(new Set(projects.map(project => project.year)));

  const filteredProjects = projects.filter(project => {
    const matchesTechnology = technologyFilter === "all" || project.tags.includes(technologyFilter);
    const matchesType = typeFilter === "all" || project.type === typeFilter;
    const matchesYear = yearFilter === "all" || project.year === yearFilter;

    return matchesTechnology && matchesType && matchesYear;
  });

  const resetFilters = () => {
    setTechnologyFilter("all");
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
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Technology: {technologyFilter === "all" ? "All" : technologyFilter}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-[200px]">
                  <DropdownMenuLabel>Filter by Technology</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup value={technologyFilter} onValueChange={setTechnologyFilter}>
                    <DropdownMenuRadioItem value="all">All Technologies</DropdownMenuRadioItem>
                    {technologies.map(tech => (
                      <DropdownMenuRadioItem key={tech} value={tech}>{tech}</DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Project type filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Type: {typeFilter === "all" ? "All" : typeFilter}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-[200px]">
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
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Year: {yearFilter === "all" ? "All" : yearFilter}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-[200px]">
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
              <a href="https://github.com/mwakidenis?tab=repositories" target="_blank" rel="noopener noreferrer">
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
