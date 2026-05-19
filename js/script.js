document.addEventListener("DOMContentLoaded", function() {
    const orderForm = document.getElementById("mammaMiaForm");
    if (!orderForm) return;

    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();
        
        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const serviceOption = document.querySelector('input[name="service"]:checked');
        const chosenMenu = document.getElementById("chosenMenu").value;
        const paymentMethod = document.getElementById("paymentMethod").value;
        const errorContainer = document.getElementById("errorContainer");
        
        // Reset Error Container
        errorContainer.style.display = "none";
        errorContainer.innerHTML = "";

        let errors = [];

        if (!serviceOption) {
            errors.push("• Please select a service option (Pick-up or Delivery).");
        }

        if (name === "") {
            errors.push("• Guest name cannot be empty.");
        }

        if (phone === "") {
            errors.push("• Contact number cannot be empty.");
        } else {
            let isNumeric = /^\d+$/.test(phone); // Menggunakan regex agar lebih bersih
            if (!isNumeric) {
                errors.push("• Contact number must contain only numbers.");
            } else if (phone.length < 10) {
                errors.push("• Contact number must be at least 10 digits long.");
            }
        }

        if (chosenMenu === "") {
            errors.push("• Please select a gastronomic selection.");
        }

        if (paymentMethod === "") {
            errors.push("• Please select a payment method.");
        }

        // Display Errors or Success
        if (errors.length > 0) {
            errorContainer.style.display = "block";
            errorContainer.innerHTML = errors.join("<br>");
            
            // Scroll ke atas form agar error terlihat
            errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            alert("Order placed successfully! Grazie!");
            orderForm.reset();
        }
    });
});