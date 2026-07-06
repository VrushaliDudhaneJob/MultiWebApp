function showMessage(){

alert("Thank you for choosing ABC Institute!");

}

const form=document.getElementById("contactForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("name").value;

alert("Thank you "+name+"! We will contact you soon.");

form.reset();

});

}
