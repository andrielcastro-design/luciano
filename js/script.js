
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const quoteForm=document.querySelector('#quoteForm');
if(quoteForm){quoteForm.addEventListener('submit',e=>{e.preventDefault();if(!quoteForm.reportValidity())return;const data=new FormData(quoteForm);const message=[
'Olá! Gostaria de solicitar um orçamento com a ADL Reformas.',
`Nome: ${data.get('nome')}`,
`Telefone: ${data.get('telefone')}`,
`Serviço: ${data.get('servico')}`,
`Local da obra: ${data.get('local')||'Não informado'}`,
`Descrição: ${data.get('descricao')||'Gostaria de conversar sobre o serviço.'}`
].join('\\n');window.open(`https://wa.me/5551995865588?text=${encodeURIComponent(message)}`,'_blank','noopener');});}

const serviceSelect=document.querySelector('#servico');
if(serviceSelect){
 const requested=new URLSearchParams(window.location.search).get('servico');
 const map={eletrica:'Serviços elétricos',hidraulica:'Serviços hidráulicos',marcenaria:'Marcenaria',pedreiro:'Alvenaria e serviços de pedreiro',pintura:'Pintura e revitalização',reformas:'Reformas e manutenção em geral'};
 if(requested&&map[requested]) serviceSelect.value=map[requested];
}
