const items = document.querySelectorAll(".item");
let i = 0;

function showData(index){
  const item = items[index];

  document.getElementById("mainImage").src = item.querySelector("img").src;
  document.getElementById("title").innerText = item.querySelector("h3").innerText;
  document.getElementById("desc").innerText = item.querySelector("p").innerText;
}

showData(0);

setInterval(()=>{
  i++;
  if(i >= items.length) i = 0;
  showData(i);
},3000);
