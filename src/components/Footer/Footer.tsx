import { Container } from './styles'

import reactIcon from '../../assets/react-icon.svg'
import linkedin from '../../assets/linkedin.svg'
import github from '../../assets/github.svg'
import { details } from '../../Constant'

export function Footer() {
  return (
    <Container className="footer">
      <h2>Made with  <img src={reactIcon} alt="React"  width={25} height={25}/> by {details?.myName}</h2>
      <div>
        {/* <p> */}
          {/* This Website was made with <img src={reactIcon} alt="React" /> */}
          {/* <span>❤️</span> */}
        {/* </p> */}
      </div>

      <div className="social-media">
        <a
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
    </Container>
  )
}
