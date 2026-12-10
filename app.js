document.getElementById("updated").innerText =
  "Viimane uuendus: " +
  new Date().toLocaleDateString("et-EE");

async function loadProductivity() {

  const status = document.getElementById("api-status");

  try {

    status.innerText = "Laen Statistikaameti andmeid...";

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
                filter: "all",
                values: ["*"]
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

    status.innerHTML =
      "<pre>" +
      JSON.stringify(data.value, null, 2) +
      "</pre>";

    if (data.value && data.value.length > 0) {

      const latest = data.value[data.value.length - 1];

      document.getElementById("productivity").innerText =
        latest + "%";

    }

  } catch (err) {

    status.innerText =
      "VIGA: " + err.message;

  }

}

loadProductivity();
