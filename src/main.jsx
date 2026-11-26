
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

// КАРТА МИРОВ

const worlds = [
  {
    id: "math",
    title: "Математика",
    subtitle: "Долина чисел",
    emoji: "＋",
    color: "mint",
    dragon: "/dragon-math.png",
    tasks: [
      { name: "Полёт дракончиков", icon: "🐉", screen: "flight" },
      { name: "Яблочный улов", icon: "🍎", screen: "apples" },
      { name: "Гнездо с яйцами", icon: "🥚", screen: "eggs" }
    ]
  },
  {
    id: "russian",
    title: "Русский язык",
    subtitle: "Лес букв",
    emoji: "А",
    color: "lilac",
    dragon: "/dragon-russian.png",
    tasks: [
      { name: "Первый звук", icon: "🔤", screen: "firstSound" },
      { name: "Собери слово", icon: "💎", screen: "word" },
      { name: "Хлопни по слогам", icon: "👏", screen: "syllables" }
    ]
  },
  {
    id: "feelings",
    title: "Эмоциональный интеллект",
    subtitle: "Бухта чувств",
    emoji: "♥",
    color: "peach",
    dragon: "/dragon-feelings.png",
    tasks: [
      { name: "Угадай эмоцию", icon: "😊", screen: "emotion" },
      { name: "Поддержи друга", icon: "💛", screen: "support" },
      { name: "Эмоции в ситуациях", icon: "🎭", screen: "emotionSituations" }
    ]
  }
];

// ИГРА 1. ПОЛЁТ ДРАКОНЧИКОВ

function FlightGame({ onBack, onNext, onComplete }) {
  const [stage, setStage] = useState("ready");
  const [answer, setAnswer] = useState(null);

  const dragons = [
    { id: 1, color: "red", lane: "lane-one" },
    { id: 2, color: "green", lane: "lane-two" },
    { id: 3, color: "red", lane: "lane-three" },
    { id: 4, color: "purple", lane: "lane-four" },
    { id: 5, color: "orange", lane: "lane-five" },
    { id: 6, color: "red", lane: "lane-six" },
    { id: 7, color: "green", lane: "lane-seven" }
  ];

  useEffect(() => {
    if (stage !== "flying") return;

    const timer = setTimeout(() => {
      setStage("question");
    }, 8000);

    return () => clearTimeout(timer);
  }, [stage]);

  function startGame() {
    setAnswer(null);
    setStage("flying");
  }

  function checkAnswer(value) {
    setAnswer(value);
    setStage("result");

    if (value === 3) {
      onComplete();
    }
  }

  return (
    <section className="flight-page">
      <button className="back-btn" onClick={onBack}>
        ← Назад к карте
      </button>

      {answer === 3 && (
        <button className="primary-btn next-task-btn" onClick={onNext}>
          Следующее задание →
        </button>
      )}

      <div className="flight-heading">
        <span className="eyebrow">
          МАТЕМАТИЧЕСКАЯ ДОЛИНА · ЗАДАНИЕ 1
        </span>
        <h1>Полёт дракончиков</h1>
        <p>
          Смотри внимательно и сосчитай всех фиолетовых дракончиков!
        </p>
      </div>

      <div className="flight-sky">
        <div className="flight-cloud cloud-a">☁️</div>
        <div className="flight-cloud cloud-b">☁️</div>
        <div className="flight-cloud cloud-c">☁️</div>

        {stage === "flying" && dragons.map(dragon => (
          <div
            key={dragon.id}
            className={`flying-dragon ${dragon.color} ${dragon.lane}`}
          >
            🐉
          </div>
        ))}

        {stage === "ready" && (
          <div className="flight-message">
            <div className="flight-big-dragon">🐲</div>
            <h2>Готов к полёту?</h2>
            <p>Сейчас в небе появятся дракончики!</p>
            <button className="primary-btn" onClick={startGame}>
              Начать полёт ▶
            </button>
          </div>
        )}

        {stage === "flying" && (
          <div className="watch-message">
            👀 Смотри внимательно!
          </div>
        )}

        {stage === "question" && (
          <div className="flight-message">
            <div className="flight-big-dragon">🐲</div>
            <h2>Сколько было фиолетовых дракончиков?</h2>
            <p>Выбери правильный ответ:</p>

            <div className="answer-options">
              {[2, 3, 4].map(number => (
                <button
                  key={number}
                  className="answer-btn"
                  onClick={() => checkAnswer(number)}
                >
                  {number}
                </button>
              ))}
            </div>
          </div>
        )}

        {stage === "result" && (
          <div className="flight-message">
            {answer === 3 ? (
              <>
                <div className="flight-big-dragon">🎉</div>
                <h2>Ура! Ты всё правильно посчитал!</h2>
                <p>В небе было 3 фиолетовых дракончика!</p>
                <button className="primary-btn" onClick={onNext}>
                  Следующее задание →
                </button>
              </>
            ) : (
              <>
                <div className="flight-big-dragon">🐲</div>
                <h2>Попробуем ещё раз?</h2>
                <p>
                  Фиолетовых дракончиков было 3. В следующий раз получится!
                </p>
                <button className="primary-btn" onClick={startGame}>
                  Играть ещё раз ↻
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// ИГРА 2. ЯБЛОЧНЫЙ УЛОВ

function AppleGame({ onBack, onNext, onComplete }) {
  const apples = [
    { id: 1, expression: "2 + 2", answer: 4, left: "10%", delay: "0s" },
    { id: 2, expression: "3 + 1", answer: 4, left: "27%", delay: "1.5s" },
    { id: 3, expression: "2 + 3", answer: 5, left: "45%", delay: "3s" },
    { id: 4, expression: "5 − 1", answer: 4, left: "63%", delay: "4.5s" },
    { id: 5, expression: "6 − 2", answer: 4, left: "81%", delay: "6s" }
  ];

  const [stage, setStage] = useState("ready");
  const [caught, setCaught] = useState([]);
  const [mistakes, setMistakes] = useState(0);

  const correctCount = caught.filter(
    id => apples.find(a => a.id === id)?.answer === 4
  ).length;

  useEffect(() => {
    if (stage !== "playing") return;

    const timer = setTimeout(() => {
      setStage("result");
    }, 16500);

    return () => clearTimeout(timer);
  }, [stage]);

  useEffect(() => {
    if (stage === "playing" && caught.length === apples.length) {
      setStage("result");
    }
  }, [caught, stage]);

  useEffect(() => {
    if (stage === "result") {
      onComplete();
    }
  }, [stage]);

  function startGame() {
    setCaught([]);
    setMistakes(0);
    setStage("playing");
  }

  function catchApple(apple) {
    if (caught.includes(apple.id) || stage !== "playing") return;

    setCaught(prev => [...prev, apple.id]);

    if (apple.answer !== 4) {
      setMistakes(prev => prev + 1);
    }
  }

  return (
    <section className="apple-game">
      <button className="back-btn" onClick={onBack}>
        ← Назад к карте
      </button>

      <div className="apple-heading">
        <span className="eyebrow">
          МАТЕМАТИЧЕСКАЯ ДОЛИНА · ЗАДАНИЕ 2
        </span>
        <h1>Яблочный улов</h1>
        <p>Лови яблоки с примерами, ответ которых равен 4!</p>
      </div>

      <div className="apple-stats">
        <div>🍎 Поймано: <b>{correctCount}</b></div>
        <div>⭐ Правильных: <b>{correctCount}</b></div>
      </div>

      <div className="apple-orchard">
        <div className="orchard-sun">☀️</div>
        <div className="orchard-cloud cloud-one">☁️</div>
        <div className="orchard-cloud cloud-two">☁️</div>

        <div className="orchard-tree">
          <div className="tree-leaves">🌳</div>
          <div className="tree-fruits">🍃 🍎 🍃</div>
        </div>

        {stage === "ready" && (
          <div className="apple-overlay">
            <div className="apple-mascot">🐲</div>
            <h2>Поможешь собрать яблоки?</h2>
            <p>Лови только те, где ответ равен 4!</p>
            <button className="primary-btn" onClick={startGame}>
              Начать игру ▶
            </button>
          </div>
        )}

        {stage === "playing" && apples.map(apple => (
          <button
            key={apple.id}
            className={`falling-apple ${
              caught.includes(apple.id) ? "apple-caught" : ""
            }`}
            style={{
              left: apple.left,
              animationDelay: apple.delay
            }}
            onClick={() => catchApple(apple)}
            disabled={caught.includes(apple.id)}
          >
            <span className="apple-emoji">🍎</span>
            <span className="apple-number">{apple.expression}</span>
          </button>
        ))}

        {stage === "playing" && (
          <div className="apple-hint">
            👆 Нажимай на правильные яблоки!
          </div>
        )}

        {stage === "result" && (
          <div className="apple-overlay">
            <div className="apple-mascot">
              {correctCount === 4 ? "🏆" : "🐲"}
            </div>

            <h2>
              {correctCount === 4 ? "Великолепно!" : "Отличная попытка!"}
            </h2>

            <p>
              Ты поймал(а) {correctCount} правильных яблок из 4!
            </p>

            {mistakes > 0 && (
              <p>Давай ещё раз потренируемся находить ответ 4!</p>
            )}

            <div className="apple-result-stars">
              {"⭐".repeat(correctCount)}
            </div>

            <button className="primary-btn" onClick={startGame}>
              Играть ещё раз ↻
            </button>

            <button className="primary-btn next-task-btn" onClick={onNext}>
              Следующее задание →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// ВОПРОСЫ ДЛЯ МИНИ-ИГР

const miniGames = {
  eggs: {
    title: "Гнездо с яйцами",
    subtitle: "Помоги дракончику сосчитать яйца!",
    questions: [
      {
        question: "Сколько яиц в гнезде?",
        picture: "🥚 🥚 🥚",
        options: ["2", "3", "4"],
        correct: 1
      },
      {
        question: "Сколько яиц осталось?",
        picture: "🥚 🥚 🥚 🥚",
        options: ["3", "4", "5"],
        correct: 1
      },
      {
        question: "Сколько яиц у дракончика?",
        picture: "🥚 🥚 🥚 🥚 🥚",
        options: ["4", "5", "6"],
        correct: 1
      }
    ]
  },

  firstSound: {
    title: "Первый звук",
    subtitle: "Какой звук слышится первым?",
    questions: [
      {
        question: "Какой первый звук в слове МАК?",
        picture: "🌺 МАК",
        options: ["М", "А", "К"],
        correct: 0
      },
      {
        question: "Какой первый звук в слове СОМ?",
        picture: "🐟 СОМ",
        options: ["О", "С", "М"],
        correct: 1
      },
      {
        question: "Какой первый звук в слове ДОМ?",
        picture: "🏠 ДОМ",
        options: ["М", "Д", "О"],
        correct: 1
      }
    ]
  },

  word: {
    title: "Собери слово",
    subtitle: "Найди правильный порядок букв!",
    questions: [
      {
        question: "Собери слово из букв О – Т – К",
        picture: "🐱",
        options: ["КОТ", "ТОК", "ОКТ"],
        correct: 0
      },
      {
        question: "Собери слово из букв А – М – К",
        picture: "🌺",
        options: ["АКМ", "МАК", "КАМ"],
        correct: 1
      },
      {
        question: "Собери слово из букв О – М – Д",
        picture: "🏠",
        options: ["ДОМ", "МОД", "ОДМ"],
        correct: 0
      }
    ]
  },

  syllables: {
    title: "Хлопни по слогам",
    subtitle: "Послушай слово и посчитай слоги!",
    questions: [
      {
        question: "Сколько слогов в слове МА-МА?",
        picture: "👩 МА-МА",
        options: ["1", "2", "3"],
        correct: 1
      },
      {
        question: "Сколько слогов в слове СО-БА-КА?",
        picture: "🐶 СО-БА-КА",
        options: ["2", "3", "4"],
        correct: 1
      },
      {
        question: "Сколько слогов в слове КОТ?",
        picture: "🐱 КОТ",
        options: ["1", "2", "3"],
        correct: 0
      }
    ]
  },

  emotion: {
    title: "Эмоции в ситуациях",
    subtitle: "Посмотри на ситуацию и угадай чувство!",
    questions: [
      {
        question: "Дракончик получил подарок. Что он чувствует?",
        picture: "🐲🎁",
        options: ["😢 Грусть", "😊 Радость", "😠 Злость"],
        correct: 1
      },
      {
        question: "Дракончик потерял любимую игрушку. Что он чувствует?",
        picture: "🐉🧸",
        options: ["😢 Грусть", "😴 Усталость", "😊 Радость"],
        correct: 0
      },
      {
        question: "Вдруг раздался очень громкий звук. Что может почувствовать дракончик?",
        picture: "🐲⚡",
        options: ["😊 Радость", "😨 Испуг", "😴 Сонливость"],
        correct: 1
      }
    ]
  },

  support: {
    title: "Поддержи друга",
    subtitle: "Помоги дракончикам добрыми словами!",
    questions: [
      {
        question: "Друг расстроился, потому что не получилось нарисовать картинку. Что скажешь?",
        picture: "🐲🎨",
        options: [
          "У тебя никогда не получится!",
          "Давай попробуем вместе!",
          "Я не хочу помогать."
        ],
        correct: 1
      },
      {
        question: "Дракончик боится выступать перед друзьями. Как его поддержать?",
        picture: "🐉🎤",
        options: [
          "Не бойся, я буду рядом!",
          "Это совсем неинтересно!",
          "Не выступай никогда!"
        ],
        correct: 0
      },
      {
        question: "Друг упал во время игры и расстроился. Что можно сделать?",
        picture: "🐲💛",
        options: [
          "Посмеяться",
          "Оставить одного",
          "Спросить, нужна ли помощь"
        ],
        correct: 2
      }
    ]
  }
};

// ОСТАЛЬНЫЕ МИНИ-ИГРЫ

function OtherGames({ game, onBack, onNext, onComplete }) {
  const data = miniGames[game];

  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!data) return null;

  const question = data.questions[questionIndex];

  function chooseAnswer(index) {
    if (selected !== null) return;

    setSelected(index);

    if (index === question.correct) {
      setScore(prev => prev + 1);
    }
  }

  function nextQuestion() {
    if (questionIndex < data.questions.length - 1) {
      setQuestionIndex(prev => prev + 1);
      setSelected(null);
    } else {
      setFinished(true);
      onComplete();
    }
  }

  function restartGame() {
    setQuestionIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <section className="mini-game-page">
      <button className="back-btn" onClick={onBack}>
        ← Назад к карте
      </button>

      <div className="mini-game-heading">
        <span className="eyebrow">НОВОЕ ПРИКЛЮЧЕНИЕ</span>
        <h1>{data.title}</h1>
        <p>{data.subtitle}</p>
      </div>

      <div className="mini-game-card">
        {!finished ? (
          <>
            <div className="mini-progress">
              Задание {questionIndex + 1} из {data.questions.length}
            </div>

            <div className="mini-picture">
              {question.picture}
            </div>

            <h2>{question.question}</h2>

            <div className="mini-options">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  className={`mini-option ${
                    selected === index
                      ? index === question.correct
                        ? "correct"
                        : "wrong"
                      : ""
                  }`}
                  onClick={() => chooseAnswer(index)}
                  disabled={selected !== null}
                >
                  {option}
                </button>
              ))}
            </div>

            {selected !== null && (
              <div className="mini-feedback">
                <h3>
                  {selected === question.correct
                    ? "🎉 Молодец! Правильно!"
                    : "🐲 Ничего страшного! Попробуем дальше!"}
                </h3>

                <button className="primary-btn" onClick={nextQuestion}>
                  {questionIndex === data.questions.length - 1
                    ? "Завершить игру →"
                    : "Следующий вопрос →"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mini-finished">
            <div className="mini-finished-dragon">🏆</div>
            <h2>Приключение завершено!</h2>
            <p>
              Правильных ответов: {score} из {data.questions.length}.
              Ты большой молодец!
            </p>

            <button className="primary-btn" onClick={restartGame}>
              Играть ещё раз ↻
            </button>

            <button className="primary-btn" onClick={onNext}>
              Следующее задание →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// ИГРА. УГАДАЙ ЭМОЦИЮ

function EmotionGame({ onBack, onNext, onComplete }) {
  const questions = [
    {
      emotion: "joy",
      name: "Радость",
      correct: 0,
      explanation: "Дракончик улыбается, его глаза широко открыты. Похоже, он очень рад!"
    },
    {
      emotion: "sadness",
      name: "Грусть",
      correct: 1,
      explanation: "У дракончика опущены брови и уголки рта. Возможно, он чем-то расстроен."
    },
    {
      emotion: "anger",
      name: "Злость",
      correct: 2,
      explanation: "Брови дракончика нахмурены, а рот сердито сжат. Похоже, он злится."
    }
  ];

  const options = [
    "😊 Радость",
    "😢 Грусть",
    "😠 Злость",
    "😮 Удивление"
  ];

  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[questionIndex];

  function chooseAnswer(index) {
    if (selected !== null) return;

    setSelected(index);

    if (index === question.correct) {
      setScore(prev => prev + 1);
    }
  }

  function nextQuestion() {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex(prev => prev + 1);
      setSelected(null);
    } else {
      setFinished(true);
      onComplete();
    }
  }

  function restartGame() {
    setQuestionIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <section className="mini-game-page emotion-game">
      <button className="back-btn" onClick={onBack}>
        ← Назад к карте
      </button>

      <div className="mini-game-heading">
        <span className="eyebrow">
          БУХТА ЧУВСТВ · ЗАДАНИЕ 1
        </span>
        <h1>Угадай эмоцию</h1>
        <p>
          Посмотри на дракончика и угадай, что он чувствует!
        </p>
      </div>

      <div className="mini-game-card emotion-card">
        {!finished ? (
          <>
            <div className="mini-progress">
              Вопрос {questionIndex + 1} из {questions.length}
            </div>

            <div className={`emotion-dragon ${question.emotion}`}>
              <img
                src="/dragons-emotions.png"
                alt={`Дракончик: ${question.name.toLowerCase()}`}
              />
            </div>

            <h2>Как ты думаешь, что чувствует дракончик?</h2>

            <div className="mini-options emotion-options">
              {options.map((option, index) => (
                <button
                  key={option}
                  className={`mini-option ${
                    selected === index
                      ? index === question.correct
                        ? "correct"
                        : "wrong"
                      : ""
                  }`}
                  onClick={() => chooseAnswer(index)}
                  disabled={selected !== null}
                >
                  {option}
                </button>
              ))}
            </div>

            {selected !== null && (
              <div className="mini-feedback">
                <h3>
                  {selected === question.correct
                    ? "🎉 Правильно! Молодец!"
                    : "🐲 Хорошая попытка!"}
                </h3>

                <p>{question.explanation}</p>

                <button className="primary-btn" onClick={nextQuestion}>
                  {questionIndex === questions.length - 1
                    ? "Завершить игру →"
                    : "Следующий дракончик →"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mini-finished">
            <div className="mini-finished-dragon">🏆</div>
            <h2>Приключение завершено!</h2>
            <p>
              Ты правильно определил(а) {score} эмоции из 3!
            </p>

            <button className="primary-btn" onClick={restartGame}>
              Играть ещё раз ↻
            </button>

            <button className="primary-btn" onClick={onNext}>
              Следующее задание →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// ГЛАВНОЕ ПРИЛОЖЕНИЕ

function App() {
  function resetProgress() {
  const confirmed = window.confirm(
    "Начать новое прохождение? Все собранные звёзды будут сброшены."
  );

  if (!confirmed) return;

  setCompletedTasks([]);
  localStorage.removeItem("completedTasks");
  setScreen("home");
} 
  const [completedTasks, setCompletedTasks] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("completedTasks") || "[]"
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [screen, setScreen] = useState("home");

  const stars = completedTasks.length;

  useEffect(() => {
    localStorage.setItem(
      "completedTasks",
      JSON.stringify(completedTasks)
    );
  }, [completedTasks]);

  function completeTask(taskId) {
    setCompletedTasks(prev => {
      if (prev.includes(taskId)) return prev;
      return [...prev, taskId];
    });
  }

  return (
    <main className={`app-shell ${screen !== "home" ? "game-mode" : ""}`}>

      {/* ВЕРХНЯЯ ПАНЕЛЬ */}

      <header className="topbar">
        <button
          className="brand"
          onClick={() => setScreen("home")}
          aria-label="На главную"
        >
          <span className="brand-mark">🐾</span>
          <span>
            дино<span className="brand-green">Ум</span>
          </span>
        </button>

        <div className="top-progress">
          <span className="sound-icon">🔇</span>
          <b>⭐ {stars} / 9</b>
        </div>
      </header>

      {/* ГЛАВНАЯ СТРАНИЦА */}

      {screen === "home" && (
        <>
          <section className="welcome-banner">
            <div className="welcome-content">
              <h1>
                Привет,
                <br />
                исследователь!
              </h1>

              <p>Добро пожаловать в диноУм!</p>

              <button
                className="primary-btn"
                onClick={() =>
                  document
                    .getElementById("adventures")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Начать игру <span>▶</span>
              </button>
            </div>

            <div className="welcome-decoration">
              <div className="banner-dragon green-dragon">🐲</div>
              <div className="banner-dragon purple-dragon">🐉</div>
              <div className="banner-dragon orange-dragon">🐲</div>

              <span className="banner-star star-one">✦</span>
              <span className="banner-star star-two">✧</span>
            </div>
          </section>

          {/* КАРТА ПРИКЛЮЧЕНИЙ */}

          <section className="adventures" id="adventures">
            <h2 className="adventures-title">
              🗺️ Карта приключений
            </h2>

            <div className="world-grid">
              {worlds.map(world => (
                <article
                  className={`world-card ${world.color}`}
                  key={world.id}
                >
                  <div className="world-header">
                    <div className="world-icon">
                      {world.emoji}
                    </div>

                    <div className="world-info">
                      <h2>
                        {world.id === "feelings" ? (
                          <>Эмоциональный<br />интеллект</>
                        ) : world.title}
                      </h2>
                      <p>{world.subtitle}</p>
                    </div>

                    <div className="world-dragon">
                      <img src={world.dragon} alt="" />
                    </div>
                  </div>

                  <div className="task-list">
                    {world.tasks.map(task => (
                      <button
                        className="task-button"
                        key={task.name}
                        onClick={() => setScreen(task.screen)}
                      >
                        <span className="task-icon">
                          {task.icon}
                        </span>

                        <span className="task-name">
                          {task.name}
                        </span>

                        <span className="task-arrow">›</span>
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {/* ЗАДАНИЕ 1 */}

      {screen === "flight" && (
        <FlightGame
          onBack={() => setScreen("home")}
          onNext={() => setScreen("apples")}
          onComplete={() => completeTask("flight")}
        />
      )}

      {/* ЗАДАНИЕ 2 */}

      {screen === "apples" && (
        <AppleGame
          onBack={() => setScreen("home")}
          onNext={() => setScreen("eggs")}
          onComplete={() => completeTask("apples")}
        />
      )}

      {/* ЗАДАНИЕ 3 */}

      {screen === "eggs" && (
        <OtherGames
          game="eggs"
          onBack={() => setScreen("home")}
          onNext={() => setScreen("firstSound")}
          onComplete={() => completeTask("eggs")}
        />
      )}

      {/* ЗАДАНИЕ 4 */}

      {screen === "firstSound" && (
        <OtherGames
          game="firstSound"
          onBack={() => setScreen("home")}
          onNext={() => setScreen("word")}
          onComplete={() => completeTask("firstSound")}
        />
      )}

      {/* ЗАДАНИЕ 5 */}

      {screen === "word" && (
        <OtherGames
          game="word"
          onBack={() => setScreen("home")}
          onNext={() => setScreen("syllables")}
          onComplete={() => completeTask("word")}
        />
      )}

      {/* ЗАДАНИЕ 6 */}

      {screen === "syllables" && (
        <OtherGames
          game="syllables"
          onBack={() => setScreen("home")}
          onNext={() => setScreen("emotion")}
          onComplete={() => completeTask("syllables")}
        />
      )}

      {/* ЗАДАНИЕ 7 */}

      {screen === "emotion" && (
        <EmotionGame
          onBack={() => setScreen("home")}
          onNext={() => setScreen("support")}
          onComplete={() => completeTask("emotion")}
        />
      )}

      {/* ЗАДАНИЕ 8 */}

      {screen === "support" && (
        <OtherGames
          game="support"
          onBack={() => setScreen("home")}
          onNext={() => setScreen("emotionSituations")}
          onComplete={() => completeTask("support")}
        />
      )}

      {/* ЗАДАНИЕ 9 */}

      {screen === "emotionSituations" && (
        <OtherGames
          game="emotion"
          onBack={() => setScreen("home")}
          onNext={() => setScreen("complete")}
          onComplete={() => completeTask("emotionSituations")}
        />
      )}

      {/* ФИНАЛЬНАЯ СТРАНИЦА */}

      {screen === "complete" && (
        <section className="completion-page">
          <div className="completion-card">
            <div className="completion-dragon">🏆</div>

            <span className="eyebrow">
              ПРИКЛЮЧЕНИЕ ЗАВЕРШЕНО
            </span>

            <h1>Ты большой молодец!</h1>

            
            <p>
              Ты прошёл(ла) все приключения диноУма!
              Дракончики тобой гордятся!
            </p>

            <div className="completion-stars">
              ⭐ {stars} / 9
            </div>

            <div className="completion-message">
              {stars === 9
                ? "Все девять звёзд собраны! Великолепно!"
                : `Ты собрал(а) ${stars} из 9 звёзд!`}
            </div>

            <button
              className="primary-btn"
              onClick={() => setScreen("home")}
            >
              Вернуться на карту 🗺️
            </button>

            
            <button className="primary-btn" onClick={resetProgress}>
  🔄 Начать заново
</button> 
          </div>
        </section>
      )}

      {/* ПОДВАЛ */}

      <footer className="footer">
        🐾 диноУм
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
