import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import Ai from "../../Assets/Projects/AI.png";
import Netflix from "../../Assets/Projects/NEFTLIX.png";
import GameHub from "../../Assets/gamehub.png";;

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Ai}
              isBlog={false}
              title="Ai Summarizer"
              ghLink="https://github.com/nitin-pandita/Ai-Summarizer.git"
              description="Ai summarizer is a website where you can summarize the article or blog. You can also get the summary of the article or blog in the form of a summary."
              demoLink="https://articles-ai-summarizer.netlify.app/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Netflix}
              isBlog={false}
              title="NETFLIX GPT"
              ghLink="https://github.com/Kahanhaikaran/Netflix_gpt"
              description="NETFLIX GPT is a website where you can search for movies and TV shows and get the details of the movie and TV show. With the help of GPT-3, you can also get the summary of the movie or TV show."
              demoLink="https://netflix-gpt-gi68.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={GameHub}
              isBlog={false}
              title="GameZone"
              description="GameZone, the ultimate gaming paradise for all gamers, brought to life by a passionate team of gaming enthusiasts! GameZone is not just a gaming platform; it's an immersive universe designed to revolutionize your gaming experience like never before."
              ghLink="https://github.com/Kahanhaikaran/gamezone/tree/main/GameZone"
              demoLink="https://gamezone-24un.vercel.app/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
