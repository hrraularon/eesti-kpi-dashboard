async function testElectricity() {

  try {

    const response = await fetch(
      "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nrg_pc_205?geo=EE&nrg_cons=MWH500-1999&tax=I_TAX&currency=EUR&unit=KWH"
    );

    const data = await response.json();

    document.body.innerHTML =
      "<pre>" +
      JSON.stringify(data, null, 2).substring(0, 10000) +
      "</pre>";

  } catch (err) {

    document.body.innerHTML =
      "<pre>VIGA: " + err.message + "</pre>";

  }

}

testElectricity();
