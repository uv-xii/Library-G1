document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector('input[type="text"]');
// logic starts from here no infinte loop
  if (!searchInput) return; 

  // event handling used here
  searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    const items = document.querySelectorAll(
      ".collection, .resource-card, .book-item"
    );

    items.forEach(item => {
      item.style.display = item.innerText.toLowerCase().includes(value)
        ? "block"
        : "none";
    });
  });
});
// DOM manipulation used here 
document.querySelectorAll("button").forEach(btn => {
  if (btn.innerText.toLowerCase().includes("download")) {
    btn.addEventListener("click", () => {
      alert("Download will start shortly...");
    });
  }
});
// Encapsulation animation logic
function launchFlyingBooks() {
  //ES6 constant / let are used 
  const container = document.getElementById("book-container");
  if (!container) return;

  for (let i = 0; i < 15; i++) {
    const book = document.createElement("div");
    book.className = "flying-book";
    book.innerText = "📚";

    book.style.top = Math.random() * window.innerHeight + "px";
    book.style.animationDelay = Math.random() + "s";

    container.appendChild(book);

    setTimeout(() => book.remove(), 3000);
  }
}
if (localStorage.getItem("justLoggedIn")) {
  launchFlyingBooks();
  localStorage.removeItem("justLoggedIn");
}
if (localStorage.getItem("justLoggedIn")) {
  setTimeout(() => {
    alert("📚 Welcome to EduVault! Ready to learn?");
  }, 500);

  localStorage.removeItem("justLoggedIn");
}
