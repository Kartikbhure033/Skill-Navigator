import { useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Roadmap from './pages/Roadmap.jsx';
import Display from './pages/Display.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import homeStyle from './styles/style.css?inline';
import roadmapStyle from './styles/roadmap.css?inline';
import displayStyle from './styles/display.css?inline';
import loginStyle from './styles/login.css?inline';
import signupStyle from './styles/signup.css?inline';

function Page({ title, css, children }) {
  const { pathname, search, hash } = useLocation();
  useLayoutEffect(() => {
    document.title = title;
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, search, hash, title]);

  return <><style>{css}</style>{children}</>;
}

export default function App() {
  const { search } = useLocation();
  const home = <Page title="Skill Navigator - Navigate Your Skills, Shape Your Future" css={homeStyle}><Home /></Page>;
  const login = <Page title="Sign In - Skill Navigator" css={loginStyle}><Login /></Page>;

  return (
    <Routes>
      <Route path="/" element={home} />
      <Route path="/index.html" element={home} />
      <Route path="/roadmap.html" element={<Page title="Roadmap - Skill Navigator" css={roadmapStyle}><Roadmap /></Page>} />
      <Route path="/display.html" element={<Page title="Skill Roadmap" css={displayStyle}><Display key={search} /></Page>} />
      <Route path="/loginin.html" element={login} />
      <Route path="/login.html" element={login} />
      <Route path="/signup.html" element={<Page title="Join Skill Navigator" css={signupStyle}><Signup /></Page>} />
      <Route path="/reset-password" element={<Page title="Reset Password - Skill Navigator" css={loginStyle}><ResetPassword /></Page>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
