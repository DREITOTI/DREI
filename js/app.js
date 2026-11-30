/* DOM selector helpers used throughout this script. */
const $ = (s) => document.querySelector(s),
        $$ = (s) => [...document.querySelectorAll(s)];

/* Stores the active theme-transition timer so it can be restarted cleanly. */
let themeTransitionTimeout;

/* Smoothly ease a subtle background spotlight toward the desktop pointer. */
if (matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let targetX = innerWidth / 2,
    targetY = innerHeight / 2,
    currentX = targetX,
    currentY = targetY,
    glowFrame = 0;

  function moveBackgroundGlow() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    document.documentElement.style.setProperty("--cursor-x", `${currentX}px`);
    document.documentElement.style.setProperty("--cursor-y", `${currentY}px`);

    if (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
      glowFrame = requestAnimationFrame(moveBackgroundGlow);
    } else {
      glowFrame = 0;
    }
  }

  addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    targetX = event.clientX;
    targetY = event.clientY;
    document.body.classList.add("cursor-glow-active");
    if (!glowFrame) glowFrame = requestAnimationFrame(moveBackgroundGlow);
  }, { passive: true });

  addEventListener("pointerleave", () => {
    targetX = innerWidth / 2;
    targetY = innerHeight / 2;
    document.body.classList.remove("cursor-glow-active");
    if (!glowFrame) glowFrame = requestAnimationFrame(moveBackgroundGlow);
  });
}



      /* Build the skill orbit, category cards, and category filter controls. */
      /* Skills: list every skill and the category it belongs to. */
      const S = [
        ["JavaScript", "lang", "JS"],
        ["Python", "lang", "Py"],
        ["Java", "lang", "Ja"],
        ["HTML5", "web", "H5"],
        ["CSS3", "web", "C3"],
        ["MySQL", "data", "My"],
        ["Git & GitHub", "tools", "Gi"],
        ["Figma", "tools", "Fg"],
      ];

      /* Skills: category names and descriptions. */
      const C = {
        lang: ["Languages", "What I code in."],
        web: ["Web", "Front-end structure and styling."],
        data: ["Database", "Storing and querying data."],
        tools: ["Tools", "Version control and design."],
      };

      /* Skills: create the orbit rings and place each skill icon. */
      [
        [0, 70, 5, 0],
        [26, 48, 3, 5],
      ].forEach(([i, d, n, st]) => {
        const r = document.createElement("div");
        r.className = "ring";
        r.style.cssText = `inset:${i}%;--d:${d}s`;
        for (let k = 0; k < n; k++) {
          const s = S[st + k];
          if (!s) continue;
          const a = (k / n) * 6.283,
            p = document.createElement("div");
          p.className = "pl mono";
          p.dataset.k = s[1];
          p.title = s[0];
          p.style.cssText = `left:${50 + 50 * Math.cos(a)}%;top:${50 + 50 * Math.sin(a)}%;--d:${d}s`;
          p.innerHTML = `<span>${s[2]}</span>`;
          p.onclick = () => pick(s[1]);
          r.appendChild(p);
        }
        $("#orbit").appendChild(r);
      });




      /* Skills: render the category cards and skill tags. */
      $("#cats").innerHTML = Object.entries(C)
        .map(
          ([k, v]) =>
            `<div class="card cat" data-k="${k}"><h4>${v[0]}<small class="mono">0${S.filter((s) => s[1] === k).length}</small></h4><p>${v[1]}</p>${S.filter(
              (s) => s[1] === k,
            )
              .map((s) => `<span class="tg">${s[0]}</span>`)
              .join("")}</div>`,
        )
        .join("");





      /* Skills: render the category filter chips. d*/
      $("#chips").innerHTML = ["all", ...Object.keys(C)]
        .map(
          (k) =>
            `<button class="chip" data-k="${k}">${k === "all" ? "All" : C[k][0]}</button>`,
        )
        .join("");




      /* Skills: apply a selected category filter. */
      function pick(f) {
        $$(".chip").forEach((c) => c.classList.toggle("on", c.dataset.k === f));
        $$(".pl").forEach((p) => {
          p.classList.toggle("hi", f !== "all" && p.dataset.k === f);
          p.classList.toggle("dim", f !== "all" && p.dataset.k !== f);
        });
        $$(".cat").forEach((c) => c.classList.toggle("hi", c.dataset.k === f));
      }




      /* Skills: connect category cards and filter chips to the filter. */
      $$(".chip,.cat").forEach((c) => (c.onclick = () => pick(c.dataset.k)));
      pick("all");




      /* Cycle the role titles displayed in the hero section. */
      const W = ["Software Engineering", "Python", "JavaScript", "Java"];
      let wi = 0;




      /* Update the hero title at a regular interval. */
      setInterval(() => {
        wi = (wi + 1) % W.length;
        $("#type").textContent = W[wi];
      }, 2200);



      /* Format and update the page clock using Manila local time. */
      function tick() {
        const t = new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Manila",
        });
        $("#clock").textContent = t;
        $("#ft").textContent = t.slice(0, 5);
      }




      /* Initialize the clock and refresh it once per second. */
      tick();
      setInterval(tick, 1000);



      /* Populate the copyright year in the footer. */
      $("#year").textContent = new Date().getFullYear();




      /* Update the active navigation link as the user scrolls through sections. */
      const secs = $$("section");
      addEventListener("scroll", () => {
        let c = "";
        secs.forEach((s) => {
          if (s.getBoundingClientRect().top < 160) c = s.id;
        });
        $$(".nl a").forEach((a) =>
          a.classList.toggle("on", a.getAttribute("href") === "#" + c),
        );
      });





      /* Back-to-top control. */
      $("#up").onclick = () => scrollTo({ top: 0 });



      /* Theme control: switch between dark and light color schemes. */
      $("#th").onclick = () => {
        const r = document.documentElement,
          d = getComputedStyle(r).colorScheme === "dark";
        r.classList.add("theme-transition");
        r.dataset.theme = d ? "light" : "dark";
        $("#th").textContent = d ? "☀" : "☾";
        clearTimeout(themeTransitionTimeout);
        themeTransitionTimeout = setTimeout(
          () => r.classList.remove("theme-transition"),
          350,
        );
      };





      /* Email control: copy the address and show a temporary confirmation. */
      $("#copy").onclick = async () => {
        try {
          await navigator.clipboard.writeText($("#mail").textContent);
        } catch (e) {}
        const e = $("#toast");
        e.classList.add("show");
        setTimeout(() => e.classList.remove("show"), 1500);
      };
