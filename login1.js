document.addEventListener("DOMContentLoaded", function() {
                const form = document.querySelector(".effect");
                const subBtn = document.querySelector("#sub_btn");

                subBtn.addEventListener("click", function(event) {
                    event.preventDefault();

                    const userNameInput = document.querySelector("input[name='name']");
                    const emailInput = document.querySelector("input[name='email']");
                    const passwordInput = document.querySelector("input[name='password']");

                    if (!userNameInput || !emailInput || !passwordInput) {
                        console.error("Form elements not found");
                        return;
                    }

                    const userName = userNameInput.value.trim();
                    const email = emailInput.value.trim();
                    const password = passwordInput.value.trim();

                    let isValid = true;

                    if (!userName) {
                        alert("Please enter your User Name.");
                        isValid = false;
                    }

                    if (!email || !validateEmail(email)) {
                        alert("Please enter a valid Email ID.");
                        isValid = false;
                    }

                    if (!password || !validatePassword(password)) {
                        alert("Please enter a valid Password.");
                        isValid = false;
                    }

                    if (isValid) {
                        console.log("User Name:", userName);
                        console.log("Email ID:", email);
                        console.log("Password:", password);
                        // Form submission handled elsewhere
                        form.submit();
                    }
                });
            });

            function validateEmail(email) {
                const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                return emailRegex.test(email);
            }

            function validatePassword(password) {
                // Implement password strength validation logic here
                return password.length >= 8;
            }