document.getElementById("updated").innerText =
  "Viimane uuendus: " +
  new Date().toLocaleDateString("et-EE");

async function loadProductivity() {

  try {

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

    document.getElementById("api-status").innerHTML =
      "<pre>" +
      JSON.stringify(data, null, 2).substring(0, 500) +
      "</pre>";

    if (data.value) {

      document.getElementById("productivity").innerText =
        JSON.stringify(data.value);

    }

  } catch (err) {

    document.getElementById("api-status").innerText =
      "Viga: " + err.message;

  }

}

loadProductivity();
