const avança = document.querySelectorAll('.bnt-proximo');

avança.forEach(button => {
    button.addEventListener('click', function () {
        const atual = document.querySelector('.ativo');
        const proximoPasso = 'passp-' + this.getAttribute('data-proximo');

        atual.classList.remove('ativo');
        document.getElementById(proximoPsso).classList.add('ativo');
    })
})