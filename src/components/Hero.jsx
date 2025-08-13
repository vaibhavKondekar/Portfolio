import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiExternalLink, FiChevronDown } from 'react-icons/fi';
import { useEffect, useState } from 'react';

const slideUp = keyframes`
  from { transform: translateY(100px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const typewriter = keyframes`
  from { width: 0; }
  to { width: 100%; }
`;

const blink = keyframes`
  50% { border-color: transparent; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

const HeroSection = styled.section`
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: ${({ theme }) => `linear-gradient(135deg, ${theme.background}, ${theme.surface})`};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AnimatedBackground = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  opacity: 0.5;
`;

const RadialGradient = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  background: ${({ theme, $type }) => 
    `radial-gradient(circle at ${$type === 'primary' ? 'top left' : 'bottom right'}, 
    ${theme[$type]}30 0%, 
    transparent 60%)`};
  animation: spin 20s linear infinite;
  filter: blur(60px);

  &.top-left {
    top: -50%;
    left: -50%;
  }

  &.bottom-right {
    bottom: -50%;
    right: -50%;
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const Container = styled.div`
  position: relative;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  animation: ${slideUp} 1s ease-out forwards;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 4rem 2rem;
  }
`;

const ContentSection = styled(motion.div)`
  text-align: center;
  
  @media (min-width: 1024px) {
    text-align: left;
  }
`;

const GlassCard = styled(motion.div)`
  width: 100%;
  text-align: center;
  padding: 3rem 2rem;
  background: ${({ theme }) => `${theme.background}05`};
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid ${({ theme }) => `${theme.border}30`};
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

  @media (min-width: 1024px) {
    text-align: left;
    padding: 2rem;
  }
`;

const Title = styled(motion.h1)`
  font-size: clamp(3rem, 10vw, 4rem);
  font-weight: 900;
  background: ${({ theme }) => `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
  line-height: 1;
  animation: ${fadeIn} 1s ease-out;
`;

const TypewriterText = styled.div`
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  border-right: 3px solid ${({ theme }) => theme.primary};
  animation: 
    ${typewriter} 2.5s steps(30, end),
    ${blink} 0.75s step-end infinite;
  margin-bottom: 2rem;
  font-size: clamp(1.2rem, 4vw, 1.8rem);
  color: ${({ theme }) => theme.textSecondary};
  font-weight: 500;
`;

const Description = styled(motion.div)`
  max-width: 42rem;
  margin: 0 auto;
  color: ${({ theme }) => theme.text};
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  line-height: 1.8;
  margin-bottom: 2rem;
  opacity: 0.9;
  font-weight: 400;
`;

const ButtonContainer = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  margin: 2.5rem 0;

  @media (min-width: 1024px) {
    justify-content: flex-start;
  }
`;

const Button = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: clamp(0.875rem, 2vw, 1rem);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  letter-spacing: 0.5px;

  ${({ $primary, theme }) =>
    $primary
      ? `
        background: ${theme.primary};
        color: white;
        border: none;
        &:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px ${theme.primary}40;
          background: ${theme.primaryHover};
        }
      `
      : `
        background: transparent;
        color: ${theme.secondary};
        border: 2px solid ${theme.secondary};
        &:hover {
          background: ${theme.secondary}10;
          transform: translateY(-3px);
          box-shadow: 0 10px 20px ${theme.secondary}20;
        }
      `}
`;

const SocialLinks = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin: 2rem 0;

  @media (min-width: 1024px) {
    justify-content: flex-start;
  }
`;

const SocialLink = styled.a`
  color: ${({ theme }) => theme.text};
  font-size: 1.75rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0.7;

  &:hover {
    color: ${({ theme }) => theme.primary};
    transform: translateY(-3px) scale(1.15);
    opacity: 1;
  }
`;

const TerminalContainer = styled(motion.div)`
  width: 100%;
  height: auto;
  background: ${({ theme }) => `${theme.surface}CC`};
  border-radius: 12px;
  padding: 1.5rem;
  font-family: 'Fira Code', monospace;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  border: 1px solid ${({ theme }) => `${theme.border}40`};
  backdrop-filter: blur(10px);
  overflow: hidden;
`;

const TerminalHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${({ theme }) => `${theme.border}30`};
`;

const TerminalDot = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 8px;
  background: ${({ $color }) => $color};
`;

const TerminalBody = styled.div`
  color: ${({ theme }) => theme.text};
  font-size: 1rem;
  line-height: 1.6;
`;

const TerminalLine = styled(motion.div)`
  display: flex;
  margin-bottom: 1rem;
  opacity: 0.9;
`;

const Prompt = styled.span`
  color: ${({ theme }) => theme.primary};
  margin-right: 1rem;
`;

const Command = styled.span`
  color: ${({ theme }) => theme.secondary};
`;

const Output = styled(motion.div)`
  color: ${({ theme }) => theme.text};
  margin-left: 2rem;
  margin-bottom: 1rem;
`;

const Cursor = styled.span`
  display: inline-block;
  width: 8px;
  height: 1.2em;
  background: ${({ theme }) => theme.primary};
  margin-left: 4px;
  animation: blink 1s step-end infinite;

  @keyframes blink {
    50% { opacity: 0; }
  }
`;

const SkillTag = styled(motion.span)`
  display: inline-block;
  background: ${({ theme }) => `${theme.primary}20`};
  color: ${({ theme }) => theme.primary};
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  margin: 0.25rem;
  font-size: 0.9rem;
`;

const ScrollIndicator = styled(motion.div)`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  color: ${({ theme }) => theme.text};
  font-size: 2rem;
  opacity: 0.5;
  animation: ${float} 2s ease-in-out infinite;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    opacity: 1;
    transform: translateX(-50%) scale(1.1);
  }
`;

const DecorativeBottom = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  overflow: hidden;
  height: 5rem;
  background: ${({ theme }) => `linear-gradient(to top, ${theme.surface}80, transparent)`};
`;

const Hero = () => {
  const [currentLine, setCurrentLine] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [displayedSkills, setDisplayedSkills] = useState([]);

  const skills = [
    "C++", "Java", "MERN Stack", "Docker", "Git", 
    "MySQL", "MongoDB", "DSA", "OOP", "OS", "CN"
  ];

  const terminalLines = [
    { prompt: "~/portfolio $", command: "whoami" },
    { prompt: "~/portfolio $", command: "ls -la skills/" },
    { prompt: "~/portfolio $", command: "cat skills/tech-stack.txt" }
  ];



  useEffect(() => {
    if (currentLine < 6) { // 6 total steps: 3 commands + 3 outputs
      const timer = setTimeout(() => {
        setCurrentLine(prev => prev + 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setIsTyping(false);
    }
  }, [currentLine]);

  const scrollToNext = () => {
    const nextSection = document.getElementById('about');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <HeroSection>
      <AnimatedBackground>
        <RadialGradient $type="primary" className="top-left" />
        <RadialGradient $type="secondary" className="bottom-right" />
      </AnimatedBackground>

      <Container>
        <ContentSection
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Title
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Vaibhav Kondekar
          </Title>
          
          <TypewriterText>
            Software Developer
          </TypewriterText>

          <Description
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <p>
            Passionate about problem-solving and software development. 
            Skilled in C++, JavaScript, DSA, OOPS, and DBMS. 
            Active in competitive programming with 500+ problems solved on LeetCode & GFG.
            </p>
          </Description>

          <ButtonContainer
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <Button 
              $primary
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/Vaibhav_Kondekar_Resume.pdf';
                link.download = 'Vaibhav_Kondekar_Resume.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }}
            >
              <FiDownload />
              Download CV
            </Button>
          </ButtonContainer>

          <SocialLinks
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <SocialLink href="https://github.com/vaibhavKondekar" target="_blank" rel="noopener noreferrer">
              <FiGithub />
            </SocialLink>
            <SocialLink href="https://linkedin.com/in/vaibhav-kondekar-671234265" target="_blank" rel="noopener noreferrer">
              <FiLinkedin />
            </SocialLink>
            <SocialLink href="mailto:your.vaibhavkondekar7897@gmail.com" target="_blank" rel="noopener noreferrer">
              <FiMail />
            </SocialLink>
          </SocialLinks>
        </ContentSection>

        <TerminalContainer
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <TerminalHeader>
            <TerminalDot $color="#ff5f56" />
            <TerminalDot $color="#ffbd2e" />
            <TerminalDot $color="#27c93f" />
          </TerminalHeader>
          <TerminalBody>
            {currentLine >= 0 && (
              <TerminalLine
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Prompt>{terminalLines[0].prompt}</Prompt>
                <Command>{terminalLines[0].command}</Command>
              </TerminalLine>
            )}

            {currentLine >= 1 && (
              <Output
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                vaibhav
              </Output>
            )}

            {currentLine >= 2 && (
              <TerminalLine
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Prompt>{terminalLines[1].prompt}</Prompt>
                <Command>{terminalLines[1].command}</Command>
              </TerminalLine>
            )}

            {currentLine >= 3 && (
              <Output
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                skills/tech-stack.txt
              </Output>
            )}

            {currentLine >= 4 && (
              <TerminalLine
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Prompt>{terminalLines[2].prompt}</Prompt>
                <Command>{terminalLines[2].command}</Command>
              </TerminalLine>
            )}

            {currentLine >= 5 && (
              <Output
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                C++ Java MERN Stack Docker Git MySQL MongoDB DSA OOP OS CN
              </Output>
            )}
          </TerminalBody>
        </TerminalContainer>
      </Container>

      <ScrollIndicator
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 0.5, delay: 1 }}
        whileHover={{ scale: 1.1 }}
      >
        <FiChevronDown />
      </ScrollIndicator>

      <DecorativeBottom />
    </HeroSection>
  );
};

export default Hero;
