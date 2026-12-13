import { useState } from 'react';

export default function FAQ({ questions }) {
  const [activeQuestion, setActiveQuestion] = useState(null);

  return (
    <main id="faq-section" className="main-content">
      <div className="faq-section">
        <h1 className="section-title gradient-text">Frequently Asked Questions</h1>
        <p className="section-description">Everything you need to know about Skill Navigator</p>
        <div className="faq-container">
          {questions.map(({ question, answer }, index) => {
            const active = activeQuestion === index;
            const toggle = () => setActiveQuestion(active ? null : index);
            const answerId = `faq-answer-${index}`;

            return (
              <div className={active ? 'faq-item active' : 'faq-item'} key={question}>
                <div
                  className="faq-question flex items-center justify-between"
                  role="button"
                  tabIndex={0}
                  aria-expanded={active}
                  aria-controls={answerId}
                  onClick={toggle}
                  onKeyDown={event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      toggle();
                    }
                  }}
                >
                  <span>{question}</span>
                  <i className="fas fa-chevron-down" />
                </div>
                <div className="faq-answer" id={answerId} aria-hidden={!active}>
                  <p>{answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
