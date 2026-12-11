document.getElementById("updated").innerText =
  "Viimane uuendus: " +
  new Date().toLocaleDateString("et-EE");

/* -----------------------------
   ABI
--------------------------------*/

function latestNonNull(values) {
  return values.filter(v => v !== null).slice(-1)[0];
}

/* -----------------------------
   TÖÖJÕUTOOTLIKKUS
--------------------------------*/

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

    const years =
      Object.keys(
        data.dimension.Vaatlusperiood.category.index
      );

    const values = data.value;

    let latestYear = "";
    let latestValue = null;

    for (let i = values.length - 1; i >= 0; i--) {

      if (values[i] !== null) {

        latestValue = values[i];
        latestYear = years[i];
        break;

      }

    }

    document.getElementById("productivity").innerText =
      latestValue.toFixed(1) + "%";

    document.getElementById("productivity-period").innerText =
      "Seisuga: " + latestYear;

  } catch (err) {

    document.getElementById("productivity").innerText =
      "Viga";

  }

}

/* -----------------------------
   MAJANDUSKASV
--------------------------------*/

async function loadGDP() {

  try {

    const response = await fetch(
      "https://andmed.stat.ee/api/v1/et/stat/RAA0012",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          query: [
            {
              code: "Kvartal",
              selection: {
                filter: "item",
                values: [
                  "I",
                  "II",
                  "III",
                  "IV"
                ]
              }
            },
            {
              code: "Sesoonne korrigeerimine",
              selection: {
                filter: "item",
                values: ["2"]
              }
            },
            {
              code: "Näitaja",
              selection: {
                filter: "item",
                values: ["5"]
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

    const latest =
      latestNonNull(data.value);

    document.getElementById("gdp").innerText =
      latest.toFixed(1) + "%";

    document.getElementById("gdp-period").innerText =
      "Viimane avaldatud kvartal";

  } catch (err) {

    document.getElementById("gdp").innerText =
      "Viga";

  }

}

/* -----------------------------
   EKSPORT / SKP
--------------------------------*/

async function loadExports() {

  try {

    const response = await fetch(
      "https
