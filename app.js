async function testElectricity() {

  try {

    const response = await fetch(
      "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nrg_pc_205?geo=EE,LV,LT,FI,SE&nrg_cons=MWH500-1999&tax=I_TAX&currency=EUR&unit=KWH"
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

testElectricity();
