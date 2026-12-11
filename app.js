async function testPA105() {

  const response = await fetch(
    "https://andmed.stat.ee/api/v1/et/stat/PA105",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query: [
          {
            code: "Näitaja",
            selection: {
              filter: "item",
              values: ["NR_EMPL"]
            }
          },
          {
            code: "Omaniku liik",
            selection: {
              filter: "item",
              values: [
                "TOTAL",
                "PUB_STA",
                "PUB_LOC"
              ]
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

  document.body.innerHTML =
    "<pre>" +
    JSON.stringify(data.value, null, 2) +
    "</pre>";
}

testPA105();

