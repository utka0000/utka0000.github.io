
document.addEventListener("DOMContentLoaded", () => {

    if (window.lucide) {
      lucide.createIcons();
    }

    const yearElement = document.getElementById("copyright-year");
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }

    // Mobile menu
    const menuButton = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    function setMenuOpen(open) {
      navLinks.classList.toggle("open", open);
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    menuButton.addEventListener("click", () => {
      setMenuOpen(!navLinks.classList.contains("open"));
    });

    navLinks.addEventListener("click", event => {
      if (event.target.closest("a")) setMenuOpen(false);
    });

    document.addEventListener("click", event => {
      if (!event.target.closest(".site-header")) setMenuOpen(false);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && navLinks.classList.contains("open")) {
        setMenuOpen(false);
        menuButton.focus();
      }
    });
  
    const cards = document.querySelectorAll(".explore-card");
    const projects = document.querySelectorAll(".project-card");
    const message = document.getElementById("filter-message");
    const clearButton = document.getElementById("clear-filter");
    const noProjects = document.getElementById("no-projects");
  
    const labels = {
      "financial-services": "Financial Services",
      "real-estate": "Real Estate",
      "telecom": "Telecom",
      "consulting": "Consulting",
      "analytics": "Analytics",
      "ai-ml": "AI & Machine Learning",
      "genai": "GenAI & Agentic AI",
      "geospatial": "Geospatial",
      "data-engineering": "Data Engineering",
      "governance": "Data Governance"
    };
  
    const industries = [
      "financial-services",
      "real-estate",
      "telecom",
      "consulting"
    ];
  
    function matchesFilter(project, filter) {
      const tags = industries.includes(filter)
        ? project.dataset.industry
        : project.dataset.capabilities;
      return tags.split(" ").includes(filter);
    }
  
    // Mark categories with no projects as "Coming soon". The label
    // goes away once a project is tagged with that category.
    cards.forEach(card => {
      const hasProjects = [...projects].some(project =>
        matchesFilter(project, card.dataset.filter));

      if (!hasProjects) {
        const badge = document.createElement("span");
        badge.className = "coming-soon";
        badge.textContent = "Coming soon";
        card.querySelector(".card-arrow").replaceWith(badge);
        card.classList.add("is-coming-soon");
      }
    });

    // Show every industry a project is tagged with on its card.
    projects.forEach(project => {
      project.querySelector(".project-industry").textContent =
        project.dataset.industry
          .split(" ")
          .map(industry => labels[industry].toUpperCase())
          .join(" · ");
    });
  
    function applyFilter(filter) {
  
      let visibleCount = 0;
  
      projects.forEach(project => {
  
        const matches = matchesFilter(project, filter);
  
        project.hidden = !matches;
  
        if (matches) visibleCount++;
      });
  
      message.textContent = visibleCount === 0
        ? `${labels[filter]} use cases are coming soon.`
        : `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"} for ${labels[filter]}.`;
  
      noProjects.hidden = visibleCount !== 0;
      clearButton.hidden = false;
    }
  
    cards.forEach(card => {
  
      card.setAttribute("aria-pressed", "false");
  
      card.addEventListener("click", () => {
  
        cards.forEach(item => {
          item.classList.remove("active");
          item.setAttribute("aria-pressed", "false");
        });
  
        card.classList.add("active");
        card.setAttribute("aria-pressed", "true");
  
        applyFilter(card.dataset.filter);
  
        document.getElementById("projects")
          .scrollIntoView({ behavior: "smooth" });
      });
    });
  
    clearButton.addEventListener("click", () => {
  
      cards.forEach(card => {
        card.classList.remove("active");
        card.setAttribute("aria-pressed", "false");
      });
  
      projects.forEach(project => {
        project.hidden = false;
      });
  
      message.textContent =
        "Explore selected projects across data, AI, analytics and geospatial intelligence.";
  
      noProjects.hidden = true;
      clearButton.hidden = true;
    });
  
  });
  