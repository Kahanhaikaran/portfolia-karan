import React from "react";
import ProjectCards from "../Projects/ProjectCards";
import { Col, Container, Row } from "react-bootstrap";
import Particle from "../Particle";
import Ai from "../../Assets/Projects/AI.png";
import CertificateCard from "./CertificateCard";
import css from "./Assets/css.png";
import certificate1 from "./Assets/certificate1.png";
import certificate2 from "./Assets/certificate2.png";
import openSource from "./Assets/oracle.png";
import hackathon from "./Assets/cert3.png";
import hackathon2 from "./Assets/cert4.png";
const Certificate = () => {
  return (
    <div>
      <Container fluid className="project-section">
        <Particle />
        <Container>
          <h1 className="project-heading">
            My <strong className="purple">Certifications </strong>
          </h1>
          <p style={{ color: "white" }}>
            Here are a few certificate that i have achieved.
          </p>
          <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
            <Col md={4} className="project-card">
              <CertificateCard
                imgPath={css}
                isBlog={true}
                crLink="https://www.hackerrank.com/certificates/5335d651989f"
                title="Hacker Rank Problem Solving (Basic)"
                description="Awarded the HackerRank Problem Solving (Basic) Certificate for demonstrating proficiency in fundamental problem-solving skills and programming logic. This certification validates the ability to write efficient algorithms and solve computational problems using structured and logical approaches."
              />
            </Col>
            <Col md={4} className="project-card">
              <CertificateCard
                imgPath={certificate1}
                isBlog={true}
                crLink="https://drive.google.com/file/d/1iv8_E6yfV1J13EesQs4uvFmATjUnFrtq/view?usp=sharing"
                title="DevOps Masterclass"
                description="Completed the DevOps MasterClass covering Terraform, Kubernetes, Ansible, and Docker. Gained practical experience in automating infrastructure, container orchestration, and CI/CD workflows."
              />
            </Col>
            <Col md={4} className="project-card">
              <CertificateCard
                imgPath={certificate2}
                isBlog={true}
                crLink="https://drive.google.com/file/d/1ztz1H_QbdtBQ7P2nD1X8nbtepxfc6nU9/view?usp=sharing"
                title="Mastering Full Stack Development"
                description="Completed the Master Full Stack Web Development Program focusing on React.js, Node.js, Express, and MongoDB. Gained hands-on experience in building dynamic, scalable, and responsive web applications end-to-end."
              />
            </Col>
            <Col md={4} className="project-card">
              <CertificateCard
                imgPath={hackathon}
                isBlog={true}
                crLink="https://courses.cognitiveclass.ai/certificates/982793ce0d6f47468af3e3783f2e34bb"
                title="SQL and Relational Databases 101"
                description="Completed the SQL and Relational Databases 101 course, gaining foundational knowledge in database management, querying, and data manipulation using SQL."
              />
            </Col>
            <Col md={4} className="project-card">
              <CertificateCard
                imgPath={openSource}
                isBlog={true}
                crLink="https://catalog-education.oracle.com/pls/certview/sharebadge?id=E0D63B1486E558D1FC3DD4604882BCF0B2BBCB2B3E8F05E53260654F5D1932F2"
                title="Oracle APEX Cloud Developer Professional"
                description="Earned the Oracle APEX Cloud Developer Professional certification, demonstrating expertise in building and deploying applications using Oracle Application Express (APEX) on cloud platforms."
              />
            </Col>
            <Col md={4} className="project-card">
              <CertificateCard
                imgPath={hackathon2}
                isBlog={true}
                crLink="https://www.udemy.com/certificate/UC-9db64206-8ce9-4c03-bb4c-97e266dae87b/"
                title="React.js Complete Course"
                description="Completed a comprehensive React.js course, mastering component-based architecture, state management, and building dynamic user interfaces for modern web applications."
              />
            </Col>
          </Row>
        </Container>
      </Container>
    </div>
  );
};

export default Certificate;
