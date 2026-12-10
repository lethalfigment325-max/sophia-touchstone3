const petDescriptions = {
    Dog: "Dogs are loyal companions and great family pets.",
    Cat: "Cats are independent and make wonderful indoor pets.",
    "Small Animal": "Small animals are great for smaller homes and apartments."
};

function displayPetInfo() {

    const selection =
        document.getElementById("petSelect").value;

    const result =
        document.getElementById("petResult");

    if (selection) {

        result.textContent =
            petDescriptions[selection];
    }
}

function savePreference() {

    const selection =
        document.getElementById("petSelect").value;

    localStorage.setItem(
        "favoritePet",
        selection
    );
}

function loadPreference() {

    const savedPet =
        localStorage.getItem(
            "favoritePet"
        );

    if (savedPet) {

        document.getElementById(
            "petSelect"
        ).value = savedPet;

        document.getElementById(
            "petResult"
        ).textContent =
            petDescriptions[savedPet];
    }
}

document
.getElementById("petSelect")
.addEventListener(
    "change",
    displayPetInfo
);

document
.getElementById("saveChoiceBtn")
.addEventListener(
    "click",
    savePreference
);

loadPreference();document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (event) {

        let valid = true;

        const name =
            document.getElementById("name");

        const email =
            document.getElementById("email");

        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";

        if (name.value.trim() === "") {

            document.getElementById("nameError").textContent =
                "Name is required.";

            valid = false;
        }

        if (
            !email.value.includes("@") ||
            !email.value.includes(".")
        ) {

            document.getElementById("emailError").textContent =
                "Please enter a valid email address.";

            valid = false;
        }

        if (!valid) {
            event.preventDefault();
        }
    });
});