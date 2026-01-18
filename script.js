function sortearNumero() {
    // Gerar um número aleatório entre 1 e 500
    const numeroSorteado = Math.floor(Math.random() * 500) + 1;
    
    // Determinar a quem pertence o número
    let proprietario;
    if (numeroSorteado >= 1 && numeroSorteado <= 50) {
        proprietario = "Silvio";
    } else if (numeroSorteado >= 51 && numeroSorteado <= 100) {
        proprietario = "André";
    } else if (numeroSorteado >= 101 && numeroSorteado <= 150) {
        proprietario = "Maria";
    } else if (numeroSorteado >= 151 && numeroSorteado <= 200) {
        proprietario = "José";
    } else if (numeroSorteado >= 201 && numeroSorteado <= 250) {
        proprietario = "Antonio";
    } else if (numeroSorteado >= 251 && numeroSorteado <= 300) {
        proprietario = "Matheus";
    } else if (numeroSorteado >= 301 && numeroSorteado <= 350) {
        proprietario = "Mariana";
    } else if (numeroSorteado >= 351 && numeroSorteado <= 400) {
        proprietario = "Simone";
    } else if (numeroSorteado >= 401 && numeroSorteado <= 450) {
        proprietario = "Cacio";
    } else if (numeroSorteado >= 451 && numeroSorteado <= 500) {
        proprietario = "Hanna";
    }
    
    // Exibir o resultado na tela
    document.getElementById('numero').textContent = numeroSorteado;
    document.getElementById('proprietario').textContent = proprietario;
    
    // Adicionar uma animação ou destaque visual
    const resultadoBox = document.querySelector('.resultado-box');
    resultadoBox.classList.add('highlight');
    setTimeout(() => {
        resultadoBox.classList.remove('highlight');
    }, 500);
}
