api_base_url="https://api.qrserver.com/v1/create-qr-code/?size=150x150";

const input=document.querySelector(".input-box.");

let imgBox=getELementByClass(".main");
let qrImg=getElementByID("#qrImg");

let btn=document.querySelector(".generate-btn");


function getQr(){
    qrImg.src=`${api_base_url}+&data=${input.value}`;
    imgBox.classList.add("show-img");
}

btn.addEventListener("click",()=>{
    getQr();
});
