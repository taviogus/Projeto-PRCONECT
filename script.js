const elementos = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    elementos.forEach(el => {
        const posicao = el.getBoundingClientRect().top;
        const alturaTela = window.innerHeight - 100;

        if(posicao < alturaTela){
            el.classList.add("mostrar");
        }
    });
});

const imagens = document.querySelector(".scroll-imagens");

let scrollPosition = 0;

setInterval(() => {

    scrollPosition += window.innerWidth;

    if(scrollPosition >= imagens.scrollWidth){
        scrollPosition = 0;
    }

    imagens.scrollTo({
        left: scrollPosition,
        behavior: "smooth"
    });

}, 4000);