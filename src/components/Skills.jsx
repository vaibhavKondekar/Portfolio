import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaCode } from "react-icons/fa";
import {
  FiCode,
  FiDatabase,
  FiBook,
  FiTool,
  FiLayout,
  FiServer
} from 'react-icons/fi';
import { 
  SiReact, 
  SiJavascript, 
  SiCplusplus,
  SiOpenjdk,
  SiGit,
  SiDocker,
  SiMysql,
  SiMongodb,
  SiNodedotjs,
  SiExpress
} from 'react-icons/si';

const SkillsSection = styled.section`
  min-height: 100vh;
  padding: 6rem 2rem;
  background: ${({ theme }) => theme.background};
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${({ theme }) => theme.text};
  margin-bottom: 3rem;
  text-align: center;
  font-weight: 600;
`;

const SkillsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const SkillCard = styled(motion.div)`
  background: ${({ theme }) => theme.surface};
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border: 1px solid ${({ theme }) => theme.border};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    border-color: ${({ theme }) => theme.primary};
  }
`;

const SkillTitle = styled.h3`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.text};
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;

  svg {
    font-size: 2rem;
    color: ${({ theme }) => theme.primary};
  }
`;

const SkillsList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
`;

const SkillItem = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  border-radius: 0.5rem;
  background: ${({ theme }) => theme.background};
  transition: all 0.3s ease;

  svg {
    font-size: 2rem;
    color: ${({ theme }) => theme.primary};
    transition: all 0.3s ease;
  }

  &:hover {
    background: ${({ theme }) => theme.surface};
    transform: translateY(-3px);

    svg {
      color: ${({ theme }) => theme.secondary};
    }

    .tooltip {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const SkillName = styled.span`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.text};
  text-align: center;
`;

const Tooltip = styled.div`
  position: absolute;
  top: -45px;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  background: ${({ theme }) => theme.surface};
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.8rem;
  color: ${({ theme }) => theme.text};
  opacity: 0;
  pointer-events: none;
  transition: all 0.3s ease;
  white-space: nowrap;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  z-index: 10;

  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 50%;
    transform: translateX(-50%);
    border-left: 6px solid transparent;
    border-right: 6px solid transparent;
    border-top: 6px solid ${({ theme }) => theme.surface};
  }
`;

const Skills = () => {
  const skillsData = [
    {
      category: "Programming Languages",
      icon: <FiCode />,
      skills: [
        { name: "C++", icon: <SiCplusplus />, level: "Advanced" },
        { name: "Java (Core)", icon: <SiOpenjdk />, level: "Intermediate" }
      ]
    },
    {
      category: "Web Development",
      icon: <FiLayout />,
      skills: [
        { name: "Node.js", icon: <SiNodedotjs />, level: "Advanced" },
        { name: "Express.js", icon: <SiExpress />, level: "Advanced" },
        { name: "React.js", icon: <SiReact />, level: "Advanced" }
      ]
    },
    {
      category: "Course Work",
      icon: <FiBook />,
      skills: [
        { name: "DSA", icon: <FiCode />, level: "Core Subject" },
        { name: "OOP", icon: <FiCode />, level: "Core Subject" },
        { name: "DBMS", icon: <FiDatabase />, level: "Core Subject" },
        { name: "OS", icon: <FiTool />, level: "Core Subject" },
        { name: "CN", icon: <FiServer />, level: "Core Subject" }
      ]
    },
    {
      category: "Database Systems",
      icon: <FiDatabase />,
      skills: [
        { name: "MySQL", icon: <SiMysql />, level: "Advanced" },
        { name: "MongoDB", icon: <SiMongodb />, level: "Basic" }
      ]
    },
    {
      category: "Tools & Technologies",
      icon: <FiTool />,
      skills: [
        { name: "Git/GitHub", icon: <SiGit />, level: "Advanced" },
        { name: "Docker", icon: <SiDocker />, level: "Intermediate" },
        { name: "Postman", icon: <FaCode />, level: "Advanced" }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <SkillsSection id="skills">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ 
            type: "spring",
            stiffness: 100,
            damping: 12
          }}
        >
          Skills & Expertise
        </SectionTitle>

        <SkillsGrid
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillsData.map((category, index) => (
            <SkillCard
              key={index}
              variants={cardVariants}
            >
              <SkillTitle>
                {category.icon}
                {category.category}
              </SkillTitle>
              <SkillsList>
                {category.skills.map((skill, skillIndex) => (
                  <SkillItem
                    key={skillIndex}
                    variants={itemVariants}
                  >
                    {skill.icon}
                    <SkillName>{skill.name}</SkillName>
                    <Tooltip className="tooltip">
                      {skill.level} Proficiency
                    </Tooltip>
                  </SkillItem>
                ))}
              </SkillsList>
            </SkillCard>
          ))}
        </SkillsGrid>
      </Container>
    </SkillsSection>
  );
};

export default Skills;
