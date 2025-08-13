import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiTwitter, FiSend, FiMapPin, FiPhone } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

const ContactSection = styled.section`
  min-height: 100vh;
  padding: 6rem 2rem;
  background: ${({ theme }) => `linear-gradient(135deg, ${theme.background}, ${theme.surface})`};
  position: relative;
  overflow: hidden;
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
    `radial-gradient(circle at ${$type === 'primary' ? 'top right' : 'bottom left'}, 
    ${theme[$type]}20 0%, 
    transparent 60%)`};
  animation: pulse 15s ease-in-out infinite alternate;
  filter: blur(60px);

  &.top-right {
    top: -50%;
    right: -50%;
  }

  &.bottom-left {
    bottom: -50%;
    left: -50%;
  }

  @keyframes pulse {
    0% { transform: scale(1); }
    100% { transform: scale(1.2); }
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 3.5rem;
  background: linear-gradient(
    120deg,
    ${({ theme }) => theme.primary},
    ${({ theme }) => theme.secondary}
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 4rem;
  text-align: center;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -1rem;
    left: 50%;
    transform: translateX(-50%);
    width: 150px;
    height: 4px;
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.primary}00,
      ${({ theme }) => theme.primary},
      ${({ theme }) => theme.primary}00
    );
  }
`;

const ContactContent = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
  
  @media (min-width: 968px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ContactInfo = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const InfoCard = styled(motion.div)`
  background: ${({ theme }) => `${theme.surface}40`};
  backdrop-filter: blur(10px);
  border: 1px solid ${({ theme }) => `${theme.border}30`};
  border-radius: 16px;
  padding: 2rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px ${({ theme }) => `${theme.primary}20`};
    border-color: ${({ theme }) => theme.primary};
  }

  svg {
    font-size: 2rem;
    color: ${({ theme }) => theme.primary};
  }
`;

const InfoContent = styled.div`
  h3 {
    color: ${({ theme }) => theme.text};
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
  }

  p {
    color: ${({ theme }) => theme.textSecondary};
    font-size: 1rem;
  }
`;

const ContactForm = styled(motion.form)`
  background: ${({ theme }) => `${theme.surface}40`};
  backdrop-filter: blur(10px);
  border: 1px solid ${({ theme }) => `${theme.border}30`};
  border-radius: 20px;
  padding: 3rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 20px 40px ${({ theme }) => `${theme.primary}10`};
  }
`;

const FormGroup = styled.div`
  position: relative;

  label {
    position: absolute;
    left: 1rem;
    top: 1rem;
    color: ${({ theme }) => theme.textSecondary};
    font-size: 0.9rem;
    transition: all 0.3s ease;
    pointer-events: none;
    padding: 0 0.5rem;
    background: ${({ theme }) => `${theme.surface}40`};
    border-radius: 4px;
  }

  input:focus ~ label,
  input:not(:placeholder-shown) ~ label,
  textarea:focus ~ label,
  textarea:not(:placeholder-shown) ~ label {
    top: -0.5rem;
    left: 0.5rem;
    font-size: 0.8rem;
    color: ${({ theme }) => theme.primary};
  }

  input,
  textarea {
    width: 100%;
    padding: 1rem;
    background: transparent;
    border: 2px solid ${({ theme }) => `${theme.border}50`};
    border-radius: 12px;
    color: ${({ theme }) => theme.text};
    font-size: 1rem;
    transition: all 0.3s ease;

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.primary};
      box-shadow: 0 0 0 4px ${({ theme }) => `${theme.primary}20`};
    }

    &::placeholder {
      color: transparent;
    }
  }

  textarea {
    min-height: 150px;
    resize: vertical;
  }
`;

const SubmitButton = styled(motion.button)`
  background: ${({ theme }) => `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`};
  color: white;
  padding: 1rem 2rem;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.3s ease;
  
  svg {
    font-size: 1.2rem;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px ${({ theme }) => `${theme.primary}40`};
  }
`;

const SocialLinks = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 4rem;
`;

const SocialLink = styled(motion.a)`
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

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Initialize EmailJS with your public key
  useEffect(() => {
    console.log('Environment variables:', {
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    });
    
    if (!import.meta.env.VITE_EMAILJS_PUBLIC_KEY) {
      console.error('EmailJS Public Key is missing!');
      return;
    }
    
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // EmailJS configuration using environment variables
      const result = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID', // Your EmailJS service ID
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID', // Your email template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: 'vaibhavkondekar7897@gmail.com'
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY' // Your EmailJS public key
      );

      if (result.status === 200) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error('Email send failed:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ContactSection id="contact">
      <AnimatedBackground>
        <RadialGradient $type="primary" className="top-right" />
        <RadialGradient $type="secondary" className="bottom-left" />
      </AnimatedBackground>

      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Get In Touch
        </SectionTitle>

        <ContactContent>
          <ContactInfo>
            <InfoCard
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <FiMapPin />
              <InfoContent>
                <h3>Location</h3>
                <p>Sangli, Maharashtra, India</p>
              </InfoContent>
            </InfoCard>

            <InfoCard
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <FiMail />
              <InfoContent>
                <h3>Email</h3>
                <p>vaibhavkondekar7897@gmail.com</p>
              </InfoContent>
            </InfoCard>

            <InfoCard
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <FiPhone />
              <InfoContent>
                <h3>Phone</h3>
                <p>+91 8766540830</p>
              </InfoContent>
            </InfoCard>
          </ContactInfo>

          <ContactForm
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <FormGroup>
              <input 
                type="text" 
                id="name" 
                placeholder=" " 
                required 
                value={formData.name}
                onChange={handleChange}
              />
              <label htmlFor="name">Your Name</label>
            </FormGroup>
            <FormGroup>
              <input 
                type="email" 
                id="email" 
                placeholder=" " 
                required 
                value={formData.email}
                onChange={handleChange}
              />
              <label htmlFor="email">Your Email</label>
            </FormGroup>
            <FormGroup>
              <textarea 
                id="message" 
                placeholder=" " 
                required
                value={formData.message}
                onChange={handleChange}
              ></textarea>
              <label htmlFor="message">Your Message</label>
            </FormGroup>
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  color: '#10b981',
                  textAlign: 'center',
                  padding: '1rem',
                  background: '#d1fae5',
                  borderRadius: '8px',
                  border: '1px solid #a7f3d0'
                }}
              >
                Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}
            
            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  color: '#ef4444',
                  textAlign: 'center',
                  padding: '1rem',
                  background: '#fee2e2',
                  borderRadius: '8px',
                  border: '1px solid #fecaca'
                }}
              >
                Failed to send message. Please try again or contact me directly.
              </motion.div>
            )}

            <SubmitButton
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
              <FiSend />
            </SubmitButton>
          </ContactForm>
        </ContactContent>

        <SocialLinks
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <SocialLink
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
          >
            <FiGithub />
          </SocialLink>
          <SocialLink
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
          >
            <FiLinkedin />
          </SocialLink>
          <SocialLink
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
          >
            <FiTwitter />
          </SocialLink>
          <SocialLink
            href="mailto:vaibhavkondekar7897@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
          >
            <FiMail />
          </SocialLink>
        </SocialLinks>
      </Container>
    </ContactSection>
  );
};

export default Contact;
