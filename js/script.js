document.body.classList.add('loading-active');

window.addEventListener('load', function() {
    let progress = 0;
    const percentageEl = document.getElementById('loading-percentage');
    
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15); 
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            setTimeout(() => {
                document.body.classList.add('loaded');
                document.body.classList.remove('loading-active');
                
                setTimeout(() => {
                    const loader = document.getElementById('loader');
                    if(loader) loader.remove();
                }, 1200);
            }, 400);
        }
        
        if (percentageEl) {
            percentageEl.textContent = progress + '%';
        }
    }, 120);
});

window.addEventListener('scroll', function() {
    const heroBg = document.querySelector('.hero-bg');
    const heroContent = document.querySelector('.hero-content');
    const leafLeft = document.querySelector('.leaf-left');
    const leafRight = document.querySelector('.leaf-right');
    let scrollY = window.scrollY;

    if (heroBg) {
        let scaleValue = 1 + (scrollY * 0.0015);
        heroBg.style.transform = `scale(${scaleValue})`;
    }

    if (heroContent) {
        heroContent.style.transform = `translateY(${scrollY * -0.6}px)`;
        heroContent.style.opacity = 1 - (scrollY / 400);
    }

    if (leafLeft) {
        leafLeft.style.transform = `translate(${-scrollY * 0.3}px, ${-scrollY * 0.4}px) scale(${1 + scrollY * 0.0025})`;
    }

    if (leafRight) {
        leafRight.style.transform = `translate(${scrollY * 0.3}px, ${scrollY * 0.4}px) scale(${1 + scrollY * 0.0025})`;
    }
});

document.addEventListener("DOMContentLoaded", function() {
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal-up').forEach((el) => {
        observer.observe(el);
    });

    const orderForm = document.getElementById("mammaMiaForm");
    if (orderForm) {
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

            if (!serviceOption) {
                errors.push("Please select a service option (Pick-up or Delivery).");
            }

            if (name === "") {
                errors.push("Guest name cannot be empty.");
            }

            if (phone === "") {
                errors.push("Contact number cannot be empty.");
            } else {
                let isNumeric = /^\d+$/.test(phone);
                if (!isNumeric) {
                    errors.push("Contact number must contain only numbers.");
                } else if (phone.length < 10) {
                    errors.push("Contact number must be at least 10 digits long.");
                }
            }

            if (chosenMenu === "") {
                errors.push("Please select a gastronomic selection.");
            }

            if (paymentMethod === "") {
                errors.push("Please select a payment method.");
            }

            if (errors.length > 0) {
                errorContainer.style.display = "block";
                errorContainer.innerHTML = errors.join("<br>");
                errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                alert("Order placed successfully! Grazie!");
                orderForm.reset();
            }
        });
    }
});