async function testStatApi() {

  const response = await fetch(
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

  const data = await response.json();

  console.log(data);

  document.getElementById("api-status").innerHTML =
    "<pre>" +
    JSON.stringify(Object.keys(data), null, 2) +
    "</pre>";

}

testStatApi();
