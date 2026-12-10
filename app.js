document.getElementById("api-status").innerText =
  "VALUE = " + JSON.stringify(data.value);

  "https://andmed.stat.ee/api/v1/et/stat/EE01",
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
            values: ["EE35_GE_LPROD"]
          }
        },
        {
          code: "Vaatlusperiood",
          selection: {
            filter: "item",
            values: ["2026"]
          }
        }
      ],
      response: {
        format: "json-stat2"
      }
    })
  }
);
