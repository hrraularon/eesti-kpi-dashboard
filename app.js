async function testApi() {

  try {

    const response = await fetch(
      "https://statistika.eestipank.ee/spring/getReportJson?id=4561&date1=2010-01-01&date2=2025-12-31&lng=et"
    );

    const data = await response.json();

    console.log("Eesti Pank:", data);

  } catch (err) {

    console.error(err);

  }
}

testApi();
document.getElementById("updated").innerText =
  "Viimane uuendus: " +
  new Date().toLocaleDateString("et-EE");

document.getElementById("productivity").innerText = "109.4%";
document.getElementById("gdp").innerText = "3.2%";
document.getElementById("exports").innerText = "78%";

const years = [
  2015,
  2016,
  2017,
  2018,
  2019,
  2020,
  2021,
  2022,
  2023,
  2024
];

Plotly.newPlot(
  "chart1",
  [
    {
      x: years,
      y: [76, 80, 82, 84, 88, 90, 94, 98, 103, 109],
      mode: "lines+markers",
      name: "Tootlikkus"
    }
  ],
  {
    title: "Tööjõutootlikkus EL keskmisest"
  }
);

Plotly.newPlot(
  "chart2",
  [
    {
      x: years,
      y: [1.3, 2.1, 4.6, 5.4, 4.1, -2.7, 8.1, 1.4, -2.5, 3.2],
      mode: "lines+markers",
      name: "Majanduskasv"
    }
  ],
  {
    title: "Majanduskasv"
  }
);

Plotly.newPlot(
  "chart3",
  [
    {
      x: years,
      y: [70, 72, 74, 75, 76, 69, 71, 74, 76, 78],
      mode: "lines+markers",
      name: "Eksport / SKP"
    }
  ],
  {
    title: "Eksport / SKP"
  }
);

document.getElementById("updated").innerText =
 "Viimane uuendus: " +
 new Date().toLocaleDateString("et-EE")

document.getElementById("productivity").innerText = "109.4%"
document.getElementById("gdp").innerText = "3.2%"
document.getElementById("exports").innerText = "78%"

const years =
[2015,2016,2017,2018,2019,2020,2021,2022,2023,2024]

Plotly.newPlot(
"chart1",
[
{
 x:years,
 y:[76,80,82,84,88,90,94,98,103,109],
 mode:"lines+markers",
 name:"Tootlikkus"
}
],
{
 title:"Tööjõutootlikkus EL keskmisest"
}
)

Plotly.newPlot(
"chart2",
[
{
 x:years,
 y:[1.3,2.1,4.6,5.4,4.1,-2.7,8.1,1.4,-2.5,3.2],
 mode:"lines+markers"
}
],
{
 title:"Majanduskasv"
}
)

Plotly.newPlot(
"chart3",
[
{
 x:years,
 y:[70,72,74,75,76,69,71,74,76,78],
 mode:"lines+markers"
}
],
{
 title:"Eksport / SKP"
}
)
