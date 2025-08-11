let eq = "";
let a = 0;
let sign = ["+", "-", "*", "/"];
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  let input = e.submitter.value;
  if (input != "=" && input != "|") {
    if (eq == "") {
      eq = eq + input;
      document.getElementById("eq").innerText = eq;
    } else {
      if (
        (sign.includes(input) && !sign.includes(eq.length - 1)) ||
        (+input >= 0 && input <= 9)
      ) {
        eq = eq + input;
        document.getElementById("eq").innerText = eq;
      } else {
        alert("Invalid Equation");
      }
    }
  } else if (input === "|") {
    document.getElementById("eq").innerText = "";
    eq = "";
    a = 0;
  } else if (input === "=") {
    calculate(eq);
  }
});
function calculate(equation) {
  let e = "";
  let b = "";
  for (let index = 0; index < equation.length; index++) {
    if (+eq[index] >= 0 && +eq[index] <= 9) {
      e = e + eq[index];
    } else {
      if (a != 0) {
        a = cal(a, b, +e);
      } else {
        a = +e;
      }
      b = eq[index];
      e = "";
    }
  }
  if (e !== "" && b !== "") {
    a = cal(a, b, +e);
  } else if (a === 0) {
    a = +e;
  }
  document.getElementById("eq").innerText = "";
  document.getElementById("eq").innerText = a;
  eq = String(a);
  a = 0;
  b = "";
}
function cal(aa, bb, ee) {
  if (bb == "+") {
    return aa + ee;
  } else if (bb == "-") {
    return aa - ee;
  } else if (bb == "*") {
    return aa * ee;
  } else {
    if (bb != 0) {
      return aa / ee;
    } else alert("Math Error");
  }
}
