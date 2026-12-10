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

    // eemaldame nullid
    const values = data.value.filter(v => v !== null);

    // võtame viimase olemasoleva väärtuse
    const latest = values[values.length - 1];

    document.getElementById("productivity").innerText =
      latest.toFixed(1) + "%";

    // peidame API testkasti
    const apiStatus = document.getElementById("api-status");

    if (apiStatus) {
      apiStatus.style.display = "none";
    }

    // ajutised trendiandmed kuni loeme aastad dimension-ist välja
    const years = [
      2013,2014,2015,2016,2017,2018,
      2019,2020,2021,2022,2023,2024
    ];

    Plotly.newPlot(
      "chart1",
      [
        {
          x: years,
          y: values,
          mode: "lines+markers",
          name: "Tootlikkus"
        }
      ],
      {
        title: "Tööjõutootlikkus EL keskmisest",
        shapes: [
          {
            type: "line",
            x0: years[0],
            x1: years[years.length - 1],
            y0: 110,
            y1: 110,
            line: {
              color: "red",
              dash: "dash"
            }
          }
        ]
      }
    );

  } catch (err) {

    const apiStatus = document.getElementById("api-status");

    if (apiStatus) {
      apiStatus.innerText =
        "Viga: " + err.message;
    }

  }

}

loadProductivity();
