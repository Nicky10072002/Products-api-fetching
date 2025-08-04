const container = document.getElementById("dataContainer");

axios
  .get("https://fakestoreapi.com/products")
  .then((res) => {
    res.data.forEach((p) => {
      const box = document.createElement("div");
      box.className = "box";
      box.innerHTML = `
            <img src="${p.image}" alt="${p.title}">
            <h4>${p.title.slice(0, 25)}...</h4>
            <p>$${p.price}</p>
          `;
      container.appendChild(box);
    });
  })
  .catch((err) => console.error(err));

function toggleMode() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");

    // Save mode to localStorage    
    if (document.body.classList.contains("dark")) {
        document.querySelector(".toggle-btn").textContent = "Switch Light Mode";
        }
    else {
        document.querySelector(".toggle-btn").textContent = "Switch Dark Mode";
        }
        ;

  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
}

// Load saved mode
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.remove("light");
  document.body.classList.add("dark");
    document.querySelector(".toggle-btn").textContent = " Switch Light Mode";

}
else{
    document.body.classList.remove("dark");
    document.body.classList.add("light");
        document.querySelector(".toggle-btn").textContent = " Switch Dark Mode";
}
