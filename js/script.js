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
        
        errorContainer.style.display = "none";
        errorContainer.innerHTML = "";

        let errors = [];

        if (name === "") {
            errors.push("Name cannot be empty.");
        }

        if (!serviceOption) {
            errors.push("Please select a service option (Pick-up or Delivery).");
        }

        if (phone === "") {
            errors.push("Phone number cannot be empty.");
        } else {
            let isNumeric = true;
            for (let i = 0; i < phone.length; i++) {
                if (phone[i] < '0' || phone[i] > '9') {
                    isNumeric = false;
                    break;
                }
            }
            if (!isNumeric) {
                errors.push("Phone number must contain only numbers.");
            }
            
            if (isNumeric && phone.length < 10) {
                errors.push("Phone number must be at least 10 digits long.");
            }
        }

        if (chosenMenu === "") {
            errors.push("Please select a menu.");
        }

        if (paymentMethod === "") {
            errors.push("Please select a payment method.");
        }

        if (errors.length > 0) {
            errorContainer.style.display = "block";
            errorContainer.innerHTML = errors.join("<br>");
        } else {
            alert("Order placed successfully! Grazie!");
            orderForm.reset();
        }
    });
});