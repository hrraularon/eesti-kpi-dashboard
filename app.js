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
async function loadTaxBurden() {

  try {

    const response = await fetch(
      "https://ec.europa.eu/eurostat/api/dissemination/sdmx/3.0/data/dataflow/ESTAT/gov_10a_taxag/1.0/*.*.*.*?c[freq]=A&c[unit]=PC_GDP&c[sector]=S13&c[na_item]=D2_D5_D91_D61_M_D995&c[geo]=EE&compress=false&format=json&lang=en"
    );

    const data = await response.json();

    const values = Object.values(data.value);

    const latest = values[values.length - 1];

    document.getElementById("tax-burden").innerText =
      latest.toFixed(1) + "%";

    document.getElementById("tax-period").innerText =
      "Seisuga: 2025";

  } catch (err) {

    document.getElementById("tax-burden").innerText =
      "Viga";

  }

}
async function loadDebt() {

  try {

    const response = await fetch(
      "https://ec.europa.eu/eurostat/api/dissemination/sdmx/3.0/data/dataflow/ESTAT/gov_10dd_edpt1/1.0/*.*.*.*.*?c[freq]=A&c[unit]=PC_GDP&c[sector]=S13&c[na_item]=B9,GD&c[geo]=EE&c[TIME_PERIOD]=2025,2024,2023,2022,2021,2020,2019,2018,2017,2016&compress=false&format=json&lang=en"
    );

    const data = await response.json();

    const values = Object.values(data.value);

    const debtLatest = values[19];

    document.getElementById("debt").innerText =
      debtLatest.toFixed(1) + "%";

    document.getElementById("debt-period").innerText =
      "Seisuga: 2025";

  } catch (err) {

    document.getElementById("debt").innerText =
      "Viga";

  }

}
async function loadBudgetBalance() {

  try {

    const response = await fetch(
      "https://ec.europa.eu/eurostat/api/dissemination/sdmx/3.0/data/dataflow/ESTAT/gov_10dd_edpt1/1.0/*.*.*.*.*?c[freq]=A&c[unit]=PC_GDP&c[sector]=S13&c[na_item]=B9,GD&c[geo]=EE&c[TIME_PERIOD]=2025,2024,2023,2022,2021,2020,2019,2018,2017,2016&compress=false&format=json&lang=en"
    );

    const data = await response.json();

    const values = Object.values(data.value);

    const balanceLatest = values[9];

    document.getElementById("budget-balance").innerText =
      balanceLatest.toFixed(1) + "%";

    document.getElementById("budget-period").innerText =
      "Seisuga: 2025";

  } catch (err) {

    document.getElementById("budget-balance").innerText =
      "Viga";

  }

}


/* ----------------------------
   KÄIVITA
-----------------------------*/

loadProductivity();
loadGDP();
loadExports();

loadPublicEmployment();

loadTaxBurden();
loadDebt();
loadBudgetBalance();
