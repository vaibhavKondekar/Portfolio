import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiBook, FiCalendar, FiAward } from 'react-icons/fi';

const EducationSection = styled.section`
  min-height: 100vh;
  padding: 6rem 2rem;
  background: ${({ theme }) => theme.background};
`;

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${({ theme }) => theme.text};
  margin-bottom: 3rem;
  text-align: center;
`;

const Timeline = styled.div`
  position: relative;
  max-width: 800px;
  margin: 0 auto;

  &::after {
    content: '';
    position: absolute;
    width: 2px;
    background: ${({ theme }) => theme.border};
    top: 0;
    bottom: 0;
    left: 50%;
    margin-left: -1px;

    @media (max-width: 768px) {
      left: 31px;
    }
  }
`;

const TimelineItem = styled(motion.div)`
  padding: 10px 40px;
  position: relative;
  width: 50%;
  left: ${props => props.$right ? '50%' : '0'};

  @media (max-width: 768px) {
    width: 100%;
    padding-left: 70px;
    padding-right: 25px;
    left: 0;
  }
`;

const TimelineContent = styled.div`
  padding: 2rem;
  background: ${({ theme }) => theme.surface};
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  position: relative;

  &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    right: ${props => props.$right ? 'auto' : '-60px'};
    left: ${props => props.$right ? '-60px' : 'auto'};
    background: ${({ theme }) => theme.primary};
    border: 4px solid ${({ theme }) => theme.background};
    top: 15px;
    border-radius: 50%;
    z-index: 1;

    @media (max-width: 768px) {
      left: -60px;
      right: auto;
    }
  }
`;

const TimelineTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.text};
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
`;

const TimelineDate = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.primary};
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
`;

const TimelineGrade = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.primary};
  font-size: 0.9rem;
  margin-bottom: 1rem;
  font-weight: 600;
`;

const TimelineDescription = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.6;
`;

const Education = () => {
  const education = [
    {
      institution: "Walchand College Of Engineering, Sangli",
      degree: "B.Tech in Information Technology",
      date: "2022 - 2026",
      grade: "CGPA: 8.5",
      description: "Currently pursuing Third Year of Bachelor's degree in Information Technology."
    },
    {
      institution: "Nav Krishna Valley College, Kupwad",
      degree: "HSC, Maharashtra State Board",
      date: "2020-2022",
      grade: "Percentage: 84%",
      description: "Completed Higher Secondary Education with focus on Science and Mathematics."
    },
    {
      institution: "Pradnya Prabodhini Prashala, Sangli",
      degree: "SSC, Maharashtra State Board",
      date: "2020",
      grade: "Percentage: 96.4%",
      description: "Completed Secondary School Education with excellent academic performance."
    }
  ];

  return (
    <EducationSection id="education">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Education
        </SectionTitle>

        <Timeline>
          {education.map((edu, index) => (
            <TimelineItem
              key={index}
              $right={index % 2 === 1}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <TimelineContent $right={index % 2 === 1}>
                <TimelineTitle>
                  <FiBook />
                  {edu.degree}
                </TimelineTitle>
                <TimelineDate>
                  <FiCalendar />
                  {edu.date}
                </TimelineDate>
                <TimelineGrade>
                  <FiAward />
                  {edu.grade}
                </TimelineGrade>
                <TimelineDescription>
                  {edu.institution}
                  <br />
                  {edu.description}
                </TimelineDescription>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Container>
    </EducationSection>
  );
};

export default Education;
