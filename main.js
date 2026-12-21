function cambio() {
    let elementos = document.querySelectorAll(".Bmenu")
    elementos.forEach((e) => {
        e.addEventListener("click", (em) => {
            console.log("tocateste el boton: ", e.dataset.tag)
            document.querySelector(".Bmenu.active")?.classList.remove("active");
            e.classList.add("active");
        })
    })
}
function cambio_secciones() {
    let elementos = document.querySelectorAll("nav a")
    const observer = new IntersectionObserver((secciones) => {
        secciones.forEach((s) => {
            if (!s.isIntersecting) return;
            const id = s.target.id;
            history.replaceState(null, "", `#${id}`)
            elementos.forEach((l) => {
                l.classList.toggle("active", l.getAttribute('href') === `#${id}`)
            });
        });
    }, { rootMargin: "-50% 0px -50% 0px" });
    document.querySelectorAll("section[id]").forEach((si) => { observer.observe(si) })
}

cambio();
cambio_secciones();
