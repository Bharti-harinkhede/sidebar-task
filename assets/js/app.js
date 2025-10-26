const cl =console.log;

const sidebartoggelebtn = document.getElementById("sidebarbtn");
const sidebar  = document.getElementById("sidebar");
const  closeicon = document.getElementById("closeicon");
const backdrop = document.getElementById("backdrop");


const oneventhand = ()=>{
    sidebar.classList.toggle("active");
    backdrop.classList.toggle("active");
}


sidebartoggelebtn.addEventListener("click", oneventhand );
closeicon.addEventListener("click", oneventhand );
backdrop.addEventListener("click", oneventhand );
