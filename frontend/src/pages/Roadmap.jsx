import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

export default function Roadmap() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function search(event) {
    event.preventDefault();
    const skill = query.trim().toLowerCase();
    if (skill) navigate(`/display.html?skill=${encodeURIComponent(skill)}`);
  }

  return (
    <>
      <Navbar />
      <main className="hero">
        <h1>Find Your Perfect Roadmap</h1>
        <p>Search by skill, career, or goal to start your personalized journey</p>
        <form onSubmit={search}>
          <input
            type="text"
            id="searchInput"
            aria-label="Skill, career, or goal"
            placeholder="What would you like to learn?"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />{' '}
          <button id="searchBtn" type="submit">Search</button>
        </form>
      </main>
    </>
  );
}
