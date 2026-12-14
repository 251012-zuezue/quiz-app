import { NextResponse } from "next/server";

const questions = [
  {
    question: "日本の首都はどこ？",
    answers: ["大阪", "東京", "京都", "北海道"],
    correct: "東京",
  },
  {
    question: "1年は何か月？",
    answers: ["10か月", "11か月", "12か月", "13か月"],
    correct: "12か月",
  },
  {
    question: "太陽が昇る方角は？",
    answers: ["西", "東", "南", "北"],
    correct: "東",
  },
  {
    question: "パンダの色は？",
    answers: ["赤と白", "青と白", "黒と白", "黄色と黒"],
    correct: "黒と白",
  },
  {
    question: "1週間は何日？",
    answers: ["5日", "6日", "7日", "8日"],
    correct: "7日",
  },
];

export async function GET() {
  return NextResponse.json(questions);
}