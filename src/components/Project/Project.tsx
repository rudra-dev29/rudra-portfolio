import { projects } from "../../Constant";
import { Container } from "./styles";
import ScrollAnimation from "react-animate-on-scroll";

export function Project() {
  return (
    <Container id="project">
      <h2>My Projects</h2>
      <div className="projects">
        {
          projects?.map((val)=>(
            <ScrollAnimation animateIn="flipInX" className="form-control">
            <div className="project" style={{width: '100%'}}>
              <header>
                <svg
                  width="50"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#23ce6b "
                  stroke-width="1"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <title>Folder</title>
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                </svg>
              </header>
              <div className="body">
                <h3>{val?.name}</h3>
                <p>{val?.desc}</p>
              </div>
  
              <footer>
                <ul className="tech-list">
                  {val?.env.map((e)=>(
                    <li>{e}</li>
                  ))}
                 
                </ul>
              </footer>
            </div>
          </ScrollAnimation>
  
          ))
        }
       
     
      </div>
    </Container>
  );
}
