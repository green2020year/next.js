export default async function handler(req, res) {
  let fetchArray = []
  fetchArray.push(fetch("http://localhost:3000/api/users"));
  fetchArray.push(fetch("http://localhost:3000/api/employees"));

  const information = []
  const results = await Promise.allSettled(fetchArray);
  for (const result of results) {
    if (result.status === "rejected") {
      console.log("NETWORK ERROR:", result.reason);
      continue;
    }

    const response = result.value;

    //HTTP/1.1 404 Not Found
    if (!response.ok) {
      console.log("HTTP ERROR:", response.status);
      continue;
    }

    console.log("SUCCESS:", response.status);

    //const text = await response.text();
    //console.log(text);    
    const json = await response.json();
    if (response.url.includes("/api/users")) {
      console.log("users:", json);
      information.push({ users: json });
    }
    if (response.url.includes("/api/employees")) {
      console.log("employees:", json);
      information.push({ employees: json });
    }

  }
  res.status(200).json(information);
}