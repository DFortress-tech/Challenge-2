# Frontend Mentor - Intro component with sign up form solution

This is a solution to the [Intro component with sign up form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/intro-component-with-signup-form-5cf91bd49edda32581d28fd1). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Receive an error message when the `form` is submitted if:
  - Any `input` field is empty. The message for this error should say *"[Field Name] cannot be empty"*
  - The email address is not formatted correctly (i.e. a correct email address should have this structure: `name@host.tld`). The message for this error should say *"Looks like this is not an email"*

### Screenshot

![My Result Preview](image.png)

### Links

- Solution URL: [https://dfortress-tech.github.io/Challenge-2/](https://dfortress-tech.github.io/Challenge-2/)
- Live Site URL: [https://dfortress-tech.github.io/Challenge-2/](https://dfortress-tech.github.io/Challenge-2/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- JavaScript functions


### What I learned

- **HTML:** Structuring the page with clear sections and a `novalidate` form made it possible to control validation with JavaScript while still using `required` inputs for meaningful field semantics.
- **CSS:** Flexbox, custom properties, responsive breakpoints, and background images can create a two-column desktop layout that collapses cleanly for smaller screens. Dedicated error classes and media queries also support consistent validation and viewport-specific styling.
- **JavaScript:** A field configuration object can centralize input references and messages, while `submit` and `input` event handlers can validate trimmed values, display dynamic error messages, clear errors, and update placeholders without reloading the page.

```html
<div>
    <div class="container">
      <div class="description-section">
        <h1>Learn to code by watching others</h1>
        <p>See how experienced developers solve problems in real-time. Watching scripted tutorials is great, 
        but understanding how developers think is invaluable.
        </p>
      </div>

      <div class="form-section">
        <div class="promo">
          <p><strong>Try it free 7 days</strong> then $20/mo. thereafter</p>
        </div>

        <div>
          <form novalidate>
            <input type="text" class="fname" placeholder="First Name" required autofocus>
            <input type="text" class="lname" placeholder="Last Name" required>
            <input type="email" class="email" placeholder="Email Address" required>
            <input type="password" class="password" placeholder="Password" required>

            <button>CLAIM YOUR FREE TRIAL</button>
            <p class="terms">By clicking the button, you are agreeing to our <span>Terms and Services</span></p>
          </form>
        </div>
      </div>
    </div>

    <footer class="attribution">
      Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>. Coded by <a href="#">Victor Oguejiofor</a>
    </footer>
  </div>
```
```css
body {
    min-height: 100vh;
    margin: 0;
    font-family: 'Poppins', sans-serif;
    font-size: 16px;
    background-color: var(--red);
    background-image: url("../images/bg-intro-desktop.png");
    background-size: cover;
    background-position: center;
}
```
```js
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
```

## Author

- Frontend Mentor - [@DFortress-tech](https://www.frontendmentor.io/profile/DFortress-tech)
- Twitter - [@VictorOguejiof4](https://www.twitter.com/VictorOguejiof4)
