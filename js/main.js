var demo = document.querySelector("#demo");

// ===== step 1 – the long way: one onclick for every button =====
// document.querySelector("#red").onclick = function () { demo.style.color = "red"; };
// document.querySelector("#blue").onclick = function () { demo.style.color = "blue"; };
// document.querySelector("#yellow").onclick = function () { demo.style.color = "yellow"; };

// ===== step 1 – the short way: querySelectorAll + forEach =====
// forEach gives every element ("item") to the function, one by one
document.querySelectorAll("#red, #blue, #yellow").forEach(function (item) {
  item.onclick = function (event) {
    // three equivalent ways to know which button was clicked:
    // item.getAttribute("id")  |  item.id  |  event.target.id
    demo.style.color = event.target.id;
  };
});

// ===== step 2 – data-* attributes =====
document.querySelectorAll("[data-color]").forEach(function (item) {
  item.onclick = function () {
    demo.style.color = item.dataset.color;          // data-color
    demo.style.textAlign = item.dataset.location;   // data-location
  };
});

// ===== step 3 – To Do list =====
document.querySelector("#myForm").addEventListener("submit", function (event) {
  event.preventDefault();                           // don't reload the page
  var works = document.querySelector("#works").value;
  var result = document.querySelector("#result");   // the <ul>

  if (works.trim() == "") {
    alert("Enter Data");
  } else {
    var myLi = document.createElement("li");        // <li></li>
    myLi.className = "todo";
    myLi.innerHTML = works;
    // extra: click a task to mark it done, double-click to delete it
    myLi.onclick = function () { myLi.classList.toggle("done"); };
    myLi.ondblclick = function () { myLi.remove(); };
    result.append(myLi);
    document.querySelector("#works").value = "";   // clear the input
  }
});
