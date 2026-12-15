// Catálogo da LS Imports. Carregado pelo site e pelo painel.
// price = valor no Pix. compare = preço "de". card = valor no cartão quando for diferente.
// Para adicionar uma peça nova, copie uma linha e troque os dados e a foto.
// img  = foto do produto (a que aparece no card).
// img2 = foto da peça no corpo (opcional). Quando existe, o card mostra ela
//        ao passar o mouse, ou arrastando o dedo no celular, e ganha 2 bolinhas.
// Versão das fotos. Sempre que trocar uma foto SEM trocar o nome do arquivo,
// soma 1 aqui. Sem isso o navegador de quem já entrou no site continua
// mostrando a foto velha por até 7 dias.
window.FOTOS_V = "2";

window.PRODUCTS = [
    {id:"lacoste-jaqueta", name:"Jaqueta Lacoste preta", brand:"Lacoste", cat:"moletons", price:159.90, compare:199.00, card:199.00, img:"img/lacoste.jpg", light:true},
    {id:"tommy-qz-preto", name:"Quarter zip Tommy preto", brand:"Tommy Hilfiger", cat:"moletons", price:159.90, compare:199.00, card:199.00, img:"img/tommy-preto.jpg", light:true},
    {id:"tommy-qz-off", name:"Quarter zip Tommy off white", brand:"Tommy Hilfiger", cat:"moletons", price:159.90, compare:199.00, card:199.00, img:"img/tommy-off.jpg", light:true},
    {id:"xo-preta", name:"Calça jeans XO preta", brand:"XO", cat:"calcas", price:199.90, img:"img/jeans-preto.jpg", light:true, soldout:true},
    {id:"xo-cinza", name:"Calça jeans XO cinza marmorizada", brand:"XO", cat:"calcas", price:199.90, img:"img/jeans-cinza.jpg", light:true},
    {id:"xo-grafite", name:"Calça jeans XO grafite estonada", brand:"XO", cat:"calcas", price:199.90, img:"img/jeans-grafite.jpg", light:true},

    // Bermudas Nike Praia. Lote de 6 unidades, pré-venda.
    // Custo: R$45 + R$10,83 de frete rateado = R$55,83 cada. Venda R$119,90 (lucro R$64 por peça).
    {id:"nike-praia-royal", name:"Bermuda Nike Praia azul royal", brand:"Nike Praia", cat:"calcas", price:119.90, img:"img/bermuda-nike-praia-royal.jpg", light:true, pre:true},
    {id:"nike-praia-preta", name:"Bermuda Nike Praia preta", brand:"Nike Praia", cat:"calcas", price:119.90, img:"img/bermuda-nike-praia-preta.jpg", light:true, pre:true},
    {id:"nike-praia-marinho", name:"Bermuda Nike Praia azul marinho", brand:"Nike Praia", cat:"calcas", price:119.90, img:"img/bermuda-nike-praia-marinho.jpg", light:true, pre:true},
    {id:"nike-praia-azul", name:"Bermuda Nike Praia azul bic", brand:"Nike Praia", cat:"calcas", price:119.90, img:"img/bermuda-nike-praia-azul.jpg", light:true, pre:true},

    // Chinelos slide Lacoste. Lote de 6 pares, pré-venda de dezembro.
    // Custo: R$55 + R$6,67 de frete rateado = R$61,67 por par (lote todo: R$370).
    // Pré-venda R$119,90 no Pix (lucro R$58,23 por par). Depois que chegar, desligar a
    // pré-venda no painel põe o preço normal de R$129,90. No cartão em 3x: R$129,90.
    {id:"lacoste-slide-off", name:"Chinelo Lacoste slide off white", brand:"Lacoste", cat:"chinelos", price:119.90, compare:129.90, card:129.90, img:"img/chinelo-slide-creme.jpg", light:true, pre:true},
    {id:"lacoste-slide-preto", name:"Chinelo Lacoste slide preto", brand:"Lacoste", cat:"chinelos", price:119.90, compare:129.90, card:129.90, img:"img/chinelo-slide-preto.jpg", light:true, pre:true},

    {id:"listrada-preta", name:"Camiseta listrada preta e branca", brand:"LS Seleção", cat:"camisetas", price:89.90, img:"img/listrada-preta.jpg", img2:"img/listrada-corpo.jpg", light:true},
    {id:"listrada-azul", name:"Camiseta listrada branca com azul claro", brand:"Celani", cat:"camisetas", price:79.90, compare:89.90, img:"img/listrada-azul.jpg", img2:"img/listrada-azul-corpo.jpg", light:true, pre:true},
    {id:"listrada-vermelha", name:"Camiseta listrada branca com vermelho", brand:"Celani", cat:"camisetas", price:79.90, compare:89.90, img:"img/listrada-vermelha.jpg", light:true, pre:true, natal:true},
    {id:"lisa-vermelha", name:"Camiseta vermelha lisa", brand:"Celani", cat:"camisetas", price:79.90, compare:89.90, img:"img/lisa-vermelha.jpg", light:true, pre:true, natal:true},
    {id:"listrada-royal", name:"Camiseta listrada branca com azul royal", brand:"Celani", cat:"camisetas", price:79.90, compare:89.90, img:"img/listrada-royal.jpg", light:true, pre:true},
    {id:"listrada-marinho", name:"Camiseta listrada branca e azul marinho", brand:"Celani", cat:"camisetas", price:79.90, compare:89.90, img:"img/listrada-marinho.jpg", light:true, pre:true},
    {id:"basica-branca", name:"Camiseta básica branca", brand:"LS Seleção", cat:"camisetas", price:89.90, img:"img/basica-branca.jpg", light:true},
    {id:"basica-preta", name:"Camiseta básica preta", brand:"LS Seleção", cat:"camisetas", price:89.90, img:"img/basica-preta.jpg", light:true},

    // Tênis Court Borough. Como todos os tênis, o fornecedor envia avulso pelos Correios.
    // Custo: R$120 no avulso (frete do Correios por conta do cliente) ou R$100 + ~R$11
    // de frete rateado no lote. Venda R$209,90 no Pix / R$216,90 no cartão em 3x.
    {id:"cb-branco", name:"Court Borough branco", brand:"Court Borough", cat:"tenis", price:209.90, card:216.90, img:"img/tenis-cb-branco.jpg", light:true, soldout:true},
    {id:"cb-preto", name:"Court Borough preto", brand:"Court Borough", cat:"tenis", price:209.90, card:216.90, img:"img/tenis-cb-preto.jpg", light:true, soldout:true},
    {id:"cb-cinza-marinho", name:"Court Borough cinza e marinho", brand:"Court Borough", cat:"tenis", price:209.90, card:216.90, img:"img/tenis-cb-cinza-marinho.jpg", light:true, soldout:true},
    {id:"cb-azul-bebe", name:"Court Borough branco e azul bebê", brand:"Court Borough", cat:"tenis", price:209.90, card:216.90, img:"img/tenis-cb-azul-bebe.jpg", light:true, soldout:true},
    {id:"cb-marinho", name:"Court Borough branco e marinho", brand:"Court Borough", cat:"tenis", price:209.90, card:216.90, img:"img/tenis-cb-marinho.jpg", light:true, soldout:true},
    {id:"cb-royal", name:"Court Borough azul royal", brand:"Court Borough", cat:"tenis", price:209.90, card:216.90, img:"img/tenis-cb-royal.jpg", light:true, soldout:true},
    {id:"cb-vermelho", name:"Court Borough vermelho", brand:"Court Borough", cat:"tenis", price:209.90, card:216.90, img:"img/tenis-cb-vermelho.jpg", light:true, soldout:true},

    // Tênis Grand Court. Categoria própria dentro da aba de tênis, fora do lote de 6.
    {id:"gc-preto", name:"Grand Court preto", brand:"Grand Court", cat:"tenis", price:199.90, card:206.90, img:"img/tenis-gc-preto.jpg", light:true},
    {id:"gc-royal", name:"Grand Court branco e azul royal", brand:"Grand Court", cat:"tenis", price:199.90, card:206.90, img:"img/tenis-gc-royal.jpg", light:true},
    {id:"gc-marinho", name:"Grand Court azul marinho", brand:"Grand Court", cat:"tenis", price:199.90, card:206.90, img:"img/tenis-gc-marinho.jpg", light:true},
    {id:"gc-azul-bebe", name:"Grand Court azul bebê", brand:"Grand Court", cat:"tenis", price:199.90, card:206.90, img:"img/tenis-gc-azul-bebe.jpg", light:true},
    {id:"gc-branco-listras", name:"Grand Court branco com listras azuis", brand:"Grand Court", cat:"tenis", price:199.90, card:206.90, img:"img/tenis-gc-branco-listras.jpg", light:true},

    // Tênis Court Vision. Categoria própria dentro da aba de tênis, fora do lote de 6.
    // Preço normal: R$229,90 no Pix / R$237,90 no cartão em 3x.
    {id:"cv-branco", name:"Court Vision branco", brand:"Court Vision", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cv-branco.jpg", light:true},
    {id:"cv-preto", name:"Court Vision preto", brand:"Court Vision", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cv-preto.jpg", light:true},
    {id:"cv-branco-preto", name:"Court Vision branco com preto", brand:"Court Vision", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cv-branco-preto.jpg", light:true},
    {id:"cv-marinho", name:"Court Vision azul marinho", brand:"Court Vision", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cv-marinho.jpg", light:true},
    {id:"cv-vinho", name:"Court Vision vinho", brand:"Court Vision", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cv-vinho.jpg", light:true},
    {id:"cv-creme", name:"Court Vision creme com marinho", brand:"Court Vision", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cv-creme.jpg", light:true},
    {id:"cv-azul-bebe", name:"Court Vision azul bebê", brand:"Court Vision", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cv-azul-bebe.jpg", light:true},

    // Tênis Court Vision Mid (cano alto, com velcro). Categoria própria dentro da aba de tênis.
    // Preço normal: R$229,90 no Pix / R$237,90 no cartão em 3x.
    {id:"cvm-preto-vermelho", name:"Court Vision Mid preto e vermelho", brand:"Court Vision Mid", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cvm-preto-vermelho.jpg", light:true},
    {id:"cvm-branco-royal", name:"Court Vision Mid branco e azul royal", brand:"Court Vision Mid", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cvm-branco-royal.jpg", light:true},
    {id:"cvm-branco-preto-vermelho", name:"Court Vision Mid branco, preto e vermelho", brand:"Court Vision Mid", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cvm-branco-preto-vermelho.jpg", light:true},
    {id:"cvm-royal-preto", name:"Court Vision Mid azul royal e preto", brand:"Court Vision Mid", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cvm-royal-preto.jpg", light:true},
    {id:"cvm-cinza", name:"Court Vision Mid cinza e grafite", brand:"Court Vision Mid", cat:"tenis", price:229.90, card:237.90, img:"img/tenis-cvm-cinza.jpg", light:true},

    // Tênis Balmain (linha importada premium). Categoria própria dentro da aba de tênis.
    // Custo: R$150 no atacado de 6 pares + R$9,17 de frete rateado = R$159,17 por par.
    // Preço normal: R$249,90 no Pix (lucro R$90,73) / R$257,90 no cartão em 3x.
    {id:"balmain-preto-branco", name:"Balmain preto com solado branco", brand:"Balmain", cat:"tenis", price:249.90, card:257.90, img:"img/tenis-balmain-preto-branco.jpg", light:true},
    {id:"balmain-dourado", name:"Balmain preto com B dourado", brand:"Balmain", cat:"tenis", price:249.90, card:257.90, img:"img/tenis-balmain-dourado.jpg", light:true},
    {id:"balmain-verde", name:"Balmain preto com verde limão", brand:"Balmain", cat:"tenis", price:249.90, card:257.90, img:"img/tenis-balmain-verde.jpg", light:true},
    {id:"balmain-nobuck", name:"Balmain nobuck preto monograma", brand:"Balmain", cat:"tenis", price:249.90, card:257.90, img:"img/tenis-balmain-nobuck.jpg", light:true},
    {id:"balmain-all-black", name:"Balmain couro todo preto", brand:"Balmain", cat:"tenis", price:249.90, card:257.90, img:"img/tenis-balmain-all-black.jpg", light:true},

    // Tênis GG Platform (linha importada, solado alto). Categoria própria dentro da aba de tênis.
    // Custo: R$200 por par no lote de 6 (lote todo: R$1.200).
    // Preço normal: R$349,90 no Pix (lucro R$149,90 por par, margem 42,8%) / R$360,90 no cartão em 3x.
    // origem = a linha que aparece no produto. Sem ela o site escreve "Linha nacional".
    {id:"gg-preto-cinza", name:"GG Platform preto com monograma cinza", brand:"GG Platform", cat:"tenis", price:349.90, card:360.90, img:"img/tenis-gg-platform-preto-cinza.jpg", light:true, origem:"Linha importada"},
    {id:"gg-branco-listras", name:"GG Platform branco com listra verde e vermelha", brand:"GG Platform", cat:"tenis", price:349.90, card:360.90, img:"img/tenis-gg-platform-branco-listras.jpg", light:true, origem:"Linha importada"},
    {id:"gg-marinho", name:"GG Platform azul marinho e cinza", brand:"GG Platform", cat:"tenis", price:349.90, card:360.90, img:"img/tenis-gg-platform-marinho.jpg", light:true, origem:"Linha importada"},
    {id:"gg-preto-azul", name:"GG Platform preto com monograma azul", brand:"GG Platform", cat:"tenis", price:349.90, card:360.90, img:"img/tenis-gg-platform-preto-azul.jpg", light:true, origem:"Linha importada"},
    {id:"gg-all-black", name:"GG Platform all black", brand:"GG Platform", cat:"tenis", price:349.90, card:360.90, img:"img/tenis-gg-platform-all-black.jpg", light:true, origem:"Linha importada"},

    // Tênis Jordan Low. Todas as numerações. Avulso pelos Correios, frete por conta do cliente.
    // Custo: R$150 por par. Preço: R$249,90 no Pix (lucro R$99,90, margem 40%) / R$257,90 no cartão em 3x.
    {id:"jordan-low-cinza", name:"Jordan Low cinza e branco", brand:"Jordan Low", cat:"tenis", price:249.90, card:257.90, img:"img/tenis-jordan-low-cinza.jpg", light:true},
    {id:"jordan-low-preto-verniz", name:"Jordan Low preto verniz", brand:"Jordan Low", cat:"tenis", price:249.90, card:257.90, img:"img/tenis-jordan-low-preto-verniz.jpg", light:true},
    {id:"jordan-low-royal", name:"Jordan Low preto e azul royal", brand:"Jordan Low", cat:"tenis", price:249.90, card:257.90, img:"img/tenis-jordan-low-royal.jpg", light:true},
    {id:"jordan-low-marinho", name:"Jordan Low azul marinho e branco", brand:"Jordan Low", cat:"tenis", price:249.90, card:257.90, img:"img/tenis-jordan-low-marinho.jpg", light:true},

    // Tênis Mizuno Prophecy 15 (topo da linha importada). Categoria própria dentro da aba de tênis.
    // Cores normais: custo R$280 por par no lote.
    // Preço normal: R$369,90 no Pix (lucro R$89,90) / R$381,90 no cartão em 3x.
    {id:"mizuno-p15-all-black", name:"Mizuno Prophecy 15 all black", brand:"Mizuno Prophecy", cat:"tenis", price:369.90, card:381.90, img:"img/tenis-mizuno-p15-all-black.jpg", light:true},
    {id:"mizuno-p15-preto-vermelho", name:"Mizuno Prophecy 15 preto e vermelho", brand:"Mizuno Prophecy", cat:"tenis", price:369.90, card:381.90, img:"img/tenis-mizuno-p15-preto-vermelho.jpg", light:true},
    {id:"mizuno-p15-preto-dourado", name:"Mizuno Prophecy 15 preto e dourado", brand:"Mizuno Prophecy", cat:"tenis", price:369.90, card:381.90, img:"img/tenis-mizuno-p15-preto-dourado.jpg", light:true},

    // Edição especial do Prophecy 15: custo R$330 por par no lote.
    // Preço normal: R$419,90 no Pix (lucro R$89,90) / R$433,90 no cartão em 3x.
    {id:"mizuno-p15-branco-dourado", name:"Mizuno Prophecy 15 branco e dourado (edição especial)", brand:"Mizuno Prophecy", cat:"tenis", price:419.90, card:433.90, img:"img/tenis-mizuno-p15-branco-dourado.jpg", light:true},
    {id:"mizuno-p15-preto-prata", name:"Mizuno Prophecy 15 preto e prata (edição especial)", brand:"Mizuno Prophecy", cat:"tenis", price:419.90, card:433.90, img:"img/tenis-mizuno-p15-preto-prata.jpg", light:true}
];

// Calculadora de frete do site (seção "Como funciona o envio").
// O cliente digita o CEP e o site mostra uma ESTIMATIVA do frete dos Correios pra 1 par,
// saindo do Brás, em São Paulo (confirmado pelo Lucas). O valor exato é confirmado no WhatsApp.
// Valores aproximados: quando souber os valores reais, é só trocar os números aqui.
window.FRETE = {
  origem: "São Paulo (SP), Brás",
  faixas: [
    {ufs:["SP"],                          pac:24, sedex:32,  pacDias:"3 a 6",   sedexDias:"1 a 2"},
    {ufs:["PR","RJ","MG","SC"],           pac:29, sedex:48,  pacDias:"5 a 8",   sedexDias:"2 a 3"},
    {ufs:["RS","ES","MS","GO","DF"],      pac:35, sedex:62,  pacDias:"6 a 10",  sedexDias:"2 a 4"},
    {ufs:["MT","TO","BA","SE","AL"],      pac:42, sedex:78,  pacDias:"7 a 12",  sedexDias:"3 a 5"},
    {ufs:["PE","PB","RN","CE","PI","MA"], pac:48, sedex:88,  pacDias:"8 a 13",  sedexDias:"3 a 6"},
    {ufs:["PA","AP","AM","RR","AC","RO"], pac:58, sedex:105, pacDias:"10 a 16", sedexDias:"4 a 8"}
  ]
};
