<script src="script.js"></script> document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("a");

  links.forEach(link => {
    link.addEventListener("click", function(e) {
      const href = this.getAttribute("href");

      if (href && !href.includes("#")) {
        e.preventDefault();

        document.body.style.opacity = "0";
        document.body.style.transform = "translateY(10px)";
        document.body.style.transition = "0.4s ease";

        setTimeout(() => {
          window.location.href = href;
        }, 300);
      }
    });
  });
}); 