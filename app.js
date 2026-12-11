document.getElementById("updated").innerText =
  "Viimane uuendus: " +
  new Date().toLocaleDateString("et-EE");

function latestValue(values) {
  const filtered = values.filter(v => v !== null);
  return filtered[filtered.length - 1];
}

/* ----------------------------
   TÖÖJÕUTOOTLIKKUS
-----------------------------*/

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
document.getElementById("api-status").innerHTML =
  "<pre>" +
  JSON.stringify(data.dimension, null, 2) +
  "</pre>";

return;

    const latest = latestValue(data.value);

    document.getElementById("productivity").innerText =
      latest.toFixed(1) + "%";

  } catch (err) {

    document.getElementById("productivity").innerText =
      "Viga";

  }

}

/* ----------------------------
   SKP KASV
-----------------------------*/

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

    const latest = latestValue(data.value);

    document.getElementById("gdp").innerText =
      latest.toFixed(1) + "%";

  } catch (err) {

    document.getElementById("gdp").innerText =
      "Viga";

  }

}

/* ----------------------------
   EKSPORT / SKP
-----------------------------*/

async function loadExports() {

  try {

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
                values: [
                  "I",
                  "II",
                  "III",
                  "IV"
                ]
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

    const latest = latestValue(data.value);

    document.getElementById("exports").innerText =
      latest.toFixed(1) + "%";

  } catch (err) {

    document.getElementById("exports").innerText =
      "Viga";

  }

}

/* ----------------------------
   KÄIVITA
-----------------------------*/

loadProductivity();
loadGDP();
loadExports();
