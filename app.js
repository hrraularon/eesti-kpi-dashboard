async function testTax() {

  try {

    const response = await fetch(
      "https://ec.europa.eu/eurostat/api/dissemination/sdmx/3.0/data/dataflow/ESTAT/gov_10a_taxag/1.0/*.*.*.*?c[freq]=A&c[unit]=PC_GDP&c[sector]=S13&c[na_item]=D2_D5_D91_D61_M_D995&c[geo]=EE&compress=false&format=json&lang=en"
    );

    const data = await response.json();

    document.body.innerHTML =
      "<pre>" +
      JSON.stringify(data.value, null, 2) +
      "</pre>";

  } catch (err) {

    document.body.innerHTML =
      "<pre>VIGA: " + err.message + "</pre>";

  }

}

testTax();
