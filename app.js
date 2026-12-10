async function testExports() {

  const response = await fetch(
    "https://andmed.stat.ee/api/v1/et/stat/RAA0061",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query: [
          {
            code: "Komponent",
            selection: {
              filter: "item",
              values: ["7"]
            }
          },
          {
            code: "Kvartal",
            selection: {
              filter: "item",
              values: ["I","II","III","IV"]
            }
          },
          {
            code: "Näitaja",
            selection: {
              filter: "item",
              values: ["7"]
            }
          }
        ],
        response: {
          format: "json-stat2"
        }
      })
    }
  );

  const data = await response.json();

  document.getElementById("exports").innerText =
    JSON.stringify(data.value);
}

testExports();
