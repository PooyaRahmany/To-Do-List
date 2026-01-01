function savingList() {
  // Catching the input value

  const inputEL = document.querySelector(".Input__el").value;
  const input = document.querySelector(".Input__el");
  const li = document.createElement("li");

  // Creating a new list item if the input is not empty

  if (inputEL != "") {
    const text = document.createElement("p");
    text.textContent = inputEL;
    li.append(text);
    input.value = "";
    const ListParent = document.querySelector(".li__parent");
    ListParent.append(li);

    // Adding a trash icon to the list item

    const span = document.createElement("span");
    span.classList.add("trash-icon");

    span.innerHTML = `🗙`;

    li.append(span);
    // Adding a flag icon to the list item

    const spanFlag = document.createElement("span");
    spanFlag.classList.add("flag-icon");
    spanFlag.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24"  height="24"><path d="M2 12.908h9V3H2V0H0v23h2V12.908zM12 6v9.908h9L18 11l3-5h-9z"/ ></svg>`;
    li.append(spanFlag);

    // changing background color to red and removing the list item on trash icon click

    spanFlag.style.fill = "#444";
    span.style.color = "#444";
    let falg = false;
    spanFlag.addEventListener("click", () => {
      if (spanFlag.style.fill !== "#ff4949") {
        spanFlag.style.fill = "#ff4949";
        span.style.color = "#ff4949";
        falg = true;
      } else {
        spanFlag.style.fill = "#444";

        span.style.color = "#444";
        falg = false;
      }
    });

    // Deleting li By Span

    span.addEventListener("click", (e) => {
      const li = e.target.closest("li");
      if (falg && li) {
        li.remove();
      }
    });
  }
}
