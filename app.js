function toggleChart(id){

  const el =
    document.getElementById(
      id + "-chart-container"
    );

  el.classList.toggle("open");

}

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
const years =
  Object.keys(
    data.dimension.Vaatlusperiood.category.index
  );

const latestYear =
  years[years.length - 2]; // 2026 on null

    document.getElementById("productivity").innerText =
      latest.toFixed(1) + "%";
document.getElementById("productivity-period").innerText =
  "Seisuga: " + latestYear;
    const chartYears = [];
const chartValues = [];

for (let i = 0; i < data.value.length; i++) {

  if (data.value[i] !== null) {

    chartYears.push(years[i]);
    chartValues.push(data.value[i]);

  }

}

Plotly.newPlot(
  "productivity-chart",
  [
    {
      x: chartYears,
      y: chartValues,

      mode: "lines+markers",

      line: {
        color: "#0b2d52",
        width: 4
      },

      marker: {
        size: 8
      }
    }
  ],
  {
    margin: {
      l: 50,
      r: 20,
      t: 20,
      b: 50
    },

    paper_bgcolor: "white",
    plot_bgcolor: "white",

    xaxis: {
      title: ""
    },

    yaxis: {
      title: "%"
    }
  },

  {
    responsive: true
  }
);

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

const years =
  Object.keys(
    data.dimension.Aasta.category.index
  );

const quarters = ["I", "II", "III", "IV"];

let latest = null;
let latestPeriod = "";

for (let i = data.value.length - 1; i >= 0; i--) {

  if (data.value[i] !== null) {

    latest = data.value[i];

    const yearIndex = Math.floor(i / 4);
    const quarterIndex = i % 4;

    latestPeriod =
      quarters[quarterIndex] +
      " kv " +
      years[yearIndex];

    break;

  }

}

document.getElementById("gdp").innerText =
  latest.toFixed(1) + "%";

document.getElementById("gdp-period").innerText =
  "Seisuga: " + latestPeriod;

const gdpLabels = [];
const gdpValues = [];

for (let i = 0; i < data.value.length; i++) {

  if (data.value[i] !== null) {

    const yearIndex = Math.floor(i / 4);
    const quarterIndex = i % 4;

    gdpLabels.push(
      years[yearIndex] +
      " " +
      quarters[quarterIndex]
    );

    gdpValues.push(data.value[i]);

  }

}

Plotly.newPlot(
  "gdp-chart",
  [{
    x: gdpLabels.slice(-12),
    y: gdpValues.slice(-12),
    type: "bar",
    marker: {
      color: "#0b2d52"
    }
  }],
  {
    margin:{l:50,r:20,t:20,b:50},
    yaxis:{title:"%"}
  },
  {responsive:true}
);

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

const years =
  Object.keys(
    data.dimension.Aasta.category.index
  );

const quarters = ["I", "II", "III", "IV"];

let latest = null;
let latestPeriod = "";

for (let i = data.value.length - 1; i >= 0; i--) {

  if (data.value[i] !== null) {

    latest = data.value[i];

    const yearIndex = Math.floor(i / 4);
    const quarterIndex = i % 4;

    latestPeriod =
      quarters[quarterIndex] +
      " kv " +
      years[yearIndex];

    break;

  }

}

document.getElementById("exports").innerText =
  latest.toFixed(1) + "%";

document.getElementById("exports-period").innerText =
  "Seisuga: " + latestPeriod;

const exportLabels = [];
const exportValues = [];

for (let i = 0; i < data.value.length; i++) {

  if (data.value[i] !== null) {

    const yearIndex = Math.floor(i / 4);
    const quarterIndex = i % 4;

    exportLabels.push(
      years[yearIndex] +
      " " +
      quarters[quarterIndex]
    );

    exportValues.push(data.value[i]);

  }

}

Plotly.newPlot(
  "exports-chart",
  [{
    x: exportLabels.slice(-12),
    y: exportValues.slice(-12),

    mode:"lines+markers",

    line:{
      color:"#0b2d52",
      width:4
    }
  }],
  {
    margin:{l:50,r:20,t:20,b:50},
    yaxis:{title:"%"}
  },
  {responsive:true}
);

  } catch (err) {

    document.getElementById("exports").innerText =
      "Viga";

  }

}
/* -----------------------------
   Elektrihind
--------------------------------*/

async function loadElectricityPrice() {

  try {

    const countryCodes = [
      "EE",
      "LV",
      "LT",
      "FI",
      "SE"
    ];

    const prices = {};

    for (const country of countryCodes) {

      const response = await fetch(
        `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nrg_pc_205?geo=${country}&nrg_cons=MWH500-1999&tax=I_TAX&currency=EUR&unit=KWH`
      );

      const data = await response.json();

      const times =
        Object.keys(
          data.dimension.time.category.index
        );

      let latestValue = null;
      let latestPeriod = null;

      for (let i = times.length - 1; i >= 0; i--) {

        if (data.value[i] !== undefined) {

          latestValue = data.value[i];
          latestPeriod = times[i];
          break;

        }

      }

      prices[country] = {
        value: latestValue,
        period: latestPeriod
      };

    }

    const period = prices.EE.period;

    const average =
      (
        prices.EE.value +
        prices.LV.value +
        prices.LT.value +
        prices.FI.value +
        prices.SE.value
      ) / 5;

    const ratio =
      prices.EE.value / average;

    document.getElementById("electricity").innerText =
      ratio.toFixed(2);

    document.getElementById("electricity-period").innerText =
      "Seisuga: " + period;
const countries = {
  EE: { name: "Eesti", color: "#0b2d52" },
  LV: { name: "Läti", color: "#8B5CF6" },
  LT: { name: "Leedu", color: "#10B981" },
  FI: { name: "Soome", color: "#F59E0B" },
  SE: { name: "Rootsi", color: "#EF4444" }
};

const traces = [];

for (const country of Object.keys(countries)) {

  const response = await fetch(
    `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nrg_pc_205?geo=${country}&nrg_cons=MWH500-1999&tax=I_TAX&currency=EUR&unit=KWH`
  );

  const data = await response.json();

  const timeMap =
    data.dimension.time.category.index;

  const labels = Object.keys(timeMap);

  const values = [];

  for (let i = 0; i < labels.length; i++) {

    values.push(
      data.value[i] !== undefined
        ? data.value[i]
        : null
    );

  }

  traces.push({
    x: labels.slice(-10),
    y: values.slice(-10),

    name: countries[country].name,

    mode: "lines+markers",

    line: {
      color: countries[country].color,
      width: 3
    }
  });

}

Plotly.newPlot(
  "electricity-chart",
  traces,
  {
    margin:{
      l:60,
      r:20,
      t:20,
      b:50
    },

    yaxis:{
      title:"€/kWh"
    },

    legend:{
      orientation:"h"
    }
  },
  {
    responsive:true
  }
);

    
  } catch (err) {

    document.getElementById("electricity").innerText =
      "Viga";

  }

}

/* -------------------
Kindlustunne
-----------------*/

async function loadConfidence() {

  try {

    const response = await fetch(
      "https://ec.europa.eu/eurostat/api/dissemination/sdmx/3.0/data/dataflow/ESTAT/teibs010/1.0/*.*.*.*?c[freq]=M&c[indic]=BS-ESI-I&c[s_adj]=SA&c[geo]=EE&compress=false&format=json&lang=en"
    );

    const data = await response.json();

    const values =
      Object.values(data.value);

    const latest =
      values[values.length - 1];

    document.getElementById("confidence").innerText =
      latest.toFixed(1);

    document.getElementById("confidence-period").innerText =
      "Seisuga: viimane kuu";

    const labels =
      Object.keys(
        data.dimension.time.category.index
      );

    Plotly.newPlot(
      "confidence-chart",
      [{
        x: labels.slice(-24),
        y: values.slice(-24),

        mode: "lines+markers",

        line: {
          color: "#0b2d52",
          width: 4
        }
      }],
      {
        margin:{
          l:50,
          r:20,
          t:20,
          b:50
        },

        shapes:[
          {
            type:"line",

            xref:"paper",
            x0:0,
            x1:1,

            y0:100,
            y1:100,

            line:{
              color:"#ef4444",
              dash:"dash"
            }
          }
        ],

        yaxis:{
          title:"ESI"
        }
      },
      {
        responsive:true
      }
    );
const sectorResponse = await fetch(
  "https://ec.europa.eu/eurostat/api/dissemination/sdmx/3.0/data/dataflow/ESTAT/teibs020/1.0/*.*.*.*?c[freq]=M&c[s_adj]=SA&c[indic]=BS-CCI-BAL,BS-ICI-BAL,BS-RCI-BAL,BS-CSMCI-BAL,BS-SCI-BAL&c[geo]=EE&compress=false&format=json&lang=en"
);

const sectorData = await sectorResponse.json();

const periods =
  Object.keys(
    sectorData.dimension.time.category.index
  );

const flatValues =
  Object.values(sectorData.value);

const indicators = [
  {
    name: "Ehitus",
    color: "#8B5CF6"
  },
  {
    name: "Tööstus",
    color: "#0b2d52"
  },
  {
    name: "Jaekaubandus",
    color: "#F59E0B"
  },
  {
    name: "Tarbijad",
    color: "#EF4444"
  },
  {
    name: "Teenused",
    color: "#10B981"
  }
];

const traces = [];

const monthsPerSeries = periods.length;

indicators.forEach((indicator, index) => {

  const start =
    index * monthsPerSeries;

  const end =
    start + monthsPerSeries;

  traces.push({

    x: periods.slice(-24),

    y: flatValues
          .slice(start, end)
          .slice(-24),

    name: indicator.name,

    mode: "lines+markers",

    line: {
      color: indicator.color,
      width: 3
    }

  });

});

Plotly.newPlot(
  "confidence-sectors-chart",
  traces,
  {
    margin:{
      l:60,
      r:20,
      t:20,
      b:50
    },

    yaxis:{
      title:"Saldo"
    },

    legend:{
      orientation:"h"
    }
  },
  {
    responsive:true
  }
);

 } catch (err) {

  console.error(err);

  document.getElementById("confidence").innerText =
    err.message;

}

}



/* -----------------------------
   AVALIKU SEKTORI HÕIVE
--------------------------------*/

async function loadPublicEmployment() {

  try {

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

    const v = data.value;

    const total = v.slice(0, 5);
    const state = v.slice(5, 10);
    const local = v.slice(10, 15);

    const latestIndex = 4; // 2025

    const share =
      ((state[latestIndex] + local[latestIndex]) /
        total[latestIndex]) * 100;

    document.getElementById("public-share").innerText =
      share.toFixed(1) + "%";

    document.getElementById("public-period").innerText =
      "Seisuga: 2025";
const publicYears = [
  "2021",
  "2022",
  "2023",
  "2024",
  "2025"
];

const publicShares = [];

for (let i = 0; i < 5; i++) {

  publicShares.push(
    (
      (state[i] + local[i]) /
      total[i]
    ) * 100
  );

}

Plotly.newPlot(
  "public-chart",
  [{
    x: publicYears,
    y: publicShares,

    mode:"lines+markers",

    line:{
      color:"#0b2d52",
      width:4
    }
  }],
  {
    margin:{l:50,r:20,t:20,b:50},
    yaxis:{title:"%"}
  },
  {responsive:true}
);

  } catch (err) {

    document.getElementById("public-share").innerText =
      "Viga";

  }

}


/* ----------------------------
   Maksukoormus
-----------------------------*/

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
const taxValues =
  Object.values(data.value);

const taxYears = [];

for(let y = 1995; y <= 2025; y++){
  taxYears.push(y.toString());
}

Plotly.newPlot(
  "tax-chart",
  [{
    x: taxYears,
    y: taxValues,

    mode:"lines+markers",

    line:{
      color:"#0b2d52",
      width:4
    }
  }],
  {
    margin:{l:50,r:20,t:20,b:50},
    yaxis:{title:"% SKP-st"}
  },
  {responsive:true}
);

  } catch (err) {

    document.getElementById("tax-burden").innerText =
      "Viga";

  }

}
/* ----------------------------
   võlakoormus
-----------------------------*/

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
const debtYears = [
  "2016","2017","2018","2019",
  "2020","2021","2022","2023",
  "2024","2025"
];

const debtSeries =
  values.slice(10,20);

Plotly.newPlot(
  "debt-chart",
  [{
    x: debtYears,
    y: debtSeries,

    mode:"lines+markers",

    line:{
      color:"#0b2d52",
      width:4
    }
  }],
  {
    margin:{l:50,r:20,t:20,b:50},
    yaxis:{title:"% SKP-st"}
  },
  {responsive:true}
);


  } catch (err) {

    document.getElementById("debt").innerText =
      "Viga";

  }

}
/* ----------------------------
   RE tasakaal
-----------------------------*/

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
const budgetYears = [
  "2016","2017","2018","2019",
  "2020","2021","2022","2023",
  "2024","2025"
];

const budgetSeries =
  values.slice(0,10);

Plotly.newPlot(
  "budget-chart",
  [{
    x: budgetYears,
    y: budgetSeries,

    mode:"lines+markers",

    line:{
      color:"#0b2d52",
      width:4
    }
  }],
  {
    margin:{l:50,r:20,t:20,b:50},
    yaxis:{title:"% SKP-st"}
  },
  {responsive:true}
);

  } catch (err) {

    document.getElementById("budget-balance").innerText =
      "Viga";

  }

}
/* -----------------------------
   NASDAQ TALLINN
--------------------------------*/

async function loadNasdaq() {

  try {

    const response = await fetch(
      "nasdaq.json"
    );

    if (!response.ok) {
      throw new Error("Nasdaq andmed puuduvad");
    }

    const data = await response.json();

    const value = data.value / 1_000_000_000;

    document.getElementById("nasdaq").innerText =
      value.toFixed(2).replace(".", ",") + " mld €";

    const date = new Date(data.period + "T12:00:00");

    document.getElementById("nasdaq-period").innerText =
      "Seisuga: " +
      date.toLocaleDateString("et-EE");

  } catch (err) {

    console.error("Nasdaq KPI viga:", err);

    document.getElementById("nasdaq").innerText =
      "Viga";

  }

}

/* -----------------------------
   RIIGI KREDIIDIREITING
--------------------------------*/

async function loadCreditRating() {

  try {

    const response = await fetch(
      "credit-rating.json",
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error(
        "Krediidireitingu andmed puuduvad"
      );
    }

    const data = await response.json();

    if (!data.rating || !data.period) {
      throw new Error(
        "Krediidireitingu andmed on vigased"
      );
    }

    document.getElementById(
      "credit-rating"
    ).innerText = data.rating;

    document.getElementById(
      "credit-outlook"
    ).innerText =
      "Väljavaade: " +
      (data.outlook || "Täpsustamata");

    const date = new Date(
      data.period + "T12:00:00"
    );

    document.getElementById(
      "credit-period"
    ).innerText =
      "Seisuga: " +
      date.toLocaleDateString("et-EE");

  } catch (err) {

    console.error(
      "Krediidireitingu viga:",
      err
    );

    document.getElementById(
      "credit-rating"
    ).innerText = "Viga";

  }

}

/* ----------------------------
   KÄIVITA
-----------------------------*/

loadProductivity();
loadGDP();
loadExports();
loadElectricityPrice();
loadPublicEmployment();
loadTaxBurden();
loadDebt();
loadBudgetBalance();
loadConfidence();
loadNasdaq();
loadCreditRating();

