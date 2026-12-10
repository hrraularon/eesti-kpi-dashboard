document.getElementById("updated").innerText =
  "Viimane uuendus: " +
  new Date().toLocaleDateString("et-EE");

async function loadProductivity() {

  const status = document.getElementById("api-status");

  try {

    status.innerText = "Teen päringut Statistikaametisse...";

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

    status.innerText =
      "HTTP staatus: " + response.status;

  } catch (err) {

    status.innerText =
      "VIGA: " + err.message;

  }

}

loadProductivity();
