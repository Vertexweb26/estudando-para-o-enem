
export const QUESTOES = {
  matematica: [
    { q: "Uma loja oferece um desconto de 20% em um produto de R$ 200,00. Qual será o valor final?", options:["R$ 150,00","R$ 160,00","R$ 170,00","R$ 180,00","R$ 190,00"], correct:1, explanation:"20% de 200 = 40. 200 - 40 = 160."},
    { q: "A probabilidade de sair cara em uma moeda justa é:", options:["0,1","0,25","0,5","0,75","1"], correct:2, explanation:"1/2 = 0,5."},
    { q: "Qual é a área de um círculo de raio 7? (Use π≈3,14)", options:["100","120","140","154","200"], correct:3, explanation:"Área = πr² = 3,14*49 ≈ 153,86 ≈ 154."},
    { q: "Se f(x)=2x+3, quanto vale f(5)?", options:["10","11","12","13","14"], correct:3, explanation:"2*5+3=13."},
    { q: "A média aritmética de 4,6 e 10 é:", options:["5","6","7","8","9"], correct:2, explanation:"(4+6+10)/3≈6,67 ≈ 7."}
  ],
  linguagens: [
    { q: "Em um texto dissertativo, o objetivo principal é:", options:["Narrar fatos","Convencer o leitor","Descrever objetos","Relatar memórias","Expressar sentimentos"], correct:1, explanation:"Visa argumentar e convencer."},
    { q: "A palavra 'felicidade' é classificada como:", options:["Substantivo","Adjetivo","Verbo","Advérbio","Pronome"], correct:0, explanation:"Substantivo abstrato."},
    { q: "No trecho 'Os alunos estudaram muito', 'muito' é:", options:["Adjunto adnominal","Adjunto adverbial","Objeto direto","Sujeito","Predicativo"], correct:1, explanation:"Modifica o verbo: adjunto adverbial."},
    { q: "Quem emite a mensagem é:", options:["Receptor","Canal","Referente","Emissor","Código"], correct:3, explanation:"Emissor envia a mensagem."},
    { q: "O modernismo brasileiro iniciou-se em:", options:["1900","1915","1922","1930","1945"], correct:2, explanation:"Semana de Arte Moderna, 1922."}
  ],
  humanas: [
    { q: "O golpe militar no Brasil ocorreu em:", options:["1954","1964","1970","1985","1990"], correct:1, explanation:"1964."},
    { q: "A Guerra Fria foi entre:", options:["Brasil e Argentina","EUA e URSS","China e Japão","França e Alemanha","Inglaterra e Índia"], correct:1, explanation:"EUA e URSS."},
    { q: "O feudalismo predominou em que período?", options:["Antiguidade","Idade Média","Idade Moderna","Idade Contemporânea","Renascimento"], correct:1, explanation:"Idade Média."},
    { q: "Brasília foi inaugurada em:", options:["1950","1960","1970","1980","1990"], correct:1, explanation:"1960."},
    { q: "O Iluminismo defendia:", options:["Poder absoluto","Ciência e razão","Tradições religiosas","Feudalismo","Colonialismo"], correct:1, explanation:"Ciência e razão."}
  ],
  natureza: [
    { q: "Qual partícula possui carga negativa?", options:["Próton","Nêutron","Elétron","Fóton","Íon"], correct:2, explanation:"Elétron."},
    { q: "Fórmula da água:", options:["H2O","O2","CO2","H2","NaCl"], correct:0, explanation:"H2O."},
    { q: "Qual lei: ação e reação?", options:["1ª","2ª","3ª","Gravitação","Inércia"], correct:2, explanation:"3ª Lei de Newton."},
    { q: "Seres que produzem próprio alimento:", options:["Consumidores","Decompositores","Herbívoros","Autótrofos","Heterótrofos"], correct:3, explanation:"Autótrofos."},
    { q: "pH neutro é:", options:["3","5","7","9","11"], correct:2, explanation:"pH 7."}
  ]
};
export default QUESTOES;
