
import './App.css'
import About from './components/About'
import Contact from './components/Contact'
import EducationJourney from './components/Education'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'

function App() {

  return (
    <div className='bg-gray-50 text-base-content'>

      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Skills></Skills>
      <Projects></Projects>
      <EducationJourney></EducationJourney>
      <Contact></Contact>
      <Footer></Footer>

    </div>
  )
}

export default App
