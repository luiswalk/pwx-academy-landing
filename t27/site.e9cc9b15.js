/* Troca de março: mude FASE para 'marco' e publique. Para ver antes: ?fase=marco no endereço.
   Os textos do lançamento já estão escritos no index.html; aqui ficam só os de março. */
let FASE='lancamento';
const MARCO={
 formaturaCurta:'A formatura acontece uma vez por ano, para quem for aprovado nas 17 disciplinas.',
 pe:'Curso online de um ano. Comece quando quiser.',
 curso:'São 17 disciplinas, uma de cada vez, cada uma com o seu livro. O curso dura um ano, contado do dia em que você entra.',
 matricula:'Matrícula aberta',
 horario:'Não. As aulas são gravadas. Cada disciplina abre no prazo dela, contado da sua matrícula, e você assiste quando puder. Só os quatro encontros têm dia e hora.',
 entrar:'Quando eu posso começar?',
 entrarTexto:'Em qualquer dia do ano. A primeira disciplina abre assim que a matrícula é confirmada.',
 formatura:'A primeira turma se formou em 18 de setembro de 2026, em um curso de dois anos, e 86 alunos já têm o certificado. A formatura acontece uma vez por ano.'
};
FASE=new URLSearchParams(location.search).get('fase')||FASE;
if(FASE==='marco')document.querySelectorAll('[data-f]').forEach(e=>{if(MARCO[e.dataset.f])e.textContent=MARCO[e.dataset.f]});
const LIVROS=[
 {
  "n": 1,
  "t": "Bibliologia",
  "s": "Como a palavra de Deus chegou até nós",
  "a": "Bispa Dany Damasceno",
  "q": "Quem escreveu a Bíblia?",
  "p": [
   "Cerca de quarenta pessoas, ao longo de uns mil e quinhentos anos. E, por trás de todas elas, um só Autor.",
   "Neste livro você vai do primeiro rolo à Bíblia que está na sua mão: como Deus se revela, o que significa dizer que a Escritura é inspirada e por que estes livros, e não outros, formam o cânon.",
   "Para quem ensina, prega ou simplesmente quer confiar no que lê."
  ],
  "c": "Um livro aberto pelo sopro. Toda a Escritura é inspirada, ou seja, soprada por Deus (2 Timóteo 3.16).",
  "d": "0125"
 },
 {
  "n": 2,
  "t": "Antropologia e Doutrina da Salvação",
  "s": "Quem somos, o que se quebrou e como Deus refaz",
  "a": "Pr. Chris Leão",
  "q": "O que Deus faz com o que se quebrou?",
  "p": [
   "Ele não joga o vaso fora. Refaz.",
   "Neste livro você começa no pó da terra, passa pela queda e chega à salvação: o que é ser imagem de Deus, por que o pecado alcança a todos e como a graça nos encontra, do arrependimento à ressurreição.",
   "Para quem ensina, aconselha ou quer entender melhor a própria fé."
  ],
  "c": "Um vaso de barro quebrado e refeito, com as emendas à mostra e luz por dentro. O homem veio do pó (Gênesis 2.7), o oleiro refaz o vaso que se estragou (Jeremias 18.4) e Deus guarda o seu tesouro em vasos de barro (2 Coríntios 4.7).",
  "d": "0301"
 },
 {
  "n": 3,
  "t": "Teologia e Cultura do Reino",
  "s": "Viver os valores do céu dentro da cultura",
  "a": "Bp. Carlos Damasceno",
  "q": "O que está na massa?",
  "p": [
   "Todo dia alguma ideia entra na nossa cabeça sem pedir licença. Ela vai crescendo quieta, como o fermento.",
   "Neste livro você aprende a reconhecer as ideias que formam uma cultura, percorre a história da Igreja, da Reforma ao Brasil de hoje, e descobre o que Jesus quis dizer quando falou do Reino.",
   "Para quem quer servir a Deus em casa, na igreja, no trabalho e na cidade."
  ],
  "c": "A massa que cresce na gamela. Jesus comparou o Reino ao fermento que leveda a massa toda (Mateus 13.33).",
  "d": "0329"
 },
 {
  "n": 4,
  "t": "Doutrina de Deus",
  "s": "Quem ele é, o que ele faz e como ele se revela",
  "a": "Pr. Luis Felipe",
  "q": "Dá para conhecer a Deus?",
  "p": [
   "Por completo, não. De verdade, sim.",
   "Neste livro você vai das razões para crer que Deus existe até o mistério da Trindade: como ele é, o que ele faz, os nomes com que se apresentou e o que o Pai, o Filho e o Espírito Santo fazem por nós.",
   "Para quem ensina, prega ou quer saber melhor a quem está orando."
  ],
  "c": "A sarça que arde e não se consome. Foi ali que Deus chamou Moisés (Êxodo 3.2) e disse o seu nome: Eu Sou o que Sou (Êxodo 3.14).",
  "d": "0412"
 },
 {
  "n": 5,
  "t": "Fruto do Espírito",
  "s": "O caráter de Cristo em nós",
  "a": "",
  "q": "Um fruto só. Nove qualidades.",
  "p": [
   "Muita gente tenta ser paciente, alegre e fiel pela força da vontade, e termina cansada.",
   "Em Gálatas 5, Paulo aponta outro caminho: um caráter que o Espírito Santo planta, nutre e faz amadurecer, como fruta no pé.",
   "Neste livro você estuda cada virtude na palavra original, vê como ela aparece em Jesus e sai com uma prática para a semana."
  ],
  "c": "Uma mexirica. Um só fruto, com vários gomos, como as nove qualidades de Gálatas 5.",
  "d": "0503"
 },
 {
  "n": 6,
  "t": "História de Israel",
  "s": "Da promessa a Abraão ao Estado de hoje",
  "a": "Karla Damasceno",
  "q": "A história que segura a Bíblia",
  "p": [
   "Uma família sai de Ur sem saber para onde vai. Dela nasce um povo que atravessa o Egito, o deserto, os reis, o cativeiro e quase dois mil anos longe de casa.",
   "Neste livro você acompanha essa história do Gênesis aos nossos dias, com os nomes, os lugares e as datas que ajudam a ler a Bíblia.",
   "Para quem quer entender onde a promessa começou e por que ela alcança você."
  ],
  "c": "Doze pedras tiradas do leito do Jordão, uma para cada tribo. Israel as empilhou para que os filhos perguntassem e os pais contassem a história.",
  "d": "0517"
 },
 {
  "n": 7,
  "t": "Panorama do Pentateuco",
  "s": "Os cinco primeiros livros da Bíblia",
  "a": "Bispa Dany Damasceno",
  "q": "Onde tudo começa",
  "p": [
   "Cinco livros contam a criação, a queda, o chamado de Abraão, a saída do Egito e o caminho até a Terra Prometida.",
   "Neste livro você percorre Gênesis, Êxodo, Levítico, Números e Deuteronômio, um por um: o nome, o esboço, o propósito e o que cada um ensina sobre Deus e o Seu povo.",
   "Para quem quer ler o começo da Bíblia e entender o resto dela."
  ],
  "c": "Cinco rolos antigos de pergaminho. Pentateuco vem do grego e quer dizer cinco rolos: Gênesis, Êxodo, Levítico, Números e Deuteronômio.",
  "d": "0531"
 },
 {
  "n": 8,
  "t": "Finanças do Reino e Generosidade",
  "s": "O que o dinheiro revela sobre o coração",
  "a": "Pr. Chris Leão",
  "q": "Quem manda em quem?",
  "p": [
   "O dinheiro serve você ou você serve o dinheiro? Jesus tratou essa pergunta como assunto do coração.",
   "Neste livro você vai da troca de mercadorias ao denário, da Lei de Moisés às cartas de Paulo, e aprende a olhar para o salário, o gasto e a oferta como mordomo de Deus.",
   "Para quem quer cuidar bem do que recebeu e repartir com alegria."
  ],
  "c": "Uma medida de madeira transbordando trigo. É a boa medida de que Jesus fala: recalcada, sacudida, transbordante (Lucas 6.38).",
  "d": "0614"
 },
 {
  "n": 9,
  "t": "Doutrina de Cristo",
  "s": "Quem Ele é e o que fez por nós",
  "a": "Pr. Luis Felipe",
  "q": "Quem vocês dizem que eu sou?",
  "p": [
   "Jesus fez essa pergunta aos discípulos. Ela continua de pé.",
   "Neste livro você acompanha a resposta da igreja: os séculos de espera, as heresias dos primeiros tempos, as duas naturezas em uma só pessoa, a cruz que satisfaz a justiça de Deus e o Rei que vive e vai voltar.",
   "Para quem quer conhecer melhor aquele em quem crê."
  ],
  "c": "Uma coroa de espinhos. O Cristo humilhado na cruz é o mesmo que hoje está coroado de glória e de honra (Hebreus 2.9).",
  "d": "0719"
 },
 {
  "n": 10,
  "t": "Evangelhos Sinópticos",
  "s": "Mateus, Marcos e Lucas: três retratos do mesmo Jesus",
  "a": "Pr. Luis Felipe",
  "q": "Por que contar três vezes?",
  "p": [
   "Mateus, Marcos e Lucas contam a mesma história, às vezes com as mesmas palavras. E cada um mostra algo que os outros deixam na sombra.",
   "Neste livro você entra no mundo em que os evangelhos nasceram e caminha com cada um deles: o Rei prometido, o Servo em ação e o Salvador compassivo.",
   "Para quem lê os evangelhos há anos e para quem vai abrir o primeiro."
  ],
  "c": "Três lamparinas de barro iluminam a mesma parede. São três evangelhos e a mesma luz.",
  "d": "0802"
 },
 {
  "n": 11,
  "t": "Vivendo Meus Processos",
  "s": "O que Deus forma em nós entre a promessa e o propósito",
  "a": "Bp. Carlos Damasceno",
  "q": "Qual é o seu processo?",
  "p": [
   "Davi foi ungido rei e voltou para o pasto. José sonhou com o governo e acordou no fundo de um poço.",
   "Neste livro você passa por oito processos que formam quem serve a Deus: esperar, obedecer, ser ensinado, manter o foco, superar a dor, resistir à perda, perdoar e decidir.",
   "Para quem recebeu uma promessa e ainda está no meio do caminho."
  ],
  "c": "Um broto rompe a terra seca dentro do vaso. O grão que morre é o que dá fruto (João 12.24).",
  "d": "0816"
 },
 {
  "n": 12,
  "t": "Panorama do Novo Testamento",
  "s": "Vinte e sete livros, uma só boa notícia",
  "a": "Bispa Dany Damasceno",
  "q": "E se a carta fosse para você?",
  "p": [
   "Paulo escreveu preso. Pedro escreveu a gente perseguida. João escreveu a uma igreja dividida. Eram cartas de verdade, para problemas de verdade.",
   "Neste livro você conhece o mundo em que o Novo Testamento nasceu, passa por Atos e por cada grupo de cartas e segue quatro temas que unem tudo: o Reino, a salvação, a Igreja e o Espírito Santo.",
   "Para quem quer ler cada livro no seu lugar e ouvir a mesma voz em todos."
  ],
  "c": "Um maço de cartas de papiro, dobradas, amarradas com barbante e lacradas. Dos 27 livros do Novo Testamento, 21 são cartas, escritas para igrejas e pessoas de verdade.",
  "d": "0830"
 },
 {
  "n": 13,
  "t": "Teologia Joanina",
  "s": "O Verbo, a vida e o amor nos escritos de João",
  "a": "Pr. Chris Leão",
  "q": "Crer, permanecer e viver.",
  "p": [
   "João viu, ouviu e tocou. Depois escreveu para que você creia.",
   "Neste livro você percorre o Evangelho e as três cartas: o Verbo que se fez carne, os sete sinais, a luz que vence as trevas, o Espírito que habita em nós e o amor que prova a fé.",
   "Para quem quer conhecer Jesus pelos olhos de quem andou com Ele."
  ],
  "c": "Um ramo de videira com seus cachos. Quem permanece em Cristo dá muito fruto (João 15.5).",
  "d": "0913"
 },
 {
  "n": 14,
  "t": "Disciplinas Espirituais",
  "s": "Jejum, votos e oração na vida com Deus",
  "a": "Bp. Carlos Damasceno",
  "q": "A água está lá. Quem desce o balde?",
  "p": [
   "A vida com Deus não cresce por acidente.",
   "Neste livro você estuda três práticas que atravessam a Bíblia inteira: o jejum, que mostra do que dependemos; o voto, que firma a vontade; e a oração, que nos põe diante do Pai. O que cada uma é, o que não é e como começar.",
   "Para quem quer sair do impulso e chegar à constância."
  ],
  "c": "Um balde de madeira que sobe do poço, pingando água. A água está lá no fundo; a corda e o balde são o caminho até ela. As disciplinas não fabricam a graça. Elas nos levam até a fonte.",
  "d": "0927"
 },
 {
  "n": 15,
  "t": "Doutrina do Espírito Santo",
  "s": "Quem ele é e o que ele faz em nós",
  "a": "Pr. Luis Felipe",
  "q": "Quem é o Espírito Santo?",
  "p": [
   "Ele fala, ensina, consola e pode ser entristecido. Quem mora em você é uma pessoa, e essa pessoa é Deus.",
   "Neste livro você acompanha o Espírito desde as águas de Gênesis até a vida da Igreja: quem ele é, como agiu em Israel e em Jesus, o que faz em quem crê e para que concede poder e dons.",
   "Para quem quer servir com poder, com os pés na Palavra e com reverência."
  ],
  "c": "Uma pomba branca em voo. No batismo de Jesus, o Espírito de Deus desceu como pomba (Mateus 3.16).",
  "d": "1018"
 },
 {
  "n": 16,
  "t": "Dá Para Ser Leve",
  "s": "Servir a Deus com alegria, sem carregar o que ele não pediu",
  "a": "Bispa Dany Damasceno",
  "q": "Quem cuida de quem cuida?",
  "p": [
   "Agenda cheia, cobrança, comparação, vontade de agradar a todos. Muita gente serve a Deus com a alma cansada.",
   "Este livro é uma conversa de pastor para pastor. Fala de simplicidade, de limites, de amizades que curam, de gratidão e de silêncio, com um passo prático em cada seção.",
   "Para quem ama o chamado e quer chegar ao fim dele com alegria."
  ],
  "c": "Uma pena branca que pousa. Jesus não promete uma vida sem carga, e sim um fardo leve (Mateus 11.30).",
  "d": "1101"
 },
 {
  "n": 17,
  "t": "Doutrina das Últimas Coisas",
  "s": "O que Jesus ensinou aos discípulos sobre o fim",
  "a": "Luiz Henrique Schmitt",
  "q": "E se o fim for uma boa notícia?",
  "p": [
   "Muita gente aprendeu a pensar no fim dos tempos com medo. Jesus falou dele a discípulos que precisavam de coragem para trabalhar.",
   "Neste livro você abre o sermão do Monte das Oliveiras versículo por versículo, compara as visões sobre o milênio e conhece a escatologia apostólica, a posição ensinada nesta disciplina.",
   "Para quem quer trocar o susto pela Escritura e esperar o Rei com as mãos na obra."
  ],
  "c": "Um chifre de carneiro, o shofar. O Senhor descerá do céu ao som da trombeta de Deus (1 Tessalonicenses 4.16; 1 Coríntios 15.52).",
  "d": "1115"
 }
];
const $=(s,r=document)=>r.querySelector(s),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,emPe=matchMedia('(max-width:860px) and (max-aspect-ratio:1/1)');let cel=emPe.matches?'-cel':'';
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],nn=n=>String(n).padStart(2,'0');
/* aula: uma pergunta de cada professor, com a resposta tirada da própria aula */
const AULAS=[
 {k:'luis',n:'Pr. Luis Felipe',c:'o Pr. Luis Felipe',d:'Doutrina do Espírito Santo',q:'Quando o Espírito Santo aparece na Bíblia pela primeira vez?',o:['No Pentecostes','No batismo de Jesus','Na criação'],r:2,f:'O Espírito de Deus se movia sobre a face das águas. Gênesis 1.2',
  l:[[0,1.4,'A história da Redenção'],[1.4,2.95,'não começa em Atos 2.'],[2.95,5.3,'O Pentecostes inaugura uma nova economia'],[5.3,6.29,'de manifestação,'],[6.29,7.71,'mas não apresenta um novo Espírito.'],[7.71,10,'Aquele que desce com poder sobre a igreja'],[10,99,'é o mesmo que pairava sobre as águas no princípio.']]},
 {k:'dany',n:'Bispa Dany Damasceno',c:'a Bispa Dany',d:'Bibliologia',q:'Quem decidiu quais livros entrariam na Bíblia?',o:['Um imperador','Um concílio','A comunidade de fé'],r:2,f:'Os livros foram reconhecidos, e não inventados.',
  l:[[0,2.19,'A resposta é que a comunidade de fé,'],[2.19,3.63,'ao longo dos séculos,'],[3.63,5.13,'sob o guia do Espírito Santo,'],[5.13,7.17,'foi reconhecendo, e não inventando,'],[7.17,9.27,'quais escritos possuíam a marca'],[9.27,99,'da inspiração divina.']]},
 {k:'carlos',n:'Bp. Carlos Damasceno',c:'o Bp. Carlos',d:'Teologia e Cultura do Reino',q:'O Reino de Deus é a igreja?',o:['Sim, é a mesma coisa','É mais do que a igreja'],r:1,f:'O Reino de Deus é maior do que a igreja.',
  l:[[0,1.15,'O Reino de Deus é a igreja?'],[1.15,2.25,'Ei, meu Deus do céu!'],[2.25,4.61,'O Reino de Deus é muito mais do que a igreja.'],[4.61,99,'O Reino de Deus é muito mais complexo.']]},
 {k:'chris',n:'Pr. Chris Leão',c:'o Pr. Chris',d:'Finanças do Reino e Generosidade',q:'O dinheiro é bom ou ruim?',o:['Bom','Ruim','Nenhum dos dois'],r:2,f:'O dinheiro serve, e não manda.',
  l:[[0.01,3.17,'O dinheiro não é moralmente bom ou ruim.'],[3.17,4.12,'Ele é uma ferramenta.'],[4.12,5.82,'Ele existe para ser uma ferramenta'],[5.82,99,'para mim e para você.']]},
 {k:'karla',n:'Karla Damasceno',c:'a professora Karla',d:'História de Israel',q:'A história de Israel termina no Antigo Testamento?',o:['Termina','Continua no Novo'],r:1,f:'Ela atravessa a Bíblia inteira.',
  l:[[0,2.8,'Muitas pessoas acham e acreditam que a história de Israel'],[2.8,5.63,'vai ser tratada apenas no Antigo Testamento.'],[5.63,6.46,'Esse é o engano.'],[6.46,8.53,'A história de Israel também vai ser tratada'],[8.53,99,'no Novo Testamento.']]},
 {k:'schmitt',n:'Luiz Henrique Schmitt',c:'o professor Schmitt',d:'Doutrina das Últimas Coisas',q:'O que o estudo do fim dos tempos deve trazer?',o:['Medo','Curiosidade','Liberdade'],r:2,f:'Quem entende o fim espera sem medo.',
  l:[[0.01,2.13,'Uma visão correta sobre o final dos tempos'],[2.13,3.96,'é uma espécie de libertação.'],[3.96,5.46,'Para muitos, é uma libertação'],[5.46,6.71,'de medos,'],[6.71,8.59,'que fará com que a gente tenha'],[8.59,99,'uma paixão renovada pelo que Jesus fez.']]}];
/* bispos primeiro, por decisão do Luis (31/12) */
const ORDEM=['carlos','dany','luis','chris','karla','schmitt'];AULAS.sort((a,b)=>ORDEM.indexOf(a.k)-ORDEM.indexOf(b.k));
const sec=$('#aula'),esp=$('#espera'),res=$('#resposta'),est=e=>sec.dataset.e=e,vistas=new Set();let at=0;
const src=(k,e='')=>`/t27/v/${k}${e}${cel}.mp4`;
$('#turma').innerHTML=AULAS.map((a,i)=>`<button type="button" data-i="${i}" aria-label="Pergunta com ${a.c}"><img src="/t27/img/r-${a.k}.webp" alt="" width="160" height="160"></button>`).join('');
const rostos=[...document.querySelectorAll('#turma button')];
function abrir(i,foco){
  at=i;vez++;clearTimeout(lento);sec.classList.remove('tocando');const a=AULAS[i];res.pause();est('pergunta');esp.poster=`/t27/img/p-${a.k}${cel}.webp`;esp.src=src(a.k,'-e');if(!calmo)esp.play().catch(()=>{});
  res.src=src(a.k);res.preload='auto';res.setAttribute('aria-label','Trecho de aula com '+a.c);
  $('#quem').textContent=a.n;$('#q').textContent=a.q;$('#ops').innerHTML=a.o.map((o,n)=>`<button type="button" data-n="${n}">${o}</button>`).join('');
  rostos.forEach((r,n)=>{r.setAttribute('aria-pressed',n===i);r.classList.toggle('feita',vistas.has(n))});
  if(foco)$('#q').focus({preventScroll:true});
}
/* a imagem do professor fica na tela até a resposta começar de fato; quem pula antes disso não deixa vídeo rodando atrás */
let vez=0,lento;
function tocar(t){
  const v=++vez,vale=()=>v===vez&&sec.dataset.e==='toca';$('#aviso').textContent=t;$('#leg').textContent='';est('toca');res.currentTime=0;res.muted=false;
  clearTimeout(lento);lento=setTimeout(()=>{if(vale()&&!sec.classList.contains('tocando'))$('#leg').textContent='Carregando a aula'},1200);
  res.play().catch(e=>{if(!vale())return;if(e.name==='NotAllowedError'){res.muted=true;res.play().catch(()=>{if(vale())acabar()})}else if(e.name!=='AbortError')acabar()});
}
res.addEventListener('playing',()=>{if(sec.dataset.e!=='toca'){res.pause();return}clearTimeout(lento);$('#leg').textContent='';sec.classList.add('tocando');esp.pause()});
$('#ops').addEventListener('click',e=>{const b=e.target.closest('button');if(b)tocar(+b.dataset.n===AULAS[at].r?'Isso mesmo. Veja por quê.':'Não é bem assim. Veja.')});
$('#turma').addEventListener('click',e=>{const b=e.target.closest('button');if(b)abrir(+b.dataset.i,true)});
res.addEventListener('timeupdate',()=>{if(sec.dataset.e!=='toca'||!sec.classList.contains('tocando'))return;const l=AULAS[at].l.find(([x,y])=>res.currentTime>=x&&res.currentTime<y);$('#leg').textContent=l?l[2]:''});
/* girou o aparelho ou mudou a janela: troca o corte do vídeo e continua do mesmo ponto */
let giro=0,ponto=null;
emPe.addEventListener('change',()=>{
  cel=emPe.matches?'-cel':'';const g=++giro,a=AULAS[at],e=sec.dataset.e;if(ponto===null)ponto=res.currentTime;
  sec.classList.remove('tocando');esp.poster=`/t27/img/p-${a.k}${cel}.webp`;esp.src=src(a.k,'-e');if(e==='pergunta'&&!calmo)esp.play().catch(()=>{});
  res.src=src(a.k);res.preload='auto';
  if(e==='pergunta'){ponto=null;return}
  const volta=()=>{if(g!==giro)return;const p=ponto;ponto=null;if(sec.dataset.e==='pergunta')return;res.currentTime=p;if(sec.dataset.e==='toca')res.play().catch(x=>{if(x.name!=='AbortError')acabar()});else res.addEventListener('seeked',()=>{if(g===giro&&sec.dataset.e==='fim')sec.classList.add('tocando')},{once:true})};
  res.addEventListener('loadedmetadata',volta,{once:true});
});
const seguinte=()=>{for(let n=1;n<=AULAS.length;n++){const i=(at+n)%AULAS.length;if(!vistas.has(i))return i}return -1};
function acabar(semFoco){
  if(sec.dataset.e!=='toca')return;vez++;clearTimeout(lento);res.pause();vistas.add(at);rostos[at].classList.add('feita');const a=AULAS[at],s=seguinte();
  $('#fecho').textContent=a.f;$('#fim').textContent=s<0?'Foram seis perguntas. O curso tem um ano delas.':`Isso é um pedaço da aula de ${a.d}.`;
  const p=$('#prox');p.hidden=s<0;$('.depois a').classList.toggle('vaz',s>=0);if(s>=0){p.textContent='Mais uma, com '+AULAS[s].c;p.dataset.i=s}
  est('fim');if(semFoco!==true)(s<0?$('.depois a'):p).focus({preventScroll:true});
}
res.addEventListener('ended',acabar);$('#pular').addEventListener('click',acabar);
$('#prox').addEventListener('click',e=>abrir(+e.currentTarget.dataset.i,true));$('#denovo').addEventListener('click',()=>tocar(''));
new IntersectionObserver(e=>{if(!e[0].isIntersecting){if(sec.dataset.e==='toca')acabar(true);esp.pause()}else if(sec.dataset.e==='pergunta'&&!calmo)esp.play().catch(()=>{})},{threshold:.2}).observe(sec);
abrir(0);
/* livros em três colunas sem fim: correm com a rolagem e devagar com o tempo, então todos os 17 passam pela tela */
const ord=[[1,4,9,14,11,17],[8,2,5,16,10,7],[15,12,3,13,6]],mural=$('#cols');
const livroBt=(n,copia)=>`<button type="button" data-n="${n}" ${copia?'tabindex="-1" aria-hidden="true"':`aria-label="${LIVROS[n-1].t}: ver a pergunta"`}><img src="/t27/img/capa-${nn(n)}${cel}.webp" width="640" height="904" loading="lazy" alt=""></button>`;
mural.innerHTML=ord.map(c=>`<div class="col">${[1,0,1].map(k=>c.map(n=>livroBt(n,k)).join('')).join('')}</div>`).join('');
const cols=[...document.querySelectorAll('.col')],extra=[0,0,0];ultimo=[0,0,0];let antes=0,anda=0,parado=false,fixo=null;
const volta=c=>(c.offsetHeight+14)/3;
function correr(ms){
  const r=$('#curso').getBoundingClientRect(),v=innerHeight,dt=Math.min(64,ms-antes);antes=ms;
  if(r.top<v&&r.bottom>0){if(!parado&&!calmo)anda+=dt*.02;const p=(v-r.top)/(v+r.height);
    cols.forEach((c,i)=>{const h=volta(c),y=fixo&&fixo.i===i?fixo.y:(i%2?-1:1)*((calmo?0:p*h*(i%2?(cel?2.6:2.1):1.5))+anda)+extra[i];ultimo[i]=y;c.style.transform=`translateY(${-(fixo&&fixo.i===i?y:((y%h)+h)%h)}px)`})}
  if(!calmo)requestAnimationFrame(correr)}
requestAnimationFrame(correr);
mural.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')parado=true});mural.addEventListener('pointerleave',()=>parado=false);
/* quem anda pelo teclado sempre vê o livro em foco */
mural.addEventListener('focusin',e=>{const b=e.target.closest('button');if(!b||!b.matches(':focus-visible'))return;solta();parado=true;const c=b.parentElement,i=cols.indexOf(c);fixo={i,y:b.offsetTop-(mural.clientHeight-b.offsetHeight)/2,de:ultimo[i]};requestAnimationFrame(()=>{$('#curso').scrollIntoView({block:'center',behavior:'instant'});if(calmo)correr(0)})});
function solta(){if(fixo){extra[fixo.i]+=fixo.y-fixo.de;fixo=null}parado=false}
mural.addEventListener('focusout',solta);
const dlg=$('#livro'),todos=$('#todos');
function abrirLivro(n){const l=LIVROS[n-1],d=+l.d.slice(2);dlg.innerHTML=`<button class="x" type="button" aria-label="Fechar">×</button><div class="fi"><img src="/t27/img/capa-${nn(l.n)}.webp" alt="Capa do livro ${l.t}"><div><h3 id="lt">${l.q}</h3>${l.p.map(p=>`<p>${p}</p>`).join('')}<p class="d">${l.t}. ${l.a?'Aulas com '+l.a+'.':'Disciplina só de leitura.'} ${FASE==='marco'?'':`Abre em ${d===1?'1º':d} de ${MES[+l.d.slice(0,2)-1]}.`}</p></div></div>`;dlg.showModal();dlg.scrollTop=0}
mural.addEventListener('click',e=>{const b=e.target.closest('button');if(b)abrirLivro(+b.dataset.n)});
$('#ver17').addEventListener('click',()=>{if(!todos.childElementCount)todos.innerHTML='<button class="x" type="button" aria-label="Fechar">×</button><h3>Os 17 livros, na ordem do curso</h3><div class="estante">'+LIVROS.map((l,i)=>`<button type="button" data-n="${i+1}"><img src="/t27/img/capa-${nn(i+1)}-cel.webp" width="640" height="904" loading="lazy" alt=""><span>${l.t}</span></button>`).join('')+'</div>';todos.showModal();todos.scrollTop=0});
todos.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b)abrirLivro(+b.dataset.n);else if(e.target===todos||e.target.closest('.x'))todos.close()});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.x'))dlg.close()});
/* professores */
const P=[
['carlos','carlos','Teólogo e advogado','Fundador da Power Church e autor de sete livros. Pós-graduado em Teologia Bíblica e Sistemática pelo Mackenzie, com MBA em Gestão Estratégica de Negócios e extensão em empreendedorismo no Babson College, nos Estados Unidos.'],
['dany','dany','Pedagoga e escritora','Fundadora da Power Church. Pós-graduada em Teologia Sistemática pelo Mackenzie e especialista em Psicopedagogia, Neuropsicologia e Docência do Ensino Superior. Tem MBA em Gestão Estratégica de Negócios pelo IBMEC.'],
['luis','luis','Mestre em Teologia','Coordenador do curso, responsável pelos livros das disciplinas. Mestre em Teologia pela FABAPAR e especialista em Teologia Sistemática pelo Mackenzie. Também é engenheiro, com MBA em Engenharia da Qualidade.'],
['chris','chris','Teólogo','Pós-graduação em Teologia Bíblica e Sistemática pelo Mackenzie e MBA em Inovação e Liderança pela PUC-RS. É bacharel em Direito pela Dom Helder Câmara.'],
['q-karla','karla','Especialista em hebraico bíblico','Especialista também em história de Israel. Ensina há mais de 18 anos e já fez mais de 120 viagens de estudo ao país.'],
['q-schmitt','schmitt','Pastor e teólogo','Fundador da Escola de Ensino e Treinamento Profético e autor de Escatologia Apostólica. Antes, atuou por 26 anos como consultor industrial.']];
$('#rail').innerHTML=P.map(([im,k,cargo,c])=>{const i=AULAS.findIndex(a=>a.k===k),a=AULAS[i],d=LIVROS.filter(l=>l.a===a.n).map(l=>l.t);return`<article><button type="button" data-i="${i}" aria-label="Responder à pergunta com ${a.c}"><img src="/t27/img/${im}.webp" loading="lazy" alt="${a.n}"><span>${a.q}</span></button><h3>${a.n}</h3><p class="cargo">${cargo}</p><p>${c}</p><p class="ens"><b>Ensina</b> ${d.join(', ')}</p></article>`}).join('');
$('#rail').addEventListener('click',e=>{const b=e.target.closest('button');if(b){abrir(+b.dataset.i,true);sec.scrollIntoView({behavior:calmo?'auto':'smooth'})}});
/* preço */
document.querySelectorAll('.chave button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.chave button').forEach(x=>x.setAttribute('aria-pressed',x===b));const m=b.dataset.p==='m';$('#valor').innerHTML=m?'<small>12x de</small>R$ 247':'<small>À vista</small>R$ 2.497';$('#valor').style.fontSize=m?'':'clamp(70px,15.5vw,244px)';$('#total').textContent=m?'Total de R$ 2.964, no Pix, boleto ou cartão.':'Você economiza R$ 467.'}));
/* depoimentos no celular: bolinhas mostram quantos são e onde a pessoa está */
const vz=$('.vozes'),fg=[...vz.children];$('#bolas').innerHTML=fg.map(()=>'<i></i>').join('');const bl6=[...$('#bolas').children];
const marca=()=>{const x=vz.scrollLeft,fim=x+vz.clientWidth>=vz.scrollWidth-4,n=fim&&x>0?fg.length-1:fg.reduce((m,f,i)=>Math.abs(f.offsetLeft-fg[0].offsetLeft-x)<Math.abs(fg[m].offsetLeft-fg[0].offsetLeft-x)?i:m,0);bl6.forEach((b,i)=>b.classList.toggle('on',i===n))};
vz.addEventListener('scroll',marca,{passive:true});marca();
/* quem chega por um link para uma parte da página para nela, mesmo com as imagens ainda entrando */
if(location.hash){const ir=()=>{const e=document.querySelector(location.hash);if(e)e.scrollIntoView({behavior:'instant'})};addEventListener('load',()=>{ir();setTimeout(ir,700)})}
