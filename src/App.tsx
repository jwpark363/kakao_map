import styled, { ThemeProvider } from 'styled-components'
import KakaoMap from './components/KakaoMap'
import { GlobalStyle } from './styles/GlobalStyle'
import { darkTheme, lightTheme } from './styles/theme'
import { useThemeStore } from './store/ThemeStore';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import LegendFilter from './components/Legend';

const Layout = styled.div`
  display: grid;
  grid-template-rows: auto 1fr;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
`;

const Container = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  height: 100%;
`;

function App() {
  const { isDark } = useThemeStore();
  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Layout>
        <Header />
        <Container>
          <KakaoMap />
          <Sidebar />
          <LegendFilter />
        </Container>
      </Layout>
    </ThemeProvider>
)
}

export default App
