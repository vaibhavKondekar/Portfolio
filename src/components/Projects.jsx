import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi';

const ProjectsSection = styled.section`
  min-height: 100vh;
  padding: 6rem 2rem;
  background: ${({ theme }) => theme.background};
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${({ theme }) => theme.text};
  margin-bottom: 3rem;
  text-align: center;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 4rem;
`;

const ProjectCard = styled(motion.div)`
  background: ${({ theme }) => theme.surface};
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: ${({ theme }) => theme.primary};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }

  &:hover::before {
    transform: scaleX(1);
  }
`;

const ProjectHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`;

const FolderIcon = styled.div`
  color: ${({ theme }) => theme.primary};
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;

  a {
    color: ${({ theme }) => theme.text};
    font-size: 1.2rem;
    transition: color 0.3s ease;

    &:hover {
      color: ${({ theme }) => theme.primary};
    }
  }
`;

const ProjectTitle = styled.h3`
  color: ${({ theme }) => theme.text};
  font-size: 1.3rem;
  margin-bottom: 1rem;
  transition: color 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const ProjectDescription = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const TechList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  list-style: none;
  padding: 0;
  margin: 0;
  margin-top: auto;
`;

const TechItem = styled.li`
  color: ${({ theme }) => theme.primary};
  font-size: 0.9rem;
  font-family: monospace;
`;

const projects = [
  {
    title: "QuickHire AI",
    description: "A modern AI-powered technical interview platform for companies and students. Features AI-generated questions, real-time webcam analysis, and detailed candidate reports using Google Gemini API.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "JWT"],
    github: "https://github.com/vaibhavKondekar/QuickHire_AI",
    live: null
  },
  {
    title: "CodeHub",
    description: "A real-time collaborative coding platform with frontend and backend separation. Users can create coding rooms and collaborate in real-time with features like live code editing and room management.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB", "JavaScript", "CSS"],
    github: "https://github.com/vaibhavKondekar/CodeHub",
    live: null
  },
  {
    title: "WCE Mart",
    description: "An e-commerce platform designed for college communities to buy and sell second-hand items. Features user authentication, product management, and secure transactions within the college ecosystem.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Authentication"],
    github: "https://github.com/vaibhavKondekar/WCE_Mart",
    live: null
  }
];

const Projects = () => {
  return (
    <ProjectsSection id="projects">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Featured Projects
        </SectionTitle>

        <ProjectsGrid>
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProjectHeader>
                <FolderIcon>
                  <FiFolder />
                </FolderIcon>
                <ProjectLinks>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <FiGithub />
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      <FiExternalLink />
                    </a>
                  )}
                </ProjectLinks>
              </ProjectHeader>

              <ProjectTitle>{project.title}</ProjectTitle>
              <ProjectDescription>{project.description}</ProjectDescription>

              <TechList>
                {project.tech.map((tech, techIndex) => (
                  <TechItem key={techIndex}>{tech}</TechItem>
                ))}
              </TechList>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </Container>
    </ProjectsSection>
  );
};

export default Projects;
