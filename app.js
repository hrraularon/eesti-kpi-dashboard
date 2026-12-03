async function testApi() {

  const statusBox = document.getElementById("api-status");

  statusBox.innerText = "Teen API päringut...";

  try {

    const response = await fetch(
      "https://statistika.eestipank.ee/spring/getReportJson?id=4561&date1=2010-01-01&date2=2025-12-31&lng=et"
    );

    statusBox.innerText =
      "HTTP staatus: " + response.status;

  } catch (err) {

    statusBox.innerText =
      "Viga: " + err.message;

  }
}

testApi();
