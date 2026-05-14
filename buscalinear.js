// Exemplo de busca linear
function buscalinear(arr, alvo){
    for (let i = 0; i < arr.length; i++) {
        // Verifica se o elemento atual é o alvo
        if (arr[i] === alvo) {
            return i; // Retorna o índice
        }
    }
    return -1; // Retorna -1 se não encontrado
}

const lista = [10, 50, 30, 70, 80, 20];
console.log(buscalinear(lista, 30)); // Saída: 2
console.log(buscalinear(lista, 90)); // Saída: -1