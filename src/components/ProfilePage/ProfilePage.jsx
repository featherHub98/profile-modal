import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import "./ProfilePage.css"
import avatarImage from "./profile.jpg"
import coverImage from "./glasses.jpg"
const ProfilePage = ()=>{
   const user= {
    name : 'Mouhammed Graba',
    title: 'FullStack Developer',
    email: 'gomyexample@gmail.com',
    location :'Sousse, Tunisie',
    bio : 'Passionate developer on a quest for knowledge',
    skills:  ['React', 'JavaScript', 'HTML/CSS', 'Node.js', 'Bootstrap'],
    avatar : avatarImage,
    coverImage: coverImage,
    social :{
         github: 'https://github.com/featherhub98'
    }

   }
    return (
    <Container fluid className="profile-container">
      {/* Cover Photo */}
      <Row>
        <Col>
          <div className="cover-photo">
            <img 
              src={user.coverImage} 
              alt="Cover" 
              className="cover-img"
            />
          </div>
        </Col>
      </Row>

      <Row className="main-content">
        <Col lg={4} className="sidebar">
          {/* Profile Card */}
          <Card className="profile-card">
            <Card.Body className="text-center">
              <div className="avatar-container">
                <img 
                  src={user.avatar} 
                  alt="Profile" 
                  className="avatar"
                />
              </div>
              <h3 className="mt-3">{user.name}</h3>
              <p className="text-muted">{user.title}</p>
              <p className="text-muted">
                <i className="bi bi-geo-alt"></i> {user.location}
              </p>
              
              <div className="social-links mt-3">
                <Button 
                  variant="outline-primary" 
                  size="sm" 
                  className="me-2"
                  href={user.social.linkedin}
                  target="_blank"
                >
                  LinkedIn
                </Button>
                <Button 
                  variant="outline-dark" 
                  size="sm" 
                  className="me-2"
                  href={user.social.github}
                  target="_blank"
                >
                  GitHub
                </Button>
                <Button 
                  variant="outline-info" 
                  size="sm"
                  href={user.social.twitter}
                  target="_blank"
                >
                  Twitter
                </Button>
              </div>

              <div className="mt-4">
                <Button variant="primary" className="me-2">Message</Button>
                <Button variant="outline-secondary">Follow</Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={8} className="content-area">
          {/* About Section */}
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">About</h5>
            </Card.Header>
            <Card.Body>
              <p>{user.bio}</p>
              <div className="contact-info">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Location:</strong> {user.location}</p>
              </div>
            </Card.Body>
          </Card>

          {/* Skills Section */}
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Skills</h5>
            </Card.Header>
            <Card.Body>
              <div className="skills-container">
                {user.skills.map((skill, index) => (
                  <Badge 
                    key={index} 
                    bg="primary" 
                    className="skill-badge me-2 mb-2"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card.Body>
          </Card>

          {/* Experience Section */}
          <Card>
            <Card.Header>
              <h5 className="mb-0">Experience</h5>
            </Card.Header>
            <Card.Body>
              <div className="experience-item">
                <h6>Freelance Developer</h6>
                <p className="text-muted mb-1"> 2023 - Present</p>
                <p className="mb-0">Developing and maintaining web applications using React and modern JavaScript.</p>
              </div>
              
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
export default ProfilePage