const form = document.querySelector("form");
const originalPlaceholders = {
    fname: "First Name",
    lname: "Last Name",
    email: "Email Address",
    password: "Password"
};
const fields = {
    fname: {
        input: document.querySelector(".fname"),
        emptyMessage: "First Name cannot be empty"
    },
    lname: {
        input: document.querySelector(".lname"),
        emptyMessage: "Last Name cannot be empty"
    },
    email: {
        input: document.querySelector(".email"),
        emptyMessage: "Email cannot be empty",
        invalidMessage: "Looks like this is not an email"
    },
    password: {
        input: document.querySelector(".password"),
        emptyMessage: "Password cannot be empty"
    }
};

function setError(field, message) {
    field.input.classList.add("input-error");

    let errorMessage = field.input.nextElementSibling;
    if (!errorMessage || !errorMessage.classList.contains("error-message")) {
        errorMessage = document.createElement("p");
        errorMessage.className = "error-message";
        field.input.insertAdjacentElement("afterend", errorMessage);
    }

    errorMessage.textContent = message;
}

function clearError(field) {
    field.input.classList.remove("input-error");
    const errorMessage = field.input.nextElementSibling;
    if (errorMessage && errorMessage.classList.contains("error-message")) {
        errorMessage.remove();
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setActivePlaceholders() {
    fields.fname.input.placeholder = "";
    fields.lname.input.placeholder = "";
    fields.email.input.placeholder = "name@example.com";
    fields.password.input.placeholder = "";
}

function restorePlaceholders() {
    Object.entries(fields).forEach(([name, field]) => {
        field.input.placeholder = originalPlaceholders[name];
    });
}

Object.entries(fields).forEach(([name, field]) => {
    field.input.addEventListener("input", () => {
        clearError(field);
        field.input.placeholder = originalPlaceholders[name];
    });
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    let hasError = false;

    Object.values(fields).forEach((field) => {
        const value = field.input.value.trim();
        if (!value) {
            setError(field, field.emptyMessage);
            hasError = true;
        } else if (field.input.type === "email" && !isValidEmail(value)) {
            setError(field, field.invalidMessage);
            hasError = true;
        } else {
            clearError(field);
        }
    });

    if (hasError) {
        setActivePlaceholders();
    } else {
        restorePlaceholders();
    }
});
