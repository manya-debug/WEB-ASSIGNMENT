$(document).ready(function() {
    // Form validation functions
    function validateName(name) {
        return name.trim().length >= 3;
    }

    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function validatePhone(phone) {
        const phoneRegex = /^[0-9]{10}$/;
        return phoneRegex.test(phone);
    }

    function validateDate(date) {
        if (!date) return false;
        const selectedDate = new Date(date);
        const today = new Date();
        const age = today.getFullYear() - selectedDate.getFullYear();
        return age >= 15 && age <= 100;
    }

    // Real-time validation
    $('#fullName').on('blur', function() {
        const name = $(this).val();
        if (!validateName(name)) {
            $(this).addClass('error');
            $(this).next('.error-msg').text('Name must be at least 3 characters');
        } else {
            $(this).removeClass('error');
            $(this).next('.error-msg').text('');
        }
    });

    $('#email').on('blur', function() {
        const email = $(this).val();
        if (!validateEmail(email)) {
            $(this).addClass('error');
            $(this).next('.error-msg').text('Please enter a valid email address');
        } else {
            $(this).removeClass('error');
            $(this).next('.error-msg').text('');
        }
    });

    $('#phone').on('blur', function() {
        const phone = $(this).val();
        if (!validatePhone(phone)) {
            $(this).addClass('error');
            $(this).next('.error-msg').text('Phone number must be 10 digits');
        } else {
            $(this).removeClass('error');
            $(this).next('.error-msg').text('');
        }
    });

    $('#dob').on('change', function() {
        const dob = $(this).val();
        if (!validateDate(dob)) {
            $(this).addClass('error');
            $(this).next('.error-msg').text('Age must be between 15 and 100 years');
        } else {
            $(this).removeClass('error');
            $(this).next('.error-msg').text('');
        }
    });

    // Form submission with AJAX
    $('#registrationForm').on('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        $('.error').removeClass('error');
        $('.error-msg').text('');
        
        // Validate all fields
        let isValid = true;
        
        const fullName = $('#fullName').val();
        if (!validateName(fullName)) {
            $('#fullName').addClass('error').next('.error-msg').text('Name must be at least 3 characters');
            isValid = false;
        }
        
        const email = $('#email').val();
        if (!validateEmail(email)) {
            $('#email').addClass('error').next('.error-msg').text('Please enter a valid email address');
            isValid = false;
        }
        
        const phone = $('#phone').val();
        if (!validatePhone(phone)) {
            $('#phone').addClass('error').next('.error-msg').text('Phone number must be 10 digits');
            isValid = false;
        }
        
        const dob = $('#dob').val();
        if (!validateDate(dob)) {
            $('#dob').addClass('error').next('.error-msg').text('Age must be between 15 and 100 years');
            isValid = false;
        }
        
        const gender = $('input[name="gender"]:checked').val();
        if (!gender) {
            $('input[name="gender"]').first().parent().parent().next('.error-msg').text('Please select gender');
            isValid = false;
        }
        
        const course = $('#course').val();
        if (!course) {
            $('#course').addClass('error').next('.error-msg').text('Please select a course');
            isValid = false;
        }
        
        const address = $('#address').val();
        if (address.trim().length < 10) {
            $('#address').addClass('error').next('.error-msg').text('Address must be at least 10 characters');
            isValid = false;
        }
        
        const terms = $('#terms').is(':checked');
        if (!terms) {
            $('#terms').parent().next('.error-msg').text('You must agree to terms and conditions');
            isValid = false;
        }
        
        if (!isValid) {
            return false;
        }
        
        // Submit form with AJAX
        $.ajax({
            type: 'POST',
            url: 'process.php',
            data: $(this).serialize(),
            success: function(response) {
                displayResults(response);
            },
            error: function() {
                // If PHP is not available, display form data directly
                const formData = {
                    fullName: $('#fullName').val(),
                    email: $('#email').val(),
                    phone: $('#phone').val(),
                    dob: $('#dob').val(),
                    gender: $('input[name="gender"]:checked').val(),
                    course: $('#course').val(),
                    address: $('#address').val()
                };
                displayResults(JSON.stringify(formData));
            }
        });
    });
    
    function displayResults(data) {
        let formData;
        try {
            formData = JSON.parse(data);
        } catch (e) {
            // If parsing fails, create object from form values
            formData = {
                fullName: $('#fullName').val(),
                email: $('#email').val(),
                phone: $('#phone').val(),
                dob: $('#dob').val(),
                gender: $('input[name="gender"]:checked').val(),
                course: $('#course').val(),
                address: $('#address').val()
            };
        }
        
        let html = '';
        html += '<div class="data-item"><span class="data-label">Full Name:</span><span class="data-value">' + formData.fullName + '</span></div>';
        html += '<div class="data-item"><span class="data-label">Email Address:</span><span class="data-value">' + formData.email + '</span></div>';
        html += '<div class="data-item"><span class="data-label">Phone Number:</span><span class="data-value">' + formData.phone + '</span></div>';
        html += '<div class="data-item"><span class="data-label">Date of Birth:</span><span class="data-value">' + formData.dob + '</span></div>';
        html += '<div class="data-item"><span class="data-label">Gender:</span><span class="data-value">' + formData.gender + '</span></div>';
        html += '<div class="data-item"><span class="data-label">Course:</span><span class="data-value">' + formData.course + '</span></div>';
        html += '<div class="data-item"><span class="data-label">Address:</span><span class="data-value">' + formData.address + '</span></div>';
        
        $('#displayData').html(html);
        $('#formSection').fadeOut(400, function() {
            $('#resultSection').fadeIn(400);
        });
    }
    
    // Reset button handler
    $('.btn-reset').on('click', function() {
        $('.error').removeClass('error');
        $('.error-msg').text('');
    });
});