async function testEurostat() {

  try {

    const response = await fetch(
      "https://ec.europa.eu/eurostat/api/dissemination/sdmx/3.0/data/dataflow/ESTAT/gov_10dd_edpt1/1.0/*.*.*.*.*?c[freq]=A&c[unit]=PC_GDP&c[sector]=S13&c[na_item]=B9,GD&c[geo]=EE&c[TIME_PERIOD]=2025,2024,2023,2022,2021,2020,2019,2018,2017,2016&compress=false&format=json&lang=en"
    );

    const text = await response.text();

    document.body.innerHTML =
      "<h2>HTTP " + response.status + "</h2>" +
      "<pre>" +
      text.substring(0, 5000) +
      "</pre>";

  } catch (err) {

    document.body.innerHTML =
      "<pre>VIGA: " + err.message + "</pre>";

  }

}

testEurostat();
