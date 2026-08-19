function fizzBuzz() {
  for (let i =1; i<=100; i++) {
    if (i %3 ===0 && i %5 ===0 ) {
      console.log("FizzBuzz");
    }
    else if(i %3 ===0) {
      console.log("Fizz");
    }
    else if (i % 5 ===0) {
      console.log("Buzz");
    }
    else {
      console.log(i);
    }
  }
}

fizzBuzz();

const fahrenheit = document.querySelector("#f-c");
const celsius = document.querySelector("#c-f");
const input = document.querySelector("#input");
const result = document.querySelector("#result");

fahrenheit.addEventListener("click", function() {
    const write = Number(input.value);

    if (isNaN(write) || input.value.trim() === "") {
        result.textContent = "Input Temperature";
        return;
    }

    const converted = (write - 32) * 5 / 9;

    result.textContent = converted;
});
celsius.addEventListener("click", function() {
    const write = Number(input.value);

    if (isNaN(write) || input.value.trim() === "") {
        result.textContent = "Input Temperature";
        return;
    }

    const converted = (write * 9 / 5) + 32;

    result.textContent = converted;
})

