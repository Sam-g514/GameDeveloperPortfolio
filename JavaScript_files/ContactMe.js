
//get the contact form
const contactForm = document.getElementById("contact-form");

//get the input fields
const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const subject = document.getElementById("subject");
const message = document.getElementById("message");

//get the error message elements
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const subjectError = document.getElementById("subject-error");
const messageError = document.getElementById("message-error");

//get the sucess message 
const successMessage = document.getElementById("form-success")

//submission function
contactForm.addEventListener("submit", function(event){

    //prevent the page from refreshing
    event.preventDefault();

    //get the values from the input fields
    let nameValue = fullName.value.trim();
    let emailValue = email.value.trim();
    let subjectValue = subject.value.trim();
    let messageValue = message.value.trim();

    //clear previous error messages 
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";

    successMessage.textContent = "";

    //track if the form it valid for submission
    let isValid = true;

    //validating name 
    if(nameValue === ""){
        nameError.textContent = "Please enter your full name.";
        isValid = false;
    }

    //validating email
    if(emailValue === ""){
        emailError.textContent = "Please enter your email address.";
        isValid = false;
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    //validating subject
    if(subjectValue === ""){
        subjectError.textContent = ("Please enter a subject.");
        isValid = false;
    }

    //validating message 
    if(messageValue === ""){
        messageError.textContent = "Please enter a message.";
        isValid = false;
    }

    //is the form entirely valid for submission
    if(isValid){
        successMessage.textContent = "Message validated successfully! Thank you for reaching out.";

        //clear the form
        contactForm.reset();
    }
});