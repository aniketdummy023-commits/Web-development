// Get form and all input elements
const nameForm = document.getElementById('nameForm');
const nameInput = document.getElementById('nameInput');
const mobileInput = document.getElementById('mobileInput');
const passwordInput = document.getElementById('passwordInput');
const addressInput = document.getElementById('addressInput');
const cityInput = document.getElementById('cityInput');
const hobbiesInput = document.getElementById('hobbiesInput');
const dobInput = document.getElementById('dobInput');

// Get all error and success message elements
const nameError = document.getElementById('nameError');
const nameSuccess = document.getElementById('nameSuccess');
const mobileError = document.getElementById('mobileError');
const mobileSuccess = document.getElementById('mobileSuccess');
const passwordError = document.getElementById('passwordError');
const passwordSuccess = document.getElementById('passwordSuccess');
const addressError = document.getElementById('addressError');
const addressSuccess = document.getElementById('addressSuccess');
const cityError = document.getElementById('cityError');
const citySuccess = document.getElementById('citySuccess');
const hobbiesError = document.getElementById('hobbiesError');
const hobbiesSuccess = document.getElementById('hobbiesSuccess');
const genderError = document.getElementById('genderError');
const genderSuccess = document.getElementById('genderSuccess');
const dobError = document.getElementById('dobError');
const dobSuccess = document.getElementById('dobSuccess');

// Validation Functions

// 1. Name Validation: Only alphabets, not empty, at least one space
function validateName(name) {
    const trimmedName = name.trim();

    if (trimmedName === '') {
        return { valid: false, message: 'Name cannot be empty' };
    }

    if (!trimmedName.includes(' ')) {
        return { valid: false, message: 'Please enter your full name (first and last name with a space)' };
    }

    const alphabetRegex = /^[a-zA-Z\s]+$/;
    if (!alphabetRegex.test(trimmedName)) {
        return { valid: false, message: 'Name should contain only alphabets and spaces' };
    }

    const nameParts = trimmedName.split(' ').filter(part => part.length > 0);
    if (nameParts.length < 2) {
        return { valid: false, message: 'Please enter both first and last name' };
    }

    return { valid: true, message: 'Valid name!' };
}

// 2. Mobile Number Validation: Exactly 10 digits
function validateMobile(mobile) {
    const trimmedMobile = mobile.trim();

    if (trimmedMobile === '') {
        return { valid: false, message: 'Mobile number cannot be empty' };
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(trimmedMobile)) {
        return { valid: false, message: 'Mobile number must be exactly 10 digits' };
    }

    return { valid: true, message: 'Valid mobile number!' };
}

// 3. Password Validation: Minimum 8 characters and at least one special character [@#$]
function validatePassword(password) {
    if (password === '') {
        return { valid: false, message: 'Password cannot be empty' };
    }

    if (password.length < 8) {
        return { valid: false, message: 'Password must be at least 8 characters long' };
    }

    // Check for special characters @, #, $
    const specialCharRegex = /[@#$]/;
    if (!specialCharRegex.test(password)) {
        return { valid: false, message: 'Password must contain at least one special character (@, #, $)' };
    }

    return { valid: true, message: 'Valid password!' };
}

// 4. Address Validation: Not empty
function validateAddress(address) {
    const trimmedAddress = address.trim();

    if (trimmedAddress === '') {
        return { valid: false, message: 'Address cannot be empty' };
    }

    if (trimmedAddress.length < 10) {
        return { valid: false, message: 'Please enter a complete address' };
    }

    return { valid: true, message: 'Valid address!' };
}

// 5. City Validation: Must select a city
function validateCity(city) {
    if (city === '') {
        return { valid: false, message: 'Please select a city' };
    }

    return { valid: true, message: 'Valid city!' };
}

// 6. Hobbies Validation: Optional but validate if entered
function validateHobbies(hobbies) {
    const trimmedHobbies = hobbies.trim();

    // Hobbies is optional, so empty is valid
    if (trimmedHobbies === '') {
        return { valid: true, message: '' };
    }

    return { valid: true, message: 'Valid hobbies!' };
}

// 7. Gender Validation: Must select one option
function validateGender() {
    const genderRadios = document.getElementsByName('gender');
    let selected = false;

    for (let radio of genderRadios) {
        if (radio.checked) {
            selected = true;
            break;
        }
    }

    if (!selected) {
        return { valid: false, message: 'Please select your gender' };
    }

    return { valid: true, message: 'Valid selection!' };
}

// 8. Date of Birth Validation: Age must be between 16-18 years
function validateDOB(dob) {
    if (dob === '') {
        return { valid: false, message: 'Please enter your date of birth' };
    }

    const birthDate = new Date(dob);
    const today = new Date();

    // Calculate age
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();

    // Adjust age if birthday hasn't occurred yet this year
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
    }

    if (age < 18) {
        return { valid: false, message: 'You must be at least 18 years old' };
    }

    if (age > 60) {
        return { valid: false, message: 'You must be 60 years old or younger' };
    }

    return { valid: true, message: 'Valid age!' };
}

// Helper function to update field state
function updateFieldState(input, errorElement, successElement, validation) {
    if (validation.valid) {
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.classList.remove('show');
        if (validation.message) {
            successElement.classList.add('show');
        }
    } else {
        input.classList.remove('success');
        input.classList.add('error');
        errorElement.textContent = validation.message;
        errorElement.classList.add('show');
        successElement.classList.remove('show');
    }
}

function resetFieldState(input, errorElement, successElement) {
    input.classList.remove('error', 'success');
    errorElement.classList.remove('show');
    successElement.classList.remove('show');
}

// Real-time validation event listeners

// Name field
nameInput.addEventListener('input', function () {
    if (this.value === '') {
        resetFieldState(this, nameError, nameSuccess);
        return;
    }
    const validation = validateName(this.value);
    updateFieldState(this, nameError, nameSuccess, validation);
});

// Mobile field
mobileInput.addEventListener('input', function () {
    // Only allow digits
    this.value = this.value.replace(/[^0-9]/g, '');

    if (this.value === '') {
        resetFieldState(this, mobileError, mobileSuccess);
        return;
    }
    const validation = validateMobile(this.value);
    updateFieldState(this, mobileError, mobileSuccess, validation);
});

// Password field
passwordInput.addEventListener('input', function () {
    if (this.value === '') {
        resetFieldState(this, passwordError, passwordSuccess);
        return;
    }
    const validation = validatePassword(this.value);
    updateFieldState(this, passwordError, passwordSuccess, validation);
});

// Address field
addressInput.addEventListener('input', function () {
    if (this.value === '') {
        resetFieldState(this, addressError, addressSuccess);
        return;
    }
    const validation = validateAddress(this.value);
    updateFieldState(this, addressError, addressSuccess, validation);
});

// City field
cityInput.addEventListener('change', function () {
    const validation = validateCity(this.value);
    updateFieldState(this, cityError, citySuccess, validation);
});

// Hobbies field (optional)
hobbiesInput.addEventListener('input', function () {
    const validation = validateHobbies(this.value);
    if (this.value === '') {
        resetFieldState(this, hobbiesError, hobbiesSuccess);
    } else {
        updateFieldState(this, hobbiesError, hobbiesSuccess, validation);
    }
});

// Gender radio buttons
const genderRadios = document.getElementsByName('gender');
genderRadios.forEach(radio => {
    radio.addEventListener('change', function () {
        const validation = validateGender();
        if (validation.valid) {
            genderError.classList.remove('show');
            genderSuccess.classList.add('show');
        }
    });
});

// DOB field
dobInput.addEventListener('change', function () {
    if (this.value === '') {
        resetFieldState(this, dobError, dobSuccess);
        return;
    }
    const validation = validateDOB(this.value);
    updateFieldState(this, dobError, dobSuccess, validation);
});

// Form submission
nameForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate all fields
    const nameVal = validateName(nameInput.value);
    const mobileVal = validateMobile(mobileInput.value);
    const passwordVal = validatePassword(passwordInput.value);
    const addressVal = validateAddress(addressInput.value);
    const cityVal = validateCity(cityInput.value);
    const hobbiesVal = validateHobbies(hobbiesInput.value);
    const genderVal = validateGender();
    const dobVal = validateDOB(dobInput.value);

    // Update all field states
    updateFieldState(nameInput, nameError, nameSuccess, nameVal);
    updateFieldState(mobileInput, mobileError, mobileSuccess, mobileVal);
    updateFieldState(passwordInput, passwordError, passwordSuccess, passwordVal);
    updateFieldState(addressInput, addressError, addressSuccess, addressVal);
    updateFieldState(cityInput, cityError, citySuccess, cityVal);

    if (hobbiesInput.value) {
        updateFieldState(hobbiesInput, hobbiesError, hobbiesSuccess, hobbiesVal);
    }

    if (!genderVal.valid) {
        genderError.textContent = genderVal.message;
        genderError.classList.add('show');
        genderSuccess.classList.remove('show');
    }

    updateFieldState(dobInput, dobError, dobSuccess, dobVal);

    // Check if all validations pass
    const allValid = nameVal.valid && mobileVal.valid && passwordVal.valid &&
        addressVal.valid && cityVal.valid && hobbiesVal.valid &&
        genderVal.valid && dobVal.valid;

    if (allValid) {
        // Collect form data
        const formData = {
            name: nameInput.value.trim(),
            mobile: mobileInput.value.trim(),
            password: passwordInput.value,
            address: addressInput.value.trim(),
            city: cityInput.value,
            hobbies: hobbiesInput.value.trim(),
            gender: document.querySelector('input[name="gender"]:checked').value,
            dob: dobInput.value
        };

        // Display results in the results container
        displayResults(formData);

        // Hide form and show results
        document.querySelector('.form-container').classList.add('hide');
        document.getElementById('resultsContainer').classList.add('show');

        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});

// Function to display results
function displayResults(data) {
    const resultsContent = document.getElementById('resultsContent');

    // Calculate age from DOB
    const birthDate = new Date(data.dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    // Format the date for display
    const formattedDate = new Date(data.dob).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Build the results HTML
    let html = '';
    html += createResultItem('Full Name', data.name);
    html += createResultItem('Mobile Number', data.mobile);
    html += createResultItem('Password', '••••••••' + ' (hidden for security)');
    html += createResultItem('Address', data.address);
    html += createResultItem('City', data.city);
    if (data.hobbies) {
        html += createResultItem('Hobbies', data.hobbies);
    }
    html += createResultItem('Gender', capitalizeFirst(data.gender));
    html += createResultItem('Date of Birth', formattedDate + ' (Age: ' + age + ' years)');

    resultsContent.innerHTML = html;
}

// Helper function to create a result item
function createResultItem(label, value) {
    return `
        <div class="result-item">
            <div class="result-label">${label}:</div>
            <div class="result-value">${value}</div>
        </div>
    `;
}

// Helper function to capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Function to reset the form and show it again
function resetForm() {
    // Reset the form
    nameForm.reset();

    // Reset all field states
    resetFieldState(nameInput, nameError, nameSuccess);
    resetFieldState(mobileInput, mobileError, mobileSuccess);
    resetFieldState(passwordInput, passwordError, passwordSuccess);
    resetFieldState(addressInput, addressError, addressSuccess);
    resetFieldState(cityInput, cityError, citySuccess);
    resetFieldState(hobbiesInput, hobbiesError, hobbiesSuccess);
    resetFieldState(dobInput, dobError, dobSuccess);
    genderError.classList.remove('show');
    genderSuccess.classList.remove('show');

    // Hide results and show form
    document.getElementById('resultsContainer').classList.remove('show');
    document.querySelector('.form-container').classList.remove('hide');

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
