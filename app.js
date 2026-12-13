async function testTax() {

  const response = await fetch(
    "SEE_URL"
  );

  const data = await response.json();

  document.body.innerHTML =
    "<pre>" +
    JSON.stringify(data.value, null, 2) +
    "</pre>";

}

testTax();
