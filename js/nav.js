      /* References to the mobile menu button and the navigation links. */
const navToggle = $(".nav-toggle"),
        navLinks = $("#site-links");

      /* Close the mobile menu and restore its collapsed accessibility state. */
      function closeNav() {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation");
      }

      /* Toggle the mobile menu and keep its accessibility attributes current. */
      navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute(
          "aria-label",
          isOpen ? "Close navigation" : "Open navigation",
        );
      });


      /* Close the menu after a navigation link is selected. */
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeNav);
      });


      /* Allow Escape to close the open navigation menu. */
      addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeNav();
      });


      /* Ensure the menu is closed when returning to the desktop layout. */
      addEventListener("resize", () => {
        if (innerWidth > 760) closeNav();
      });