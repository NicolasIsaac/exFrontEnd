let contador = 0;

const valor = document.querySelector("#valor");

const botaoMais = document.querySelector("#mais");

const botaoMenos = document.querySelector("#menos");

const botaoZerar = document.querySelector("#zerar");

botaoMais.addEventListener("click", () => {
    contador += 1;
    valor.textContent = contador;
})

botaoMenos.addEventListener("click", () => {
    if (contador > 0) {
        contador -= 1;
        valor.textContent = contador;
    }
})

botaoZerar.addEventListener("click", () => {
    contador = 0;
    valor.textContent = contador;
})
