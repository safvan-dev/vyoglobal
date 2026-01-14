//  navbar

    window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
      navbar.classList.remove('solid');
      navbar.classList.add('transparent');
    } else {
      navbar.classList.remove('transparent');
      navbar.classList.add('solid');
    }
  });

// //

// button active

    const buttons = document.querySelectorAll(".tab-button");
    const contents = document.querySelectorAll(".content-box");

    buttons.forEach(button => {
      button.addEventListener("click", () => {
        // Remove active class from all buttons
        buttons.forEach(btn => btn.classList.remove("active"));
        // Add active class to clicked button
        button.classList.add("active");

        // Hide all content boxes
        contents.forEach(content => content.classList.remove("active"));

        // Show target content
        const target = button.getAttribute("data-target");
        document.getElementById(target).classList.add("active");
      });
    });

    // AOS
     AOS.init();
