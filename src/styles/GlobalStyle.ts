// GlobalStyle.ts
import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  /* Modern CSS Reset */
  *, *::before, *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
    padding: 0;
    font: inherit;
  }

  html, body, #root {
    height: 100%;
    width: 100%;
    overflow: hidden; /* 전체 페이지 스크롤 방지 */
  }

  body {
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    font-family: sans-serif; /* Replace with your font */
    background-color: ${(props) => props.theme.bgColor};
    color: ${(props) => props.theme.textColor};
  }

  img, picture, video, canvas, svg {
    display: block;
    max-width: 100%;
  }

  button {
    cursor: pointer;
    background: none;
    border: none;
  }

  ul, ol {
    list-style: none;
  }
`;