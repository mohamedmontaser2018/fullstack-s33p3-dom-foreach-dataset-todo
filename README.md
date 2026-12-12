# Session 33 (part 3) – forEach, data-* attributes & a To Do list

Rebuilt from the **iNSTANT FULL-ON-SW** recording *"session33 Dom part3 & forEach"* (`dom_js_instant37`).

## What the session covered
- Recap of `createElement` + `append` / `insertBefore`.
- Colour buttons (`#red`, `#blue`, `#yellow`) – first with three separate `onclick` handlers, then refactored with **`querySelectorAll("button").forEach(function (item) { item.onclick = … })`**.
- Knowing which button was clicked: `item.getAttribute("id")`, `event.target.id`.
- **Custom data attributes**: `data-color="red" data-location="center"` read with `item.dataset.color` / `item.dataset.location` to change `style.color` and `style.textAlign`.
- **To Do List** (Bootstrap 6 alpha): a form with `addEventListener("submit", …)`, `event.preventDefault()`, validation (`alert("Enter Data")`), `createElement("li")`, `append` to the `<ul id="result">`, clearing the input.

Extras here: click a task to mark it done, double-click to delete.

## Run
Open `index.html`.
