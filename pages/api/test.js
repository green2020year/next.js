export default async function handler(req, res) {
  console.log(req.headers.referer)
  if (!req.headers.referer || !req.headers.referer.includes("/frontend/todo")) {
    res.status(403).json({ error: "不正なリクエストです" });
    return;
  }
  try {
    const response = await fetch("https://dummyjson.com/todos", {
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      res.status(response.status).json({ error: response.statusText });
      return;
    }

    const json = await response.json();
    res.status(200).json(json);
    return;
  } catch (error) {
    switch (error.name) {
      case "TimeoutError":
        res.status(500).json({ error: "リクエストがタイムアウトしました" });
        break;
      default:
        console.error("通信エラー:", error);
        res.status(500).json({ error: "データの取得に失敗しました|ネットワーク接続エラー" });
    }
  }
}