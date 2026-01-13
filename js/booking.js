document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');

    if (bookingForm) {
        const carSelect = document.getElementById('car-select');
        const pickupDateInput = document.getElementById('pickup-date');
        const returnDateInput = document.getElementById('return-date');
        const priceEstimateDiv = document.getElementById('price-estimate');
        const estimateAmountSpan = priceEstimateDiv.querySelector('span');

        // Set min date to today for pickup
        const today = new Date().toISOString().split('T')[0];
        pickupDateInput.min = today;

        // Function to calculate price
        const calculatePrice = () => {
            const pricePerDay = parseInt(carSelect.value);
            const pickupDate = new Date(pickupDateInput.value);
            const returnDate = new Date(returnDateInput.value);

            // Basic validation: ensure all fields are filled
            if (pickupDateInput.value && returnDateInput.value && !isNaN(pricePerDay)) {
                // Ensure return date is after pickup date
                if (returnDate > pickupDate) {
                    const timeDiff = Math.abs(returnDate - pickupDate);
                    const diffDays = Math.ceil(timeDiff / (1000 * 60 * 60 * 24)); // Convert milliseconds to days

                    const totalCost = diffDays * pricePerDay;

                    estimateAmountSpan.textContent = `$${totalCost}`;
                    priceEstimateDiv.style.display = 'block';
                } else {
                    priceEstimateDiv.style.display = 'none';
                    // Optional: reset return date or show error
                }
            } else {
                priceEstimateDiv.style.display = 'none';
            }
        };

        // Event listeners for calculation
        carSelect.addEventListener('change', calculatePrice);
        pickupDateInput.addEventListener('change', () => {
            // Update min return date when pickup changes
            returnDateInput.min = pickupDateInput.value;
            calculatePrice();
        });
        returnDateInput.addEventListener('change', calculatePrice);

        // Form Submission
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple alert for demo purposes
            const total = estimateAmountSpan.textContent;
            const carName = carSelect.options[carSelect.selectedIndex].text.split(' ($')[0]; // Extract car name

            alert(`Thank you for your booking!\n\nVehicle: ${carName}\nTotal Estimated: ${total}\n\nWe will contact you shortly to confirm details.`);
            bookingForm.reset();
            priceEstimateDiv.style.display = 'none';
        });
    }
});
