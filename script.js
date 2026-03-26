



var btnClose = document.getElementById("close")
var nextBtn = document.getElementById("next")
var prevBtn = document.getElementById("prev")
var BoxContainer = document.getElementById("boxContiner")
var boxItem = document.getElementById("boxItem")
var images = document.querySelectorAll("#gallery img")
console.log(BoxContainer);



let imageArr = [];
for (let index = 0; index < images.length; index++) {
    imageArr.push(images[index])
}


let currentindex = 0


function show(i) {
    boxItem.style.backgroundImage = `url(${imageArr[i].src})`
}



for (let index = 0; index < imageArr.length; index++) {
    (function (index) {
        imageArr[index].addEventListener("click", () => {
            BoxContainer.style.display = "flex"
            currentindex = index
            show(currentindex)
        })
    })(index);
}


btnClose.addEventListener("click", () => {
    BoxContainer.style.display = "none"
})

nextBtn.addEventListener("click", () => {
    currentindex++
    if (currentindex === imageArr.length) {
        currentindex = 0
    }
    show(currentindex)
})

prevBtn.addEventListener("click", () => {
    currentindex--
    if (currentindex < 0) {
        currentindex = imageArr.length - 1
    }
    show(currentindex)
})


BoxContainer.addEventListener("click", function (event) {
    if (event.target === BoxContainer) {
        BoxContainer.style.display = "none"
    }
})




document.getElementById("contactForm").addEventListener("submit",
     function (e) {

    e.preventDefault();
    var name = document.getElementById("name").value.trim()
    var email = document.getElementById("email").value.trim()
    var subject = document.getElementById("subject").value.trim()
    var message = document.getElementById("message").value.trim()

    var nameError = document.getElementById("name_error")
    var emailError = document.getElementById("email_error")
    var subjectError = document.getElementById("subject_error")
    var messageError = document.getElementById("message_error")

    nameError.textContent = ("")
    emailError.textContent = ("")
    subjectError.textContent = ("")
    messageError.textContent = ("")


    var valid = true

    if (name === "") {
        nameError.textContent = "please enter your name"
        valid = false
    }
    if (name.length < 3 || name.length > 15) {
        nameError.textContent = "name must be 3-15 charcters"
        valid = false
    }

    if (email === "") {
        emailError.textContent = "please enter your email"
        valid = false
    }

    if (subject !== "" && subject.length < 3) {
        subjectError.textContent = "subject must be at least 3 charectars"
        valid = false
    }

    if (message !== "" && message.length < 5) {
        messageError.textContent = "message must be at least 5 charectars"
    }

    if (valid) {
        alert("مبروك خلصنا الاوينسايت🥳😍")
    }

})


