import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { Main } from './components/Main/Main'
import { GlobalStyle } from './styles/global'
import { Helmet } from 'react-helmet-async'
import 'react-toastify/dist/ReactToastify.css'

function App() {
  return (
    <>
      <Helmet>
        <title>Rudra Bhaskar | Frontend Developer Portfolio</title>
        <meta name="description" content="Rudra Bhaskar is a Frontend Developer in India with 3+ years experience in React, Angular, and TypeScript. View real-world projects, dashboards, and full-stack applications." />
        <meta property="og:title" content="Rudra Bhaskar | Frontend Developer Portfolio" />
        <meta property="og:description" content="Explore the portfolio of Rudra Bhaskar, a frontend developer building user-friendly web applications with React, Angular, TypeScript, and Firebase." />
        <meta property="og:url" content="https://rudra-bhaskar-portfolio.web.app/" />
        <meta property="og:image" content="https://rudra-bhaskar-portfolio.web.app/Images/rudra-bhaskar-portfolio-preview.jpg" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Rudra Bhaskar | Frontend Developer Portfolio" />
        <meta name="twitter:description" content="Explore the portfolio of Rudra Bhaskar, a frontend developer building user-friendly web applications with React, Angular, TypeScript, and Firebase." />
        <meta name="twitter:image" content="https://rudra-bhaskar-portfolio.web.app/Images/rudra-bhaskar-portfolio-preview.jpg" />
      </Helmet>
      <GlobalStyle />
      <Header />
      <Main />
      <Footer />
    </>
  )
}

export default App
