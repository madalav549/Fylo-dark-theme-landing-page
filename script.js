const emailButton = document.getElementById("email-button");
const errorMessage = document.getElementById("error-message");


function validateEmail(emailInput,errorMessage){

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(emailInput) || emailInput === ""){
    errorMessage.style.display = "block";
  } else{
    errorMessage.style.display = "none";
  }
};

emailButton.addEventListener("click", ()=>{
  let emailInput = document.getElementById("email-input").value;
  validateEmail(emailInput,errorMessage);
});