import { render, screen, fireEvent } from "@testing-library/react";
import Home from "./app/page";

const questions = [
  {
    id: 1,
    question: "日本の首都はどこ？",
    answers: ["大阪", "東京", "京都", "北海道"],
    correct: "東京",
  },
  {
    id: 2,
    question: "1年は何か月？",
    answers: ["10か月", "11か月", "12か月", "13か月"],
    correct: "12か月",
  },
];

beforeEach(() => {
  global.fetch = jest.fn().mockResolvedValue({
    json: async () => questions,
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("クイズアプリの画面テスト", () => {
  test("クイズ開始ボタンが表示される", async () => {
    render(<Home />);

    expect(
      await screen.findByRole("button", { name: "クイズを始める" })
    ).toBeTruthy();
  });

  test("スタートすると1問目が表示される", async () => {
    render(<Home />);

    fireEvent.click(
      await screen.findByRole("button", { name: "クイズを始める" })
    );

    expect(screen.getByText("日本の首都はどこ？")).toBeTruthy();
  });

  test("正解すると正解と表示される", async () => {
    render(<Home />);

    fireEvent.click(
      await screen.findByRole("button", { name: "クイズを始める" })
    );

    fireEvent.click(screen.getByRole("button", { name: "東京" }));

    expect(screen.getByText("⭕ 正解！")).toBeTruthy();
  });

  test("不正解だと不正解と表示される", async () => {
    render(<Home />);

    fireEvent.click(
      await screen.findByRole("button", { name: "クイズを始める" })
    );

    fireEvent.click(screen.getByRole("button", { name: "大阪" }));

    expect(screen.getByText("❌ 不正解！")).toBeTruthy();
  });

  test("次の問題に進める", async () => {
    render(<Home />);

    fireEvent.click(
      await screen.findByRole("button", { name: "クイズを始める" })
    );

    fireEvent.click(screen.getByRole("button", { name: "東京" }));

    fireEvent.click(
      screen.getByRole("button", { name: "次の問題へ" })
    );

    expect(screen.getByText("1年は何か月？")).toBeTruthy();
  });

  test("最後に結果とポイントが表示される", async () => {
    render(<Home />);

    fireEvent.click(
      await screen.findByRole("button", { name: "クイズを始める" })
    );

    fireEvent.click(screen.getByRole("button", { name: "東京" }));
    fireEvent.click(screen.getByRole("button", { name: "次の問題へ" }));

    fireEvent.click(screen.getByRole("button", { name: "12か月" }));
    fireEvent.click(screen.getByRole("button", { name: "結果を見る" }));

    expect(screen.getByText("🎉 結果発表！")).toBeTruthy();
    expect(screen.getByText("2 / 2 問正解！")).toBeTruthy();
    expect(screen.getByText("獲得ポイント：20 ⭐")).toBeTruthy();
  });
});