async function testTax() {

  try {

    const response = await fetch(
      "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_taxag?geo=EE"
    );

    const data = await response.json();

document.body.innerHTML =
  "<pre>" +
  JSON.stringify(data.dimension, null, 2) +
  "</pre>";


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

testTax();

