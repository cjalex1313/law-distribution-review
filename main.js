const slider = document.querySelector(".slider input")
if(slider)slider.oninput=()=>document.querySelector(".diagram").style.setProperty("--packed",1-slider.value/100)
function expand() {
  const target = document.getElementById(location.hash.slice(1))
  if (target instanceof HTMLDetailsElement) target.open = true
}
window.addEventListener('hashchange', expand)
expand()
for (const a of document.querySelectorAll('.points a, .samples a, .story a')) {
  a.addEventListener('click', () => document.querySelector(a.hash).open = true)
}
for (const a of document.querySelectorAll('.locale a')) {
  a.addEventListener('click', () => a.hash = location.hash)
}
