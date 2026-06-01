// DARK MODE

const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
darkBtn.innerHTML = "☀️";
}else{
darkBtn.innerHTML = "🌙";
}

});

// MODALS

function openModal(id){
document.getElementById(id).style.display = "flex";
}

function closeModal(id){
document.getElementById(id).style.display = "none";
}

// RESERVATION FORM

const reservationForm =
document.getElementById("reservationForm");

if(reservationForm){

reservationForm.addEventListener("submit",function(e){

e.preventDefault();

alert("✅ Table Reserved Successfully!");

closeModal("reserveModal");

reservationForm.reset();

});

}

// TOP BUTTON

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY > 300){
topBtn.style.display = "block";
}else{
topBtn.style.display = "none";
}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});