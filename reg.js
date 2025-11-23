document.querySelector("form").addEventListener("submit", function(event) {
    const firstName = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const qualification = document.getElementById("Highest Qualification").value; // Fetch selected value from dropdown
    const skills = document.querySelectorAll('input[name="skills"]:checked'); // Fetch all checked checkboxes
    const addr = document.getElementById("Description").value.trim();
    const resume = document.getElementById("fileselect").files.length; // Validate file input

    let isValid = true;
    let errorMessage = "";
    if(!firstName && !email && !password && !gender && !qualification && !skills && !addr && !resume){
        isValid = false;
        errorMessage += "Kindly Fill all the details.\n";
    }
    else{

        if (!firstName) {
            isValid = false;
            errorMessage += "First Name is required.\n";
        }

        if (!email) {
            isValid = false;
            errorMessage += "Email is required.\n";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            isValid = false;
            errorMessage += "Please enter a valid email address.\n";
        }

        if (!password) {
            isValid = false;
            errorMessage += "Password is required.\n";
        }

        if (!gender) {
            isValid = false;
            errorMessage += "Please select a gender.\n";
        }

        if (!qualification || qualification === "") {
            isValid = false;
            errorMessage += "Please select your highest qualification.\n";
        }
    
        // Validate Skills
        if (skills.length === 0) {
            isValid = false;
            errorMessage += "Please select at least one skill.\n";
        }    

        if (!addr) {
            isValid = false;
            errorMessage += "Address is required.\n";
        }

        if (resume === 0) {
            isValid = false;
            errorMessage += "Please upload your resume.\n";
        }

        if (!isValid) {
            event.preventDefault(); // Prevent form submission
            alert(errorMessage);
        }
    }
});