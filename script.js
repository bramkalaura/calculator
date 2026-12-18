const display = document.getElementById("display");

const btnClear = document.getElementById("btn-clear");
btnClear.addEventListener("click", () => {
  display.textContent = "|";
});

[ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach((num) => {
  const btn = document.getElementById(`btn-${num}`);
  btn.addEventListener("click", () => {
    const current = display.textContent.replace("|", "");
    display.textContent = current + num ;
  });
});
