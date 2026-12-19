import { portfolioData } from "./data/portfolioData";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { SkillsSection } from "./components/SkillsSection";
import { EducationAndCertsSection } from "./components/EducationAndCertsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-heading">
        <Navbar cvUrl={portfolioData.profile.links.cvUrl} />
        <main>
          <Hero profile={portfolioData.profile} />
          <ProjectsSection projects={portfolioData.projects} />
          <ExperienceSection experience={portfolioData.experience} />
          <SkillsSection skills={portfolioData.skills} />
          <EducationAndCertsSection
            education={portfolioData.education}
            certifications={portfolioData.certifications}
          />
          <ContactSection profile={portfolioData.profile} />
        </main>
        <Footer name={portfolioData.profile.name} />
    </div>
  );
}
