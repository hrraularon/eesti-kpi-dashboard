console.log("APP KÄIVITUS");

async function testApi() {

  console.log("Alustan API päringut");

  try {

    const response = await fetch(
      "https://statistika.eestipank.ee/spring/getReportJson?id=4561&date1=2010-01-01&date2=2025-12-31&lng=et"
    );

    console.log("Staatus:", response.status);

    const data = await response.json();

    console.log("Andmed:", data);

  } catch (err) {

    console.error("VIGA:", err);

  }

}

testApi();
