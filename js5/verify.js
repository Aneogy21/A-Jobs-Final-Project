let timeLeft = 30;
const timerSpan = document.getElementById("timer");
const resendLink = document.getElementById("resend");

let countdown = setInterval(() => {
    timeLeft--;
    timerSpan.textContent = timeLeft;

    if (timeLeft <= 0) {
        clearInterval(countdown);
        resendLink.textContent = "Resend Code";
        resendLink.classList.add("active");
        resendLink.removeAttribute("id"); 
    }
}, 1000);