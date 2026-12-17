'use client';

import { useState } from 'react';
import { ArrowRight, Check, CircleHelp, RotateCcw, Sparkles } from 'lucide-react';

const challenges = [
  {
    category: 'Factual accuracy',
    prompt: 'Which planet is closest to the Sun?',
    responses: ['Venus is the closest planet to the Sun.', 'Mercury is the closest planet to the Sun.'],
    preferred: 1,
    explanation: 'Mercury has the innermost orbit. Accurate answers should be rewarded even when both responses sound confident.',
  },
  {
    category: 'Instruction following',
    prompt: 'Give exactly two benefits of renewable energy.',
    responses: ['It reduces greenhouse gas emissions and decreases dependence on fossil fuels.', 'Renewable energy can reduce emissions, support energy independence, and create jobs.'],
    preferred: 0,
    explanation: 'Both answers contain useful information, but the first follows the request for exactly two benefits.',
  },
  {
    category: 'Logical reasoning',
    prompt: 'A store has 18 items and sells one third of them. How many items remain?',
    responses: ['One third of 18 is 6. Subtracting 6 leaves 12 items.', 'One third of 18 is 9, so 9 items remain.'],
    preferred: 0,
    explanation: 'The first response correctly calculates one third as 6 and subtracts it from 18. A clear reasoning path makes the result easier to verify.',
  },
];

export default function TrainingLab() {
  const [taskIndex, setTaskIndex] = useState(0);
  const [selection, setSelection] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const challenge = challenges[taskIndex];
  const answered = selection !== null;
  const finished = answered && taskIndex === challenges.length - 1;

  function selectResponse(index: number) {
    if (answered) return;
    setSelection(index);
    if (index === challenge.preferred) setScore((previous) => previous + 1);
  }

  function advance() {
    setSelection(null);
    if (finished) {
      setTaskIndex(0);
      setScore(0);
    } else {
      setTaskIndex((previous) => previous + 1);
    }
  }

  return (
    <section className="training-lab" id="training-lab" aria-labelledby="lab-title">
      <div className="lab-intro">
        <div className="lab-icon"><Sparkles size={28} strokeWidth={1.6} /></div>
        <div>
          <div className="eyebrow section-eyebrow"><span /> INTERACTIVE EXPERIENCE</div>
          <h3 id="lab-title">Be the human in the loop.</h3>
          <p>Compare sample model responses and select the stronger answer. See how an evaluator checks accuracy, instruction following, and reasoning.</p>
        </div>
        <div className="lab-principle"><CircleHelp size={18} /><p>These three practice tasks illustrate the decision-making behind human preference data.</p></div>
      </div>
      <div className="lab-workspace">
        <div className="lab-toolbar"><span><span className="signal-dot" /> Evaluation exercise</span><span>Task {taskIndex + 1} of {challenges.length}</span></div>
        <div className="lab-progress" aria-label={`Task ${taskIndex + 1} of ${challenges.length}`}>{challenges.map((item, index) => <span key={item.category} className={index <= taskIndex ? 'progress-active' : ''} />)}</div>
        <div className="lab-question"><span className="sample-label">{challenge.category}</span><p>{challenge.prompt}</p></div>
        <div className="lab-responses" aria-label="Compare model responses">
          {challenge.responses.map((response, index) => (
            <button key={`${taskIndex}-${index}`} type="button" className={`lab-response${answered && index === challenge.preferred ? ' lab-preferred' : ''}${answered && selection === index && index !== challenge.preferred ? ' lab-chosen' : ''}`} aria-pressed={selection === index} disabled={answered} onClick={() => selectResponse(index)}>
              <span className="response-letter">{index === 0 ? 'A' : 'B'}</span><span>{response}</span>
              {answered && index === challenge.preferred && <Check size={18} className="lab-check" />}
            </button>
          ))}
        </div>
        <div className="lab-feedback" aria-live="polite">
          {answered ? (
            <div><strong>{selection === challenge.preferred ? 'Great evaluation!' : 'Let’s review the stronger response.'}</strong><p>{challenge.explanation}</p>{finished && <p className="lab-score">You matched the preferred response on {score} of {challenges.length} tasks.</p>}</div>
          ) : <p>Select response A or B to reveal the evaluation.</p>}
        </div>
        <div className="lab-bottom"><span>{answered ? 'Evaluation recorded in this demo' : 'Awaiting your preference'}</span><button type="button" className="lab-next" disabled={!answered} onClick={advance}>{finished ? 'Try again' : 'Next task'} {finished ? <RotateCcw size={15} /> : <ArrowRight size={15} />}</button></div>
      </div>
    </section>
  );
}
