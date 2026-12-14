"use client";

import { useEffect, useState } from "react";

type Question = {
  id: number;
  question: string;
  answers: string[];
  correct: string;
};

export default function Home() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    fetch("/api/questions")
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  function answer(choice: string) {
    if (selected !== "") return;

    setSelected(choice);

    if (choice === questions[current].correct) {
      setScore(score + 1);
    }
  }

  function nextQuestion() {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected("");
    } else {
      setFinished(true);
    }
  }

  function restart() {
    setCurrent(0);
    setScore(0);
    setSelected("");
    setFinished(false);
    setStarted(false);
  }

  if (loading) return <p>問題を読み込み中...</p>;

  if (questions.length === 0) {
    return <p>問題を取得できませんでした。</p>;
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f0f4ff",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    }}>
      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "20px",
        width: "100%",
        maxWidth: "500px",
        textAlign: "center",
        boxShadow: "0 4px 20px #0001",
      }}>
        <h1>🎯 楽しいクイズチャレンジ</h1>

        {!started ? (
          <>
            <p>クイズに挑戦してみよう！</p>
            <button onClick={() => setStarted(true)}>
              クイズを始める
            </button>
          </>
        ) : finished ? (
          <>
            <h2>🎉 結果発表！</h2>
            <h1>{score} / {questions.length} 問正解！</h1>
            <p>
              正解率：
              {Math.round((score / questions.length) * 100)}%
            </p>
            <p>獲得ポイント：{score * 10} ⭐</p>
            <button onClick={restart}>
              もう一度遊ぶ
            </button>
          </>
        ) : (
          <>
            <p>問題 {current + 1} / {questions.length}</p>
            <p>⭐ 現在のポイント：{score * 10} 点</p>

            <h2>{questions[current].question}</h2>

            {questions[current].answers.map((choice) => (
              <button
                key={choice}
                onClick={() => answer(choice)}
                disabled={selected !== ""}
                style={{
                  display: "block",
                  width: "100%",
                  padding: "15px",
                  margin: "10px 0",
                  borderRadius: "10px",
                  border: "1px solid #ccc",
                  color: "#444",
                  background:
                    selected === choice
                      ? choice === questions[current].correct
                        ? "#a8e6cf"
                        : "#ffb3b3"
                      : "white",
                  fontSize: "16px",
                }}
              >
                {choice}
              </button>
            ))}

            {selected !== "" && (
              <>
                <h3>
                  {selected === questions[current].correct
                    ? "⭕ 正解！"
                    : "❌ 不正解！"}
                </h3>

                <button onClick={nextQuestion}>
                  {current + 1 === questions.length
                    ? "結果を見る"
                    : "次の問題へ"}
                </button>
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
}