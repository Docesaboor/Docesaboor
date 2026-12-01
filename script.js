/* =========================================================
   ✏️  PARA ATUALIZAR O CARDÁPIO, EDITE SÓ ESTA PARTE
   ========================================================= */
const WHATSAPP = "5531999408195";

const BOLOS = [
  { id:"trad", nome:"Bolos Redondos", sub:"Sabores tradicionais", foto:"img/bolo-tradicional.jpg", sabores:"trad",
    opcoes:[ ["15 fatias","aro 15 cm",165], ["25 fatias","aro 20 cm",220], ["40 fatias","aro 25 cm",270], ["60 fatias","aro 30 cm",375] ] },
  { id:"nobre", nome:"Bolos Redondos", sub:"Sabores nobres", foto:"img/bolo-nobre.jpg", sabores:"nobre", selo:"Valor incluso com tema",
    opcoes:[ ["15 fatias","aro 15 cm",180], ["25 fatias","aro 20 cm",250], ["40 fatias","aro 25 cm",310], ["60 fatias","aro 30 cm",430] ] },
  { id:"ret", nome:"Bolos Retangulares", sub:"Sabores tradicionais", foto:"img/hero.jpg", sabores:"trad", tema:25, selo:"Com tema + R$ 25,00",
    opcoes:[ ["8 a 10 fatias","",100], ["20 a 30 fatias","",230], ["40 a 50 fatias","",300], ["80 a 100 fatias","",530] ] },
  { id:"andar", nome:"Bolo de Andar", sub:"Para grandes celebrações", foto:"img/bolo-andar.jpg", sabores:"todos",
    opcoes:[ ["40 pessoas","",350], ["60 pessoas","",460] ] },
];

const SABORES_TRAD = ["Leite Ninho com Morango","Cocada com Mousse Branco e Abacaxi","Leite Ninho, 2 recheios de mousse de ninho","Brigadeiro Branco com Mousse e Morango","Brigadeiro Preto com Mousse de Chocolate","Napolitano (mousse de morango e mousse de ninho)","Prestígio (cocada com mousse de chocolate)","Leite Ninho com Brigadeiro Preto e Morango","Maracujá, 2 recheios de mousse","Mousse Branco e Preto com Morango","Brigadeiro com Cocada","Beijinho com Brigadeiro","Cocada com Mousse Branco e Morango","Doce de Leite com Mousse Branco Ninho","Abacaxi com Mousse e Ninho","Mousse de Limão com Mousse de Ninho","Mousse de Ninho com Mousse de Maracujá","Brigadeiro Preto com Brigadeiro de Maracujá","Mousse Branco com Ouro Branco Bombom","Abacaxi com Mousse Branco e Doce de Leite","Brigadeiro de Ninho com Mousse Branco e Morango","Meio Amargo (mousse trufado com mousse chocolate)"];

const SABORES_NOBRES = ["Trufa de Chocolate com Mousse de Ninho","Trufa de Chocolate Preto e Branco com Morango","Chocolate Branco Creme e Mousse de Chocolate","Trufa de Chocolate e Mousse Chocolate com Gotas","Laka Oreo com Mousse Branco","Chocolate Branco com Mousse Branco","Trufa de Chocolate com Mousse Branco e Morango","Trufa de Chocolate com Mousse de Maracujá"];

const DOCINHOS = [
  { id:"dtrad", nome:"Docinhos Tradicionais", foto:"img/docinhos.jpg",
    sabores:["Brigadeiro","Moranguinho","Beijinho","Paçoquinha","Brigadeiro Branco","Brigadeiro de Ninho","Cajuzinho"],
    opcoes:[ ["50 unidades","até 2 sabores",85,2], ["100 unidades","até 4 sabores",170,4] ] },
  { id:"desp", nome:"Docinhos Especiais", foto:"img/especiais.jpg",
    sabores:["Ninho com Nutella","Churros","Brigadeiro de Maracujá","Palha Italiana de Brigadeiro","Palha Italiana de Ninho","Brigadeiro de Limão","Brigadeiro com palha de Nutella e castanha","Oreo"],
    opcoes:[ ["50 unidades","",92.5,2], ["100 unidades","",185,4] ] },
  { id:"dcol", nome:"Coloridos ou com Carimbos", foto:"img/coloridos.jpg",
    sabores:["Ninho"],
    opcoes:[ ["50 unidades","sabor Ninho",87.5,1], ["100 unidades","sabor Ninho",175,1] ] },
];

const OUTRAS = [
  { nome:"Bombom de Morango", foto:"img/bombom-morango.jpg", preco:300, unidade:"o cento" },
  { nome:"Bombom de Nozes",   foto:"img/bombom-nozes.jpg",   preco:320, unidade:"o cento" },
  { nome:"Cupcake",           foto:"img/cupcake.jpg",        preco:4,   unidade:"unidade" },
  { nome:"Bem-casado",        foto:"img/bem-casado.jpg",     preco:4,   unidade:"unidade" },
];
/* ========================================================= */

const brl = v => v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const $ = id => document.getElementById(id);
const num = n => String(n).padStart(2,"0");
let carrinho = [];

$("lnkWpp").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Vim pelo cardápio digital da Doce Sabor 💕")}`;

$("listaBolos").innerHTML = BOLOS.map((b,i)=>`
  <div class="card">
    <img class="foto" src="${b.foto}" alt="${b.nome}" loading="lazy">
    <div class="corpo">
      <h3>${b.nome}</h3><div class="sub">${b.sub}</div>
      ${b.opcoes.map((o,j)=>`
        <div class="linha">
          <div class="desc">${o[0]}<small>${o[1]}</small></div>
          <div class="direita"><span class="preco">${brl(o[2])}</span>
          <button class="add" aria-label="Adicionar" onclick="escolherBolo(${i},${j})">+</button></div>
        </div>`).join("")}
      ${b.selo?`<span class="selo">${b.selo}</span>`:""}
    </div>
  </div>`).join("");

$("sabTrad").innerHTML = SABORES_TRAD.map((s,i)=>`<li><b>${num(i+1)}</b>${s}</li>`).join("");
$("sabNob").innerHTML = SABORES_NOBRES.map((s,i)=>`<li><b>${num(i+1+SABORES_TRAD.length)}</b>${s}</li>`).join("");

$("listaDocinhos").innerHTML = DOCINHOS.map((d,i)=>`
  <div class="card">
    <img class="foto" src="${d.foto}" alt="${d.nome}" loading="lazy">
    <div class="corpo">
      <h3>${d.nome}</h3>
      <ul class="lista-docinhos">${d.sabores.map(s=>`<li>${s}</li>`).join("")}</ul>
      ${d.opcoes.map((o,j)=>`
        <div class="linha">
          <div class="desc">${o[0]}<small>${o[1]}</small></div>
          <div class="direita"><span class="preco">${brl(o[2])}</span>
          <button class="add" aria-label="Adicionar" onclick="escolherDocinho(${i},${j})">+</button></div>
        </div>`).join("")}
    </div>
  </div>`).join("");

$("listaOutras").innerHTML = OUTRAS.map((o,i)=>`
  <div class="mini">
    <img src="${o.foto}" alt="${o.nome}" loading="lazy">
    <h3>${o.nome}</h3>
    <span class="preco">${brl(o.preco)}</span><small>${o.unidade}</small>
    <button class="add" aria-label="Adicionar" onclick="escolherOutra(${i})">+</button>
  </div>`).join("");

function abrir(id){ $(id).classList.add("on"); }
function fechar(id){ $(id).classList.remove("on"); }
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{ if(e.target===m) m.classList.remove("on"); }));

function opcoesSabor(tipo){
  const t = SABORES_TRAD.map((s,i)=>`<option>${num(i+1)} · ${s}</option>`).join("");
  const n = SABORES_NOBRES.map((s,i)=>`<option>${num(i+1+SABORES_TRAD.length)} · ${s}</option>`).join("");
  if(tipo==="trad") return t;
  if(tipo==="nobre") return n;
  return `<optgroup label="Tradicionais">${t}</optgroup><optgroup label="Nobres">${n}</optgroup>`;
}

function escolherBolo(i,j){
  const b = BOLOS[i], o = b.opcoes[j];
  $("escTitulo").textContent = `${b.nome} · ${o[0]}`;
  $("escCorpo").innerHTML = `
    <p>${b.sub} ${o[1]?"· "+o[1]:""} · <b>${brl(o[2])}</b></p>
    <label for="selSabor">Sabor</label>
    <select id="selSabor">${opcoesSabor(b.sabores)}</select>
    ${b.tema?`<div class="chips" style="margin-top:12px"><label><input type="checkbox" id="chkTema"> Com tema (+ ${brl(b.tema)})</label></div>`:""}`;
  $("escOk").onclick = ()=>{
    const temTema = b.tema && $("chkTema").checked;
    addItem(`${b.nome} (${b.sub}) – ${o[0]}${o[1]?" / "+o[1]:""}${temTema?" – com tema":""}\n   Sabor: ${$("selSabor").value}`, o[2]+(temTema?b.tema:0));
    fechar("mEscolha");
  };
  abrir("mEscolha");
}

function escolherDocinho(i,j){
  const d = DOCINHOS[i], o = d.opcoes[j], max = o[3];
  $("escTitulo").textContent = `${d.nome} · ${o[0]}`;
  $("escCorpo").innerHTML = `
    <p><b>${brl(o[2])}</b> · escolha até ${max} sabor${max>1?"es":""}</p>
    <div class="chips">${d.sabores.map(s=>`<label><input type="checkbox" value="${s}" class="chkSab">${s}</label>`).join("")}</div>`;
  const chks = [...document.querySelectorAll(".chkSab")];
  if(chks.length===1) chks[0].checked = true;
  chks.forEach(c=>c.addEventListener("change",()=>{
    if(chks.filter(x=>x.checked).length>max){ c.checked=false; alertaSuave(`Máximo de ${max} sabores nesse pacote.`); }
  }));
  $("escOk").onclick = ()=>{
    const sel = chks.filter(c=>c.checked).map(c=>c.value);
    if(!sel.length){ alertaSuave("Escolha pelo menos 1 sabor."); return; }
    addItem(`${d.nome} – ${o[0]}\n   Sabores: ${sel.join(", ")}`, o[2]);
    fechar("mEscolha");
  };
  abrir("mEscolha");
}

function escolherOutra(i){
  const o = OUTRAS[i], cento = o.unidade==="o cento";
  $("escTitulo").textContent = o.nome;
  $("escCorpo").innerHTML = `
    <p><b>${brl(o.preco)}</b> ${o.unidade}</p>
    <label for="qtd">${cento?"Quantidade de centos":"Quantidade de unidades"}</label>
    <input id="qtd" type="number" min="1" value="${cento?1:10}">`;
  $("escOk").onclick = ()=>{
    const q = Math.max(1,parseInt($("qtd").value)||1);
    addItem(`${o.nome} – ${cento? q*100+" unidades" : q+" unidades"}`, q*o.preco);
    fechar("mEscolha");
  };
  abrir("mEscolha");
}

function alertaSuave(msg){
  let p = $("escCorpo").querySelector(".obs.alerta");
  if(!p){ p=document.createElement("p"); p.className="obs alerta"; p.style.color="#b04a3a"; $("escCorpo").appendChild(p); }
  p.textContent = msg;
}

function addItem(texto,valor){ carrinho.push({texto,valor}); atualizar(); }
function remover(i){ carrinho.splice(i,1); atualizar(); if(!carrinho.length) fechar("mPedido"); }

function atualizar(){
  const tot = carrinho.reduce((s,x)=>s+x.valor,0);
  $("barra").classList.toggle("on", carrinho.length>0);
  $("barraTxt").textContent = `${carrinho.length} ${carrinho.length===1?"item":"itens"} · ${brl(tot)}`;
  $("itens").innerHTML = carrinho.map((x,i)=>`
    <div class="item-carrinho"><span>${x.texto.replace(/\n/g,"<br>")}<br><b>${brl(x.valor)}</b></span>
    <button onclick="remover(${i})">remover</button></div>`).join("");
  $("total").textContent = brl(tot);
}

function abrirPedido(){
  const min = new Date(); min.setDate(min.getDate()+3);
  $("data").min = min.toISOString().slice(0,10);
  abrir("mPedido");
}

function enviar(){
  const tot = carrinho.reduce((s,x)=>s+x.valor,0);
  const d = $("data").value;
  let msg = "Olá! Gostaria de fazer uma encomenda pelo cardápio digital 💕\n\n";
  carrinho.forEach((x,i)=>{ msg += `${i+1}. ${x.texto}\n   ${brl(x.valor)}\n`; });
  msg += `\n*Total estimado: ${brl(tot)}*\n`;
  if($("nome").value.trim()) msg += `\nNome: ${$("nome").value.trim()}`;
  if(d) msg += `\nData: ${d.split("-").reverse().join("/")}`;
  if($("tema").value.trim()) msg += `\nObservações: ${$("tema").value.trim()}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank");
}
