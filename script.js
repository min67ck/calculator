const broj1 = document.getElementById('broj1');
const broj2 = document.getElementById('broj2');
const saberi = document.getElementById('saberi');
const rezultat = document.getElementById('rezultat');

saberi.addEventListener('click', function() {
  const a = Number(broj1.value);
  const b = Number(broj2.value);
  rezultat.innerText = a + b;
});
const oduzmi = document.getElementById('oduzmi');
oduzmi.addEventListener('click', function() {
  const a = Number(broj1.value);
  const b = Number(broj2.value);
  rezultat.innerText = a - b;
});
const pomnozi = document.getElementById('pomnozi');
pomnozi.addEventListener('click', function() {
  const a = Number(broj1.value);
  const b = Number(broj2.value);
  rezultat.innerText = a * b;
});
const podeli = document.getElementById('podeli');
podeli.addEventListener('click', function() {
  const a = Number(broj1.value);
  const b = Number(broj2.value);
  rezultat.innerText = a / b;
});
