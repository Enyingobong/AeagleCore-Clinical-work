/**
 * EagleCore Clinical - Patient Registration Form Handler
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');

    // Field configuration for validation
    const fields = [
        {
            id: 'fullName',
            validate: (val) => val.trim().length >= 2,
            errorMsg: 'Please enter your full name (at least 2 characters)'
        },
        {
            id: 'dob',
            validate: (val) => {
                if (!val) return false;
                const dobDate = new Date(val);
                const today = new Date();
                return dobDate < today;
            },
            errorMsg: 'Please enter a valid past date of birth'
        },
        {
            id: 'gender',
            validate: (val) => val !== null && val !== '',
            errorMsg: 'Please select a gender option'
        },
        {
            id: 'email',
            validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
            errorMsg: 'Enter a valid email address (e.g., name@example.com)'
        },
        {
            id: 'phone',
            validate: (val) => {
                // Accepts formats like: 555-000-0000, (555) 000-0000, 5550000000
                const digits = val.replace(/\D/g, '');
                return digits.length >= 10 && digits.length <= 11;
            },
            errorMsg: 'Enter a valid 10-digit phone number'
        }
    ];

    /**
     * Validates an individual form group
     */
    function validateField(fieldConfig) {
        const input = document.getElementById(fieldConfig.id);
        if (!input) return true;

        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.error-message');
        const isValid = fieldConfig.validate(input.value);

        if (!isValid) {
            formGroup.classList.add('error');
            if (errorDisplay && fieldConfig.errorMsg) {
                errorDisplay.textContent = fieldConfig.errorMsg;
            }
        } else {
            formGroup.classList.remove('error');
        }

        return isValid;
    }

    /**
     * Live input event listeners for real-time feedback after interaction
     */
    fields.forEach((fieldConfig) => {
        const input = document.getElementById(fieldConfig.id);
        if (input) {
            // Clear error state while typing or making selections
            input.addEventListener('input', () => {
                const formGroup = input.parentElement;
                if (formGroup.classList.contains('error')) {
                    validateField(fieldConfig);
                }
            });

            // Validate on blur when user moves away from input
            input.addEventListener('blur', () => {
                if (input.value.trim() !== '') {
                    validateField(fieldConfig);
                }
            });
        }
    });

    /**
     * Form Submission Handler
     */
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isFormValid = true;

        // Run validation across all required fields
        fields.forEach((fieldConfig) => {
            const isValid = validateField(fieldConfig);
            if (!isValid) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Collect Form Data Object (Ready for API integration)
            const formData = new FormData(form);
            const registrationPayload = Object.fromEntries(formData.entries());

            console.log('Registration Data Submitted Successfully:', registrationPayload);

            // Hide form and display confirmation message
            form.classList.add('hidden');
            successMessage.classList.remove('hidden');

            // Optional: Scroll smooth to top of success card
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            // Focus on the first invalid field for accessibility
            const firstErrorInput = form.querySelector('.form-group.error input, .form-group.error select');
            if (firstErrorInput) {
                firstErrorInput.focus();
            }
        }
    });
});

