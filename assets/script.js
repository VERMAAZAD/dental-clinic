const $ = (s) => document.querySelector(s),
  nav = $("#nav");
const onS = () => {
  nav.classList.toggle("solid", scrollY > 60);
  const r = $("#steps").getBoundingClientRect();
  $("#steps").style.setProperty(
    "--p",
    Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / r.height)),
  );
};
addEventListener("scroll", onS, { passive: true });
onS();
const b = $("#burger"),
  l = $("#links");
b.onclick = () => {
  const o = l.classList.toggle("open");
  b.setAttribute("aria-expanded", o);
  b.textContent = o ? "✕" : "☰";
};
l.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    l.classList.remove("open");
    b.textContent = "☰";
  }
});
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.15 },
);
document.querySelectorAll(".rv").forEach((e) => io.observe(e));
const secs = [...document.querySelectorAll(".links a")].map((a) => [
  a,
  document.querySelector(a.getAttribute("href")),
]);
new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting)
        secs.forEach(([a, s]) => a.classList.toggle("on", s === e.target));
    }),
  { rootMargin: "-40% 0px -55% 0px" },
).observe &&
  secs.forEach(
    ([, s]) =>
      s &&
      new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting)
              secs.forEach(([a, t]) => a.classList.toggle("on", t === s));
          }),
        { rootMargin: "-40% 0px -55% 0px" },
      ).observe(s),
  );
const lb = $("#lb");
document.querySelectorAll(".gal button").forEach(
  (x) =>
    (x.onclick = () => {
      $("#lbt").textContent = x.textContent;
      const im = x.querySelector("img");
      $("#lbi").src = im.src;
      $("#lbi").alt = im.alt;
      lb.showModal();
    }),
);
$("#lbx").onclick = () => lb.close();
$("#f").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target,
    v = (n) => f.elements[n].value.trim();
  let bad = false;
  const chk = (n, ok, m) => {
    const i = f.elements[n];
    i.setAttribute("aria-invalid", !ok);
    i.parentElement.querySelector(".err").textContent = ok ? "" : m;
    if (!ok) bad = true;
  };
  chk("n", v("n").length > 1, "Enter your full name.");
  chk(
    "p",
    /^(\+?91)?[6-9]\d{9}$/.test(v("p").replace(/[\s-]/g, "")),
    "Enter a valid 10-digit mobile number.",
  );
  if (bad) return;
  const msg = `Appointment enquiry\nName: ${v("n")}\nMobile: ${v("p")}\nEmail: ${v("e") || "-"}\nTreatment: ${f.elements.t.value}\nDate: ${v("d") || "-"}\nTime: ${v("m") || "-"}\nMessage: ${v("x") || "-"}`;
  const ok = $("#ok");
  ok.style.display = "block";
  ok.innerHTML =
    'Thank you. Your enquiry is ready to send. <a href="https://wa.me/918930683789?text=' +
    encodeURIComponent(msg) +
    '" target="_blank" rel="noopener" style="color:var(--lgold)">Send it on WhatsApp</a>. The clinic will contact you to confirm a time. This is not yet a confirmed appointment.';
  ok.focus && ok.scrollIntoView({ behavior: "smooth", block: "center" });
});
