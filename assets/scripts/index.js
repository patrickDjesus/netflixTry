window.addEventListener("DOMContentLoaded", function() {
    document.getElementById("languageBtn").addEventListener("click", function() {
        window.location.href = "kk.html";
    });

    document.getElementById("email").addEventListener("blur", function() {
        if (this.value.trim() === "" || this.value === null) {
            this.style.borderColor = "rgb(255, 55, 55)";
            document.getElementById("email-error").style.visibility = "visible";
        }

        else if (this.value.includes("@") === false || this.value.includes(".") === false) {
            this.style.borderColor = "rgb(255, 55, 55)";
            document.getElementById("email-error").style.visibility = "visible";
            document.getElementById("temp-text").innerText = "Please enter a valid email address.";            
        }

        else {
            this.style.borderColor = "rgb(53, 255, 53)";
            document.getElementById("email-error").style.visibility = "hidden";
            
        }
    });

    const textarea = document.getElementById('email');

    textarea.addEventListener('input', () => {
    if (textarea.value.trim() !== '') {
        textarea.classList.add('filled');
    } else {
        textarea.classList.remove('filled');
    }
});

});
