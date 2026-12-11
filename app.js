async function testEurostat() {

  try {

    const response = await fetch(
      "SIIA_PANE_OMA_gov_10dd_edpt1_URL"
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
