import styled from 'styled-components';
import { motion } from 'framer-motion';
import gfgLogo from '../assets/image.png';

const CodingProfilesSection = styled.section`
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

const ProfilesRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 4rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const ProfileCard = styled(motion.div)`
  background: ${({ theme }) => theme.surface};
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;
  width: 300px;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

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

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`;

const ProfileLogo = styled.div`
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80px;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  .fallback-text {
    font-size: 2rem;
    font-weight: bold;
    color: ${({ theme }) => theme.primary};
    text-align: center;
  }
`;

const ProfileTitle = styled.h3`
  color: ${({ theme }) => theme.text};
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 600;
`;

const ProfileStats = styled.div`
  margin-bottom: 1.5rem;
`;

const StatItem = styled.div`
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.span`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.9rem;
  font-weight: 500;
`;

const StatValue = styled.span`
  color: ${({ theme }) => theme.primary};
  font-size: 1.1rem;
  font-weight: 600;
  margin-left: 0.5rem;
`;

const ProfileLink = styled.a`
  display: inline-block;
  background: ${({ theme }) => theme.primary};
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  margin-top: 1rem;

  &:hover {
    background: ${({ theme }) => theme.secondary};
    transform: translateY(-2px);
  }
`;

const codingProfiles = [
  {
    title: "LeetCode",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png",
    stats: [
      { label: "Problems Solved", value: "350+" },
      { label: "Contest Rating", value: "1800+" },
      { label: "Global Rank", value: "Top 10%" }
    ],
    link: "https://leetcode.com/u/vaibhav_7897/",
    linkText: "View Profile"
  },
  {
    title: "GeeksforGeeks",
    logo: gfgLogo,
    stats: [
      { label: "Problems Solved", value: "109" },
      { label: "Coding Score", value: "261" },
      { label: "Institute Rank", value: "662" }
    ],
    link: "https://www.geeksforgeeks.org/user/vaibhavkonpnyz/",
    linkText: "View Profile"
  },
  {
    title: "CodeChef",
    logo: "https://cdn.codechef.com/images/cc-logo.svg",
    stats: [
      { label: "Problems Solved", value: "83" },
      { label: "Rating", value: "2★" },
      { label: "Current Rating", value: "1409" }
    ],
    link: "https://www.codechef.com/users/vaibhav_7897",
    linkText: "View Profile"
  }
];

const CodingProfiles = () => {
  return (
    <CodingProfilesSection id="coding-profiles">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Coding Profiles
        </SectionTitle>

        <ProfilesRow>
          {codingProfiles.map((profile, index) => (
            <ProfileCard
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
                             <ProfileLogo>
                 <img 
                   src={profile.logo} 
                   alt={`${profile.title} Logo`}
                   onError={(e) => {
                     e.target.style.display = 'none';
                     const fallback = document.createElement('div');
                     fallback.className = 'fallback-text';
                     fallback.textContent = profile.title.charAt(0);
                     e.target.parentNode.appendChild(fallback);
                   }}
                 />
               </ProfileLogo>

              <ProfileTitle>{profile.title}</ProfileTitle>

              <ProfileStats>
                {profile.stats.map((stat, statIndex) => (
                  <StatItem key={statIndex}>
                    <StatLabel>{stat.label}:</StatLabel>
                    <StatValue>{stat.value}</StatValue>
                  </StatItem>
                ))}
              </ProfileStats>

              <ProfileLink 
                href={profile.link} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                {profile.linkText}
              </ProfileLink>
            </ProfileCard>
          ))}
        </ProfilesRow>
      </Container>
    </CodingProfilesSection>
  );
};

export default CodingProfiles;
