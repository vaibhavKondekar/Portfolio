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
    title: "Quick Hire",
    description: "An online interview shortlisting system powered by AI. The system conducts automated interviews and generates comprehensive reports for candidate evaluation and selection.",
    tech: ["React", "Node.js", "MongoDB", "Gemini API"],
    github: "https://github.com/yourusername/quick-hire",
    live: "https://quick-hire-demo.com"
  },
  {
    title: "Code Hub",
    description: "A real-time collaborative coding platform where users can create rooms and invite friends to join. Features synchronous coding with real-time collaboration and room management.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    github: "https://github.com/yourusername/code-hub",
    live: "https://code-hub-demo.com"
  },
  {
    title: "College Cart",
    description: "An e-commerce platform specifically designed for students to buy and sell second-hand items within their college community. Features user authentication, product listings, and secure transactions.",
    tech: ["React", "Node.js", "MongoDB","Express"],
    github: "https://github.com/yourusername/college-cart",
    live: "https://college-cart-demo.com"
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
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    <FiExternalLink />
                  </a>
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
