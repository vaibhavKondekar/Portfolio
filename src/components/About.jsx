import styled from 'styled-components';
import { motion } from 'framer-motion';
import profileImage from '../assets/profile.jpg';

const AboutSection = styled.section`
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

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ImageContainer = styled(motion.div)`
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  border-radius: 30px;
  overflow: hidden;
  background: ${({ theme }) => `linear-gradient(135deg, ${theme.primary}20, ${theme.secondary}20)`};
  box-shadow: 0 20px 40px ${({ theme }) => theme.primary}20;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 30px;
    padding: 2px;
    background: linear-gradient(
      135deg,
      ${({ theme }) => theme.primary},
      ${({ theme }) => theme.secondary}
    );
    -webkit-mask: 
      linear-gradient(#fff 0 0) content-box, 
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 30px;
    transition: all 0.3s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }
`;

const AboutText = styled(motion.div)`
  color: ${({ theme }) => theme.text};

  p {
    font-size: 1.1rem;
    line-height: 1.8;
    margin-bottom: 1.5rem;
    color: ${({ theme }) => theme.textSecondary};
  }
`;

const About = () => {
  return (
    <AboutSection id="about">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </SectionTitle>
        
        <Content>
          <ImageContainer
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img src={profileImage} alt="Profile" />
          </ImageContainer>

          <AboutText
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p>
            Hello! I'm Vaibhav Kondekar, a passionate Software Developer with a strong foundation in problem-solving and system design.

With expertise in C++, JavaScript, DSA, OOPS, DBMS, OS, and Computer Networks. 

          </p>
            <p>
            I enjoy tackling complex challenges and building efficient solutions. I have solved 300+ problems on LeetCode & GFG, showcasing my analytical skills and love for coding.

My journey in tech has been fueled by curiosity and hands-on experience. I’ve worked on impactful projects like MyGym, where I implemented real-time attendance tracking and gym atmosphere monitoring using HTML, CSS, JS, Java, and Firebase.            </p>
            <p>
            Beyond coding, I actively contribute to SAIT and GDSC, organizing and leading technical events like Bid-to-Build at TechFusion 2K24. I thrive in collaborative environments, always eager to learn, mentor, and innovate.

Let’s build something amazing together! 🚀              </p>
          </AboutText>
        </Content>
      </Container>
    </AboutSection>
  );
};

export default About;