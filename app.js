async function testElectricity() {

  const countries = [
    "EE",
    "LV",
    "LT",
    "FI",
    "SE"
  ];

  const results = {};

  for (const country of countries) {

    const response = await fetch(
      `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nrg_pc_205?geo=${country}&nrg_cons=MWH500-1999&tax=I_TAX&currency=EUR&unit=KWH`
    );

    const data = await response.json();

    const values = data.value;

    const times =
      Object.keys(
        data.dimension.time.category.index
      );

    let latestValue = null;
    let latestPeriod = null;

    for (let i = times.length - 1; i >= 0; i--) {

      if (values[i] !== undefined) {

        latestValue = values[i];
        latestPeriod = times[i];

        break;

      }

    }

    results[country] = {
      period: latestPeriod,
      value: latestValue
    };

  }

  document.body.innerHTML =
    "<pre>" +
    JSON.stringify(results, null, 2) +
    "</pre>";

}

testElectricity();
