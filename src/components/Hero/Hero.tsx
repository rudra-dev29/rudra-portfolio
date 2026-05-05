import { BrowserRouter } from "react-router-dom"
import { Container } from "./styles"
import ScrollAnimation from "react-animate-on-scroll"
import illustration from "../../assets/course_pivot-t1.png"
import linkedin from '../../assets/linkedin.svg'
import github from '../../assets/github.svg'
import Hello from '../../assets/Hello.gif'
import { details } from "../../Constant"
export function Hero() {
  return (
    <Container id="home">
      <div className="hero-text">
        <ScrollAnimation animateIn="fadeInUp">
          <p>Hello <img src={Hello} alt="Hello" width={20} height={20} />, I'm</p>
        </ScrollAnimation>
        <ScrollAnimation animateIn="fadeInUp">
          <h1>{details?.fullName}</h1>
        </ScrollAnimation>
        <ScrollAnimation animateIn="fadeInUp">
          <h3>{details?.role}</h3>
        </ScrollAnimation>
        <ScrollAnimation animateIn="fadeInUp">
          <p className="small-resume">{details?.expYear} Years of Experience</p>
        </ScrollAnimation>
        <ScrollAnimation animateIn="fadeInUp">
          <BrowserRouter>
            <a href={details?.linkedin} className="button">Contact</a>
          </BrowserRouter>
        </ScrollAnimation>
        
        <ScrollAnimation animateIn="fadeInUp">
      <div className="social-media"><a
        href={details?.linkedin}
        target="_blank"
        rel="noreferrer"
      >
        <img src={linkedin} alt="Linkedin" width={36} height={36} />
      </a>
      <a
        href={details?.github}
        target="_blank"
        rel="noreferrer"
      >
        <img src={github} alt="GitHub" width={36} height={36} />
      </a>
        </div>
        </ScrollAnimation>
        
      </div>
      <div className="hero-image">
        <ScrollAnimation animateIn="fadeInRight">
          <img src={illustration} alt="Ilustração" width={500} height={500} />
        </ScrollAnimation>
      </div>
    </Container>
  )
}