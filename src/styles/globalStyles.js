import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.text};
    overflow-x: hidden;
    width: 100%;
    max-width: 100vw;
  }

  #root {
    width: 100%;
    max-width: 100vw;
    overflow-x: hidden;
  }

  section {
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
    padding: 6rem 0;
    position: relative;
  }

  h1, h2, h3, h4, h5, h6 {
    margin: 0;
    padding: 0;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    border: none;
    outline: none;
    cursor: pointer;
    background: none;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  @media (max-width: 768px) {
    section {
      padding: 4rem 0;
    }
  }
`;

export default GlobalStyle;
