const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle?.addEventListener("click",()=>mainNav.classList.toggle("open"));
mainNav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>mainNav.classList.remove("open")));

const searchPanel=document.getElementById("searchPanel");
document.getElementById("searchToggle")?.addEventListener("click",()=>{searchPanel.classList.toggle("open");if(searchPanel.classList.contains("open"))document.getElementById("searchInput").focus();});
document.getElementById("searchClose")?.addEventListener("click",()=>searchPanel.classList.remove("open"));

const filters=[...document.querySelectorAll(".filter")];
const cards=[...document.querySelectorAll(".product-card")];
function applyFilter(value){
  filters.forEach(b=>b.classList.toggle("active",b.dataset.filter===value));
  cards.forEach(card=>card.hidden=!(value==="All"||card.dataset.category===value));
}
filters.forEach(btn=>btn.addEventListener("click",()=>applyFilter(btn.dataset.filter)));
document.querySelectorAll("[data-filter-link]").forEach(link=>link.addEventListener("click",()=>applyFilter(link.dataset.filterLink)));

document.getElementById("searchInput")?.addEventListener("input",e=>{
  const term=e.target.value.trim().toLowerCase();
  cards.forEach(card=>card.hidden=!card.dataset.name.toLowerCase().includes(term)&&!card.dataset.category.toLowerCase().includes(term));
  filters.forEach(b=>b.classList.toggle("active",b.dataset.filter==="All"));
});

let wishCount=0;
document.querySelectorAll(".heart").forEach(btn=>btn.addEventListener("click",()=>{
  btn.classList.toggle("selected");
  btn.textContent=btn.classList.contains("selected")?"♥":"♡";
  wishCount+=btn.classList.contains("selected")?1:-1;
  document.getElementById("wishCount").textContent=wishCount;
  showToast(btn.classList.contains("selected")?"Added to wishlist":"Removed from wishlist");
}));

let cartCount=0;
document.getElementById("cartOpen")?.addEventListener("click",()=>showToast("Connect a store platform to enable checkout."));
document.getElementById("wishlistOpen")?.addEventListener("click",()=>showToast(wishCount?`${wishCount} item(s) in your wishlist`:"Your wishlist is empty"));
function showToast(message){
  const toast=document.getElementById("toast");
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove("show"),2300);
}
document.getElementById("contactForm")?.addEventListener("submit",e=>{
  e.preventDefault();
  const subject=encodeURIComponent("HANKERZ website enquiry");
  const body=encodeURIComponent(`Name: ${document.getElementById("contactName").value}\nEmail: ${document.getElementById("contactEmail").value}\n\n${document.getElementById("contactMessage").value}`);
  window.location.href=`mailto:YOUR-EMAIL@example.com?subject=${subject}&body=${body}`;
});
document.getElementById("year").textContent=new Date().getFullYear();