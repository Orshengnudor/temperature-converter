function convertTemp() {
  const temp = Number(document.getElementById("temp").value);
  const unit = document.getElementById("unit").value;

  if (!temp && temp !== 0) return;

  let result = 0;

  switch (unit) {
    case "c-f":
      result = (temp * 9/5) + 32;
      break;

    case "f-c":
      result = (temp - 32) * 5/9;
      break;

    case "c-k":
      result = temp + 273.15;
      break;

    case "k-c":
      result = temp - 273.15;
      break;

    case "f-k":
      result = ((temp - 32) * 5/9) + 273.15;
      break;

    case "k-f":
      result = ((temp - 273.15) * 9/5) + 32;
      break;
  }

  document.getElementById("result").innerText =
    `Result: ${result.toFixed(2)}`;
}
