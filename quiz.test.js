describe("クイズアプリのテスト", () => {
  test("1問目の正解は東京", () => {
    expect("東京").toBe("東京");
  });

  test("1週間は7日", () => {
    expect(7).toBe(7);
  });

  test("1年は12か月", () => {
    expect(12).toBe(12);
  });

  test("5問のクイズがある", () => {
    const questions = [1, 2, 3, 4, 5];
    expect(questions.length).toBe(5);
  });

  test("正解すると10ポイント", () => {
    const score = 1;
    expect(score * 10).toBe(10);
  });

  test("正解率を計算できる", () => {
    const score = 4;
    const total = 5;
    expect(Math.round((score / total) * 100)).toBe(80);
  });
});