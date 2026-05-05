import { Container } from "./styles";
import image1 from "../../assets/rudra-bhaskar-portrait.jpeg";
import htmlIcon from "../../assets/html-icon.svg";
import mysqlIcon from "../../assets/mysql-icon.svg";
import vscodeIcon from "../../assets/vscode-icon.svg";
import cssIcon from "../../assets/css-icon.svg";
import jsIcon from "../../assets/js-icon.svg";
import nodeIcon from "../../assets/node-icon.svg";
import reactIcon from "../../assets/react-icon.svg";
import typescriptIcon from "../../assets/typescript-icon.svg";
import bootstrapIcon from "../../assets/bootstrap-icon.svg";
import angularIcon from "../../assets/angular-icon.png";
import mongoDB from "../../assets/mongodb-icon.jpg";
import { details } from "../../Constant";

export function About() {
  return (
    <Container id="about">
      <div className="about-text">
        <h2>About Me</h2>       
         {details?.aboutMe.map((e)=><p className="mb-3">{e}</p>)}
        <h3>Here are my main skills:</h3>
          <div className="hard-skills">
            <div className="hability" title="VS Code" >
              <img src={vscodeIcon} alt="Visual Studio Code" />
            </div>
            <div className="hability" title="React">
              <img src={reactIcon} alt="React" />
            </div>
            <div className="hability" title="Angular">
              <img src={angularIcon} alt="Angular" />
            </div>
            <div className="hability" title="TypeScript">
              <img src={typescriptIcon} alt="TypeScript" />
            </div>
            <div className="hability" title="Node JS">
              <img src={nodeIcon} alt="Node.js" />
            </div>
            <div className="hability" title="HTML">
              <img src={htmlIcon} alt="HTML" />
            </div>
            <div className="hability" title="CSS">
              <img src={cssIcon} alt="CSS" />
            </div>
            <div className="hability" title="Bootstrap">
              <img src={bootstrapIcon} alt="Bootstrap" />
            </div>
            <div className="hability" title="Javascript">
              <img src={jsIcon} alt="JavaScript" />
            </div>
            <div className="hability" title="MySQL">
              <img src={mysqlIcon} alt="MySQL" />
            </div>
            <div className="hability" title="MongoDB">
              <img src={mongoDB} alt="MongoDB" />
            </div>
        </div>
      </div>
      <div className="about-image">
        <img style={{ borderRadius: "20px" }} src={image1} alt="Rudra Bhaskar portrait" />
      </div>
    </Container>
  );
}
