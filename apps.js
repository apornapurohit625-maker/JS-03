let btn = document.getElementById("menuBtn");
let menu = document.getElementById("side-menu");

btn.addEventListener("click", function(e){
  e.stopPropagation();
  menu.classList.toggle("open");
});

document.addEventListener("click", function(e){
  if(!menu.contains(e.target) && !btn.contains(e.target)){
    menu.classList.remove("open");
  }
});