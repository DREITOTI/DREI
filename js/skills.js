const $ = (s) => document.querySelector(s),
        $$ = (s) => [...document.querySelectorAll(s)];

      /* Skill names, category keys, and abbreviated labels used in the orbit. */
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
      const C = {
        lang: ["Languages", "What I code in."],
        web: ["Web", "Front-end structure and styling."],
        data: ["Database", "Storing and querying data."],
        tools: ["Tools", "Version control and design."],
      };

      /* Create the animated orbit rings and place each skill around its ring. */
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

      /* Build category cards with their descriptions and skill tags. */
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

      /* Build buttons used to filter the displayed skill categories. */
      $("#chips").innerHTML = ["all", ...Object.keys(C)]
        .map(
          (k) =>
            `<button class="chip" data-k="${k}">${k === "all" ? "All" : C[k][0]}</button>`,
        )
        .join("");

      /* Highlight the selected category and dim skills in other categories. */
      function pick(f) {
        $$(".chip").forEach((c) => c.classList.toggle("on", c.dataset.k === f));
        $$(".pl").forEach((p) => {
          p.classList.toggle("hi", f !== "all" && p.dataset.k === f);
          p.classList.toggle("dim", f !== "all" && p.dataset.k !== f);
        });
        $$(".cat").forEach((c) => c.classList.toggle("hi", c.dataset.k === f));
      }
      $$(".chip,.cat").forEach((c) => (c.onclick = () => pick(c.dataset.k)));
      pick("all");

      /* Cycle the role labels shown in the hero section. */
      const W = ["Software Engineering", "Python", "JavaScript", "Java"];
      let wi = 0;
      setInterval(() => {
        wi = (wi + 1) % W.length;
        $("#type").textContent = W[wi];
      }, 2200);

      /* Update the displayed local time and footer clock. */
      function tick() {
        const t = new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Manila",
        });
        $("#clock").textContent = t;
        $("#ft").textContent = t.slice(0, 5);
      }
      tick();
      setInterval(tick, 1000);

      /* Fill in the current year in the footer. */
      $("#year").textContent = new Date().getFullYear();

      /* Highlight the navigation link for the section currently in view. */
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

      /* Copy the contact email and show a short confirmation toast. */
      $("#copy").onclick = async () => {
        try {
          await navigator.clipboard.writeText($("#mail").textContent);
        } catch (e) {}
        const e = $("#toast");
        e.classList.add("show");
        setTimeout(() => e.classList.remove("show"), 1500);
      };
// 