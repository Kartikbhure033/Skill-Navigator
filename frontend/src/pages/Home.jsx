import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import SkillCard from '../components/SkillCard.jsx';
import FAQ from '../components/FAQ.jsx';

const skills = [
  {
    "icon": "design-icon",
    "symbol": "fa-palette",
    "level": "Beginner",
    "title": "UI/UX Design",
    "description": "Learn user-centered design principles and create stunning interfaces",
    "rating": "4.7",
    "students": "8,900 students",
    "duration": "6 weeks"
  },
  {
    "icon": "data-icon",
    "symbol": "fa-chart-line",
    "level": "Intermediate",
    "title": "Data Analysis",
    "description": "Analyze data to drive business decisions using modern tools and techniques",
    "rating": "4.9",
    "students": "15,600 students",
    "duration": "10 weeks"
  },
  {
    "icon": "pm-icon",
    "symbol": "fa-users",
    "level": "Advanced",
    "title": "Project Management",
    "description": "Lead teams and deliver projects successfully with proven methodologies",
    "rating": "4.6",
    "students": "7,200 students",
    "duration": "12 weeks"
  },
  {
    "icon": "ml-icon",
    "symbol": "fa-brain",
    "level": "Beginner",
    "title": "Machine Learning",
    "description": "Build intelligent systems and understand AI fundamentals",
    "rating": "4.8",
    "students": "11,300 students",
    "duration": "14 weeks"
  },
  {
    "icon": "marketing-icon",
    "symbol": "fa-bullhorn",
    "level": "Intermediate",
    "title": "Digital Marketing",
    "description": "Master online marketing strategies and grow your digital presence",
    "rating": "4.5",
    "students": "9,800 students",
    "duration": "8 weeks"
  }
];
const questions = [
  {
    "question": "❓ What is Skill Navigator?",
    "answer": "Skill Navigator is a learning platform that helps you discover skill-based roadmaps and curated YouTube content to master any topic — from coding to design."
  },
  {
    "question": "❓ How is this different from just searching YouTube?",
    "answer": "Instead of getting random results, Skill Navigator provides structured roadmaps and only the best video content, so you always know what to learn next.."
  },
  {
    "question": "❓ Is Skill Navigator free to use?",
    "answer": "Yes! Skill Navigator is 100% free. You can explore roadmaps and watch all recommended videos without paying anything..."
  },
  {
    "question": "❓ Are the roadmaps beginner-friendly?",
    "answer": "Absolutely! Each roadmap is designed to guide you step-by-step — whether you're just starting or want to go pro..."
  },
  {
    "question": "❓ What makes Skill Navigator different from other platforms?",
    "answer": "It gives you step-by-step roadmaps with the best YouTube videos — no random content, no confusion, and 100% free."
  },
  {
    "question": "❓ Is Skill Navigator powered by AI?",
    "answer": "We currently offer smart curation based on user interests and topic tags. AI-based features like auto-recommendation and smart search are coming soon!."
  }
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <div className="hero-section">
          <div className="ai-badge">
            <i className="fas fa-sparkles"></i>
    </div>
          <h1 className="hero-title">
            Navigate Your Skills,<br />
            <span className="gradient-text">Shape Your Future</span>
          </h1>
          <p className="hero-description">
            Discover your potential with Youtube recommendaions,<br />
            personalized learning paths, and career roadmaps that adapt to<br />
            your unique journey.
          </p>
          <div className="hero-buttons">
            <Link to="/roadmap.html" className="btn btn-secondary">
              Start Journey
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </main>
      <main id="skills-section" className="main-content">
        <div className="skills-section">
          <h1 className="section-title gradient-text">Top-Rated Skills</h1>
          <p className="section-description">Discover trending skills and grow with smart learning paths built around YouTube's best content</p>
          <div className="skills-grid">
            {skills.map(skill => <SkillCard key={skill.title} skill={skill} />)}
          </div>
        </div>
      </main>
      <FAQ questions={questions} />
      <Footer />
    </>
  );
}
