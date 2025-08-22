function toggleSidebar() {
      const sidebar = document.getElementById("sidebarMenu");
      const icon = document.getElementById("menuIcon").firstElementChild;
      sidebar.classList.toggle("open");

      if (sidebar.classList.contains("open")) {
        icon.classList.remove("bx-menu");
        icon.classList.add("bx-x");
      } else {
        icon.classList.remove("bx-x");
        icon.classList.add("bx-menu");
      }
    }