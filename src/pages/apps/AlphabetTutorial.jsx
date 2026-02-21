import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { updateCurrentLesson, markLessonComplete } from '../../services/firestore';
import { LESSONS, getConsonantsForLesson } from '../../data/amharicAlphabet';
import './Apps.css';

export function AlphabetTutorial() {
  const { user, userProgress, refreshUserData } = useAuth();
  const [view, setView] = useState('lessons');
  const [currentLessonId, setCurrentLessonId] = useState(null);
  const [currentConsonantIndex, setCurrentConsonantIndex] = useState(0);

  // Quiz state
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);

  const completedLessons = userProgress?.completedLessons || [];
  const completedCount = LESSONS.filter(l => completedLessons.includes(l.id)).length;

  const currentLesson = LESSONS.find(l => l.id === currentLessonId);
  const lessonConsonants = useMemo(
    () => (currentLessonId ? getConsonantsForLesson(currentLessonId) : []),
    [currentLessonId]
  );

  // Start a lesson
  const handleStartLesson = useCallback(async (lessonId) => {
    setCurrentLessonId(lessonId);
    setCurrentConsonantIndex(0);
    setView('flashcards');
    if (user) {
      try { await updateCurrentLesson(user.uid, lessonId); } catch (e) { console.error(e); }
    }
  }, [user]);

  // Generate quiz questions
  const generateQuestions = useCallback(() => {
    const consonants = getConsonantsForLesson(currentLessonId);
    if (consonants.length === 0) return [];

    const allForms = consonants.flatMap(c => c.forms.map(f => ({ ...f, consonantId: c.id })));
    const quizQuestions = [];

    for (let i = 0; i < 10; i++) {
      const isCharToTranslit = Math.random() < 0.6;
      const correctForm = allForms[Math.floor(Math.random() * allForms.length)];

      // Build distractors from other forms in the lesson
      const otherForms = allForms.filter(
        f => f.char !== correctForm.char && f.translit !== correctForm.translit
      );
      const shuffledOthers = otherForms.sort(() => Math.random() - 0.5).slice(0, 3);

      if (isCharToTranslit) {
        const options = [
          { label: correctForm.translit, correct: true },
          ...shuffledOthers.map(f => ({ label: f.translit, correct: false })),
        ].sort(() => Math.random() - 0.5);

        quizQuestions.push({
          type: 'char-to-translit',
          prompt: correctForm.char,
          promptLabel: 'What is the transliteration of this character?',
          options,
        });
      } else {
        const options = [
          { label: correctForm.char, correct: true },
          ...shuffledOthers.map(f => ({ label: f.char, correct: false })),
        ].sort(() => Math.random() - 0.5);

        quizQuestions.push({
          type: 'translit-to-char',
          prompt: correctForm.translit,
          promptLabel: 'Which character matches this transliteration?',
          options,
        });
      }
    }

    return quizQuestions;
  }, [currentLessonId]);

  // Start quiz
  const handleStartQuiz = useCallback(() => {
    const q = generateQuestions();
    setQuestions(q);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setAnswered(false);
    setView('quiz');
  }, [generateQuestions]);

  // Handle answer selection
  const handleSelectAnswer = useCallback((optionIndex) => {
    if (answered) return;
    setSelectedAnswer(optionIndex);
    setAnswered(true);
    if (questions[currentQuestionIndex].options[optionIndex].correct) {
      setScore(prev => prev + 1);
    }
  }, [answered, questions, currentQuestionIndex]);

  // Next question or show results
  const handleNextQuestion = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setView('results');
    }
  }, [currentQuestionIndex, questions.length]);

  // Handle quiz completion
  const handleFinishQuiz = useCallback(async () => {
    const passed = score >= 7;
    if (passed && user && currentLesson) {
      try {
        await markLessonComplete(user.uid, currentLessonId, currentLesson.points);
        await refreshUserData();
      } catch (e) {
        console.error(e);
      }
    }
    setView('results');
  }, [score, user, currentLesson, currentLessonId, refreshUserData]);

  // Back to lessons
  const handleBackToLessons = useCallback(() => {
    setView('lessons');
    setCurrentLessonId(null);
    setCurrentConsonantIndex(0);
    setQuestions([]);
    setScore(0);
  }, []);

  // ===================== RENDER =====================

  return (
    <div className="app-container">
      <div className="app-header">
        <Link to="/dashboard" className="back-link">← Back to Dashboard</Link>
        <h1 className="app-title">Amharic Alphabet Tutorial</h1>
      </div>

      <div className="app-content">
        {view === 'lessons' && (
          <LessonSelector
            completedLessons={completedLessons}
            completedCount={completedCount}
            onStartLesson={handleStartLesson}
          />
        )}

        {view === 'flashcards' && (
          <FlashcardView
            lesson={currentLesson}
            consonants={lessonConsonants}
            currentIndex={currentConsonantIndex}
            onSetIndex={setCurrentConsonantIndex}
            onStartQuiz={handleStartQuiz}
            onBack={handleBackToLessons}
          />
        )}

        {view === 'quiz' && questions.length > 0 && (
          <QuizView
            questions={questions}
            currentIndex={currentQuestionIndex}
            selectedAnswer={selectedAnswer}
            answered={answered}
            onSelectAnswer={handleSelectAnswer}
            onNext={handleNextQuestion}
            onFinish={handleFinishQuiz}
            onBack={handleBackToLessons}
          />
        )}

        {view === 'results' && (
          <QuizResults
            score={score}
            total={10}
            lesson={currentLesson}
            onRetry={handleStartQuiz}
            onBackToLessons={handleBackToLessons}
          />
        )}
      </div>
    </div>
  );
}

// ==================== LESSON SELECTOR ====================

function LessonSelector({ completedLessons, completedCount, onStartLesson }) {
  const progressPercent = Math.round((completedCount / LESSONS.length) * 100);

  return (
    <div className="at-lesson-selector">
      <div className="at-overall-progress">
        <div className="at-progress-header">
          <span className="at-progress-label">Overall Progress</span>
          <span className="at-progress-count">{completedCount} of {LESSONS.length} lessons completed</span>
        </div>
        <div className="at-progress-bar">
          <div className="at-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      <div className="at-lesson-grid">
        {LESSONS.map((lesson) => {
          const isCompleted = completedLessons.includes(lesson.id);
          return (
            <div key={lesson.id} className={`at-lesson-card ${isCompleted ? 'at-lesson-completed' : ''}`}>
              {isCompleted && <span className="at-completion-badge">✓ Complete</span>}
              <h3 className="at-lesson-title">{lesson.title}</h3>
              <p className="at-lesson-chars">{lesson.description}</p>
              <p className="at-lesson-points">{lesson.points} points</p>
              <button
                className="at-lesson-btn"
                onClick={() => onStartLesson(lesson.id)}
              >
                {isCompleted ? 'Review' : 'Start Lesson'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==================== FLASHCARD VIEW ====================

function FlashcardView({ lesson, consonants, currentIndex, onSetIndex, onStartQuiz, onBack }) {
  const current = consonants[currentIndex];
  if (!current) return null;

  return (
    <div className="at-flashcard-view">
      <div className="at-flashcard-header">
        <button className="at-back-btn" onClick={onBack}>← Back to Lessons</button>
        <h2 className="at-flashcard-title">{lesson.title}</h2>
        <p className="at-flashcard-subtitle">
          Consonant {currentIndex + 1} of {consonants.length}: <strong>{current.baseName}</strong>
        </p>
      </div>

      <div className="at-step-dots">
        {consonants.map((_, i) => (
          <span
            key={i}
            className={`at-dot ${i === currentIndex ? 'at-dot-active' : ''} ${i < currentIndex ? 'at-dot-visited' : ''}`}
            onClick={() => onSetIndex(i)}
          />
        ))}
      </div>

      <div className="at-forms-grid">
        {current.forms.map((form) => (
          <div key={form.order} className="at-form-card">
            <span className="at-form-vowel">{form.vowel}</span>
            <span className="at-form-char">{form.char}</span>
            <span className="at-form-translit">{form.translit}</span>
          </div>
        ))}
      </div>

      <div className="at-flashcard-nav">
        <button
          className="at-nav-btn"
          disabled={currentIndex === 0}
          onClick={() => onSetIndex(currentIndex - 1)}
        >
          ← Previous
        </button>
        {currentIndex === consonants.length - 1 ? (
          <button className="at-nav-btn at-nav-primary" onClick={onStartQuiz}>
            Take Quiz →
          </button>
        ) : (
          <button
            className="at-nav-btn at-nav-primary"
            onClick={() => onSetIndex(currentIndex + 1)}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
}

// ==================== QUIZ VIEW ====================

function QuizView({ questions, currentIndex, selectedAnswer, answered, onSelectAnswer, onNext, onFinish, onBack }) {
  const question = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  return (
    <div className="at-quiz-view">
      <div className="at-quiz-header">
        <button className="at-back-btn" onClick={onBack}>← Exit Quiz</button>
        <span className="at-quiz-progress-label">Question {currentIndex + 1} of {questions.length}</span>
      </div>

      <div className="at-progress-bar at-quiz-progress-bar">
        <div
          className="at-progress-fill"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="at-quiz-card">
        <p className="at-quiz-prompt-label">{question.promptLabel}</p>
        <div className={`at-quiz-prompt ${question.type === 'char-to-translit' ? 'at-quiz-prompt-char' : 'at-quiz-prompt-translit'}`}>
          {question.prompt}
        </div>

        <div className="at-quiz-options">
          {question.options.map((opt, i) => {
            let optClass = 'at-quiz-option';
            if (answered) {
              if (opt.correct) optClass += ' at-option-correct';
              else if (i === selectedAnswer) optClass += ' at-option-incorrect';
            } else if (i === selectedAnswer) {
              optClass += ' at-option-selected';
            }
            return (
              <button
                key={i}
                className={optClass}
                onClick={() => onSelectAnswer(i)}
                disabled={answered}
              >
                <span className={question.type === 'translit-to-char' ? 'at-option-char' : ''}>
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>

        {answered && (
          <button className="at-quiz-next-btn" onClick={isLast ? onFinish : onNext}>
            {isLast ? 'See Results' : 'Next Question →'}
          </button>
        )}
      </div>
    </div>
  );
}

// ==================== QUIZ RESULTS ====================

function QuizResults({ score, total, lesson, onRetry, onBackToLessons }) {
  const percentage = Math.round((score / total) * 100);
  const passed = score >= 7;

  return (
    <div className="at-results-view">
      <div className="at-results-card">
        <div className="at-results-icon">{passed ? '🎉' : '📖'}</div>
        <h2 className="at-results-title">{passed ? 'Lesson Complete!' : 'Keep Practicing!'}</h2>

        <div className="at-results-score">
          <span className="at-score-number">{score}/{total}</span>
          <span className="at-score-percent">{percentage}%</span>
        </div>

        {passed ? (
          <p className="at-results-message">
            Great job! You earned <strong>{lesson?.points || 15} points</strong> for completing {lesson?.title}.
          </p>
        ) : (
          <p className="at-results-message">
            You need 70% to pass. Review the flashcards and try again — you've got this!
          </p>
        )}

        <div className="at-results-actions">
          <button className="at-results-btn at-results-btn-secondary" onClick={onRetry}>
            {passed ? 'Practice Again' : 'Try Again'}
          </button>
          <button className="at-results-btn at-results-btn-primary" onClick={onBackToLessons}>
            Back to Lessons
          </button>
        </div>
      </div>
    </div>
  );
}
