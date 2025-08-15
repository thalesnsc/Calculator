let contador = 0; //criamos um contador e armazenamos o valor 0 como inicial 

let visor = document.getElementById('visor'); //selecionamos o um determinado elemento através do seu id

let botoes = document.querySelectorAll('botoes-grid'); //foi selecionado a div que agrupa todo os botoes da calculadora

let expressao = ''; //variável para guardar o valor inicial e o que será inserido

botoes.forEach(botao => { //Para cada botão encontrado com a classe .botao, realize as segintes alterações
  botao.addEventListener('click', () => {  //Observa quando o botao sera clicado, realiza uma determinada função 
    let valor = botao.textContent;

    if (valor === '=') {
      // Avalia a expressão e mostra o resultado
      expressao = eval(expressao);
    } else {
      expressao += valor;
    }

    tela.textContent = expressao;
  });
});