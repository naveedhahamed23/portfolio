emailjs.init({
    publicKey: "kB72oN3hK9tcjX82a",
});

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.sendForm(
        "service_8ezl4ji",
        "template_d76tfus",
        this
    )
    .then(() => {

        alert("Message sent successfully!");

        form.reset();

    })
    .catch((error) => {

        console.error(error);

        alert("Failed to send message.");

    });

});