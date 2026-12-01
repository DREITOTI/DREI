// /* Photo filenames displayed by the gallery carousel. */
//       const P = [
//         "37fcbb858e1f98c50c3de19967c68b72.JPEG",
//         "IMG_0091.JPG",
//         "IMG_0549.JPG",
//         "IMG_0617.JPG",
//         "IMG_0746.jpg",
//         "IMG_0842.jpg",
//         "IMG_0973.JPG",
//         "IMG_0983.jpg",
//         "IMG_0988.JPG",
//         "IMG_20260222_224201_695.JPG",
//         "IMG_3489.jpg",
//         "IMG_3548.jpg",
//         "IMG_3652.jpg",
//         "IMG_3702.jpg",
//         "IMG_3985.jpg",
//         "IMG_4368.jpg",
//         "IMG_4466.jpg",
//         "IMG_4784.jpg",
//         "IMG_5216.JPG",
//         "IMG_5585.jpg",
//         "IMG_5592.jpg",
//         "IMG_5800.jpg",
//         "IMG_6393.jpg",
//         "IMG_6510.jpg",
//         "IMG_6745.jpg",
//         "IMG_7154.jpg",
//         "IMG_7240.jpg",
//         "IMG_7599.jpg",
//         "IMG_7813.jpg",
//         "IMG_7864.jpg",
//         "IMG_7873.jpg",
//         "IMG_7877.jpg",
//         "IMG_8079.jpg",
//         "IMG_8480.jpg",
//         "IMG_8566 2.jpg",
//         "IMG_8784.jpg",
//         "IMG_8962.jpg",
//         "IMG_9295.jpg",
//         "IMG_9683.jpg",
//         "me.JPG",
//         "att.2qsgCHDqAtY1IqItqYd4raxwdGCZOMdsmO6xhjkRfqw.JPG",
//         "att.SgrSBTPPzWDYtiRFTLuxiDKemYjzisjB0KgXFoTo7XY.JPG",
//       ];
//       /* Render the photo cards, carousel controls, and position indicators. */
//       const gallery = $("#gal");
//       gallery.innerHTML = `
//         <div class="gallery-shell">
//           <button class="gallery-nav prev" type="button" aria-label="Previous photos">‹</button>
//           <div class="gallery-track" role="region" aria-label="Photo gallery" tabindex="0">
//             ${P.map(
//               (f, i) =>
//                 `<figure class="gallery-card"><img loading="lazy" src="images/${encodeURI(f)}" alt="Gallery photo ${i + 1}"><figcaption class="gallery-number">${String(i + 1).padStart(2, "0")} / ${String(P.length).padStart(2, "0")}</figcaption></figure>`,
//             ).join("")}
//           </div>
//           <button class="gallery-nav next" type="button" aria-label="Next photos">›</button>
//         </div>
//         <div class="gallery-dots" aria-label="Choose a photo"></div>
//       `;

//       const track = gallery.querySelector(".gallery-track"),
//         cards = [...gallery.querySelectorAll(".gallery-card")],
//         dots = gallery.querySelector(".gallery-dots"),
//         previous = gallery.querySelector(".gallery-nav.prev"),
//         next = gallery.querySelector(".gallery-nav.next");
//       let activeIndex = 0,
//         scrollFrame;

//       /* Create one accessible position button for each photo. */
//       dots.innerHTML = P.map(
//         (_, i) =>
//           `<button class="gallery-dot" type="button" aria-label="Show photo ${i + 1}" aria-pressed="false"></button>`,
//       ).join("");
//       const dotButtons = [...dots.querySelectorAll(".gallery-dot")];

//       /* Keep the active indicator and edge-control states in sync with scrolling. */
//       function updateActiveDot() {
//         const firstCardOffset = cards[0].offsetLeft;
//         activeIndex = cards.reduce((nearest, card, i) => {
//           const currentDistance = Math.abs(
//             card.offsetLeft - firstCardOffset - track.scrollLeft,
//           );
//           const nearestDistance = Math.abs(
//             cards[nearest].offsetLeft - firstCardOffset - track.scrollLeft,
//           );
//           return currentDistance < nearestDistance ? i : nearest;
//         }, 0);

//         dotButtons.forEach((dot, i) => {
//           const isActive = i === activeIndex;
//           dot.classList.toggle("on", isActive);
//           dot.setAttribute("aria-pressed", String(isActive));
//         });
//         previous.disabled = activeIndex === 0;
//         next.disabled = activeIndex === cards.length - 1;
//       }

//       /* Smoothly scroll to a requested photo while keeping the index in range. */
//       function goTo(index) {
//         const target = Math.max(0, Math.min(index, cards.length - 1));
//         track.scrollTo({
//           left: cards[target].offsetLeft - cards[0].offsetLeft,
//           behavior: "smooth",
//         });
//       }

//       /* Connect carousel controls and scrolling to the current photo position. */
//       previous.addEventListener("click", () => goTo(activeIndex - 1));
//       next.addEventListener("click", () => goTo(activeIndex + 1));
//       dotButtons.forEach((dot, i) =>
//         dot.addEventListener("click", () => goTo(i)),
//       );
//       track.addEventListener(
//         "scroll",
//         () => {
//           cancelAnimationFrame(scrollFrame);
//           scrollFrame = requestAnimationFrame(updateActiveDot);
//         },
//         { passive: true },
//       );
//       addEventListener("resize", updateActiveDot);
//       updateActiveDot();

//       /* Open the enlarged photo view when a gallery image is selected. */
//       gallery.addEventListener("click", (e) => {
//         const image = e.target.closest(".gallery-card img");
//         if (image) {
//           $("#lb img").src = image.src;
//           $("#lb").classList.add("on");
//         }
//       });

//       /* Close the enlarged photo view by clicking it or pressing Escape. */
//       $("#lb").onclick = () => $("#lb").classList.remove("on");
//       addEventListener(
//         "keydown",
//         (e) => e.key === "Escape" && $("#lb").classList.remove("on"),
//       );
