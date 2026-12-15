function cambio(){
    let elementos = document.querySelectorAll(".Bmenu")
    elementos.forEach( (e) => {
        e.addEventListener("click", (em) => {
            em.preventDefault();
            console.log("tocateste el boton: ",e.dataset.tag)
            document.querySelector(".Bmenu.active")?.classList.remove("active");
            e.classList.add("active");
        })
    })
}

cambio();