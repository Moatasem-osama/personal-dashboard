const nameInput = document.getElementById("name");
const bioInput = document.getElementById("bio");
const nameWillBeUpdated = document.getElementById("nameWillBeUpdated");
const bioWillBeUpdated = document.getElementById("bioWillBeUpdated");
const submitEdition = document.getElementById("submitEdition");
const notification = document.getElementsByClassName("notification")[0];
const bioCounter = document.getElementById("bioCounter");
const reset = document.getElementById("resetTheDashboard");
const themeButton = document.getElementById("themeButton");
const themeIcon = themeButton.querySelector("i");
const skillCards = document.querySelectorAll(".card");
const certificatesCount = document.getElementById("certificatesCount");


nameInput.addEventListener("input", function(){
    nameWillBeUpdated.textContent  = nameInput.value ; 
});
bioInput.addEventListener("input", function(){
    bioWillBeUpdated.textContent  = bioInput.value ; 
});
submitEdition.addEventListener("click" , function(e){
    e.preventDefault();
    notification.style.display="block";
    setTimeout(() => {
        notification.style.display="none"
    }, 3000);
})
reset.addEventListener("click" , ()=>{
    window.location.reload();
})

bioInput.addEventListener("input", () => {

    const currentLength = bioInput.value.length;

    bioCounter.textContent = `Characters: ${currentLength} / 150`;

    if (currentLength >= 120 && currentLength < 150) {
        bioCounter.classList.add("warning");
        bioCounter.classList.remove("limit");
    } 
    else if (currentLength === 150) {
        bioCounter.classList.add("limit");
        bioCounter.classList.remove("warning");
    } 
    else {
        bioCounter.classList.remove("warning");
        bioCounter.classList.remove("limit");
    }

});


themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const darkMode = document.body.classList.contains("dark-mode");

    if (darkMode) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
    }

});
skillCards.forEach(card => {
    card.addEventListener("mouseover", (e) => {
    card.classList.add("flipped");
  });
    card.addEventListener("mouseout", (e) => {
    card.classList.remove("flipped");
  });
});

document.addEventListener("DOMContentLoaded", () => {
    let count = 0;
    const target = 30;
    const counter = setInterval(() => {
        certificatesCount.innerHTML = count + '+';
        count++;
        if (count > target) {
            clearInterval(counter);
        }

    }, 100);

});