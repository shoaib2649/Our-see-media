// Replace with your Google Apps Script web app URL
// const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz-LRWsxzCNJg8zpf_NPDRbKQxyGApMis1cMvoR2I61KY3dCXor3I1Yooyu5NOe0vJSMw/exec';
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyV2xiAHH76gZ_Y1Wy0pGcIh6ki4qbBC-4HePG39K2wy2cOs3E08Op_6DDeJ_HTB_8vTg/exec';

document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    // Get form elements
    const nameInput = this.querySelector('[name="name"]');
    const emailInput = this.querySelector('[name="email"]');
    const serviceInput = this.querySelector('[name="service"]');
    const messageInput = this.querySelector('[name="message"]');
    
    // Clear previous errors
    this.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');
    this.querySelectorAll('.form-control, .form-select').forEach(el => el.classList.remove('invalid'));
    
    // Validation
    let isValid = true;
    
    if (!nameInput.value.trim()) {
        document.getElementById('nameError').style.display = 'block';
        nameInput.classList.add('invalid');
        isValid = false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
        document.getElementById('emailError').style.display = 'block';
        emailInput.classList.add('invalid');
        isValid = false;
    }
    
    if (!serviceInput.value) {
        document.getElementById('serviceError').style.display = 'block';
        serviceInput.classList.add('invalid');
        isValid = false;
    }
    
    if (!messageInput.value.trim()) {
        document.getElementById('messageError').style.display = 'block';
        messageInput.classList.add('invalid');
        isValid = false;
    }
    
    if (!isValid) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        return;
    }
    
    // Get form data
    const formData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        company: this.querySelector('[name="company"]').value.trim(),
        service: serviceInput.value,
        message: messageInput.value.trim(),
        date: new Date().toLocaleString(),
        ip: '' // IP tracking requires server-side, leave empty or remove from sheet
    };
    
    try {
        const response = await fetch(SCRIPT_URL + '?nocors=' + Date.now(), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData),
            mode: 'no-cors'
        });

        // With no-cors mode, we can't read the response, but if it didn't throw, assume success
        console.log('Response received, status:', response.status);

        // Since we can't read the response with no-cors, assume success if no error
        this.style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';

        // Reset form
        this.reset();

        // Hide success message and show form again after 5 seconds
        setTimeout(() => {
            document.getElementById('successMessage').style.display = 'none';
            this.style.display = 'block';
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 5000);

    } catch (error) {

        console.error('Error details:', {
            message: error.message,
            name: error.name,
            stack: error.stack,
            error: error
        });
        
        let errorMessage = 'Failed to send message. ';
        
        if (error.message.includes('Failed to fetch')) {
            errorMessage += 'Check your internet connection or try again later.';
        } else if (error.message.includes('CORS')) {
            errorMessage += 'CORS policy prevented the request. Check if the Google Script is properly configured.';
        } else {
            errorMessage += error.message;
        }
        
        alert(errorMessage);
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
});