// document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//     anchor.addEventListener('click', function (e) {
//         e.preventDefault();
//         const targetId = this.getAttribute('href');
//         if (targetId === '#') return;

//         const targetElement = document.querySelector(targetId);
//         if (targetElement) {
//             window.scrollTo({
//                 top: targetElement.offsetTop - 80,
//                 behavior: 'smooth'
//             });
//         }
//     });
// });

// window.addEventListener('scroll', function () {
//     const header = document.querySelector('.header');
//     if (window.scrollY > 100) {
//         header.style.backgroundColor = 'rgba(10, 10, 10, 0.98)';
//         header.style.padding = '15px 5%';
//     } else {
//         header.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
//         header.style.padding = '20px 5%';
//     }
// });

// document.getElementById('bookingForm').addEventListener('submit', function (e) {
//     e.preventDefault();

//     alert('Bron qilish muvaffaqiyatli yuborildi! Tez orada siz bilan aloqaga chiqamiz.');
//     this.reset();
// });

// const fadeElements = document.querySelectorAll('.fade-in');

// const fadeInOnScroll = function () {
//     fadeElements.forEach(element => {
//         const elementTop = element.getBoundingClientRect().top;
//         const elementVisible = 150;

//         if (elementTop < window.innerHeight - elementVisible) {
//             element.classList.add('visible');
//         }
//     });
// };

// window.addEventListener('scroll', fadeInOnScroll);

// fadeInOnScroll();

// const today = new Date();
// const tomorrow = new Date(today);
// tomorrow.setDate(today.getDate() + 1);

// const yyyy = tomorrow.getFullYear();
// const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
// const dd = String(tomorrow.getDate()).padStart(2, '0');

// document.getElementById('date').min = `${yyyy}-${mm}-${dd}`;




// function validateForm() {
//     const phoneInput = document.getElementById('phone');
//     const dateInput = document.getElementById('date');

//     if (phoneInput) {
//         const phoneValue = phoneInput.value;
//         const phoneRegex = /^\+998\d{9}$/;

//         if (!phoneRegex.test(phoneValue)) {
//             alert('Iltimos, to\'g\'ri telefon raqamini kiriting. Format: +998XXXXXXX (7 ta raqam)');
//             return false;
//         }
//     }

//     if (dateInput && dateInput.value) {
//         const selectedDate = new Date(dateInput.value);
//         const today = new Date();
//         const maxDate = new Date();
//         maxDate.setDate(today.getDate() + 40);

//         if (selectedDate < today) {
//             alert('Iltimos, kelajakdagi sanani tanlang.');
//             return false;
//         }

//         if (selectedDate > maxDate) {
//             alert('Iltimos, bugundan 40 kungacha bo\'lgan sanani tanlang.');
//             return false;
//         }
//     }

//     return true;
// }

// document.addEventListener('DOMContentLoaded', function () {
//     const bookingForm = document.getElementById('bookingForm');
//     if (bookingForm) {
//         bookingForm.addEventListener('submit', function (e) {
//             if (!validateForm()) {
//                 e.preventDefault();
//             }
//         });
//     }
// });



































document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

window.addEventListener('scroll', function () {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(10, 10, 10, 0.98)';
        header.style.padding = '15px 5%';
    } else {
        header.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
        header.style.padding = '20px 5%';
    }
});

// BOOKING FORM VALIDATION (9 TA RAQAM UCHUN)
function validateBookingForm() {
    const phoneInput = document.getElementById('phone');
    const dateInput = document.getElementById('date');
    const nameInput = document.getElementById('name');
    const timeSelect = document.getElementById('time');
    const guestsSelect = document.getElementById('guests');

    if (phoneInput) {
        const phoneValue = phoneInput.value;
        console.log('Telefon validatsiya:', phoneValue); // Debug
        
        // TO'G'RI TEKSHIRISH: +998XXXXXXXXX (9 ta raqam)
        if (!phoneValue.startsWith('+998')) {
            alert('Telefon raqami +998 bilan boshlanishi kerak.');
            phoneInput.focus();
            return false;
        }
        
        const numbersAfterCode = phoneValue.substring(4); // +998 dan keyingi qism
        console.log('Raqamlar:', numbersAfterCode, 'Uzunlik:', numbersAfterCode.length); // Debug
        
        // 9 TA RAQAM TEKSHIRISH
        if (numbersAfterCode.length !== 9 || !/^\d{9}$/.test(numbersAfterCode)) {
            alert('Iltimos, to\'g\'ri telefon raqamini kiriting. Format: +998XXXXXXXXX (9 ta raqam)\n\nSiz kiritgan: ' + phoneValue);
            phoneInput.focus();
            return false;
        }
    }

    if (dateInput && dateInput.value) {
        const selectedDate = new Date(dateInput.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const maxDate = new Date();
        maxDate.setDate(today.getDate() + 40);

        if (selectedDate < today) {
            alert('Iltimos, kelajakdagi sanani tanlang.');
            dateInput.focus();
            return false;
        }

        if (selectedDate > maxDate) {
            alert('Iltimos, bugundan 40 kungacha bo\'lgan sanani tanlang.');
            dateInput.focus();
            return false;
        }
    }

    if (nameInput && !nameInput.value.trim()) {
        alert('Iltimos, ismingizni kiriting.');
        nameInput.focus();
        return false;
    }

    if (timeSelect && !timeSelect.value) {
        alert('Iltimos, vaqtni tanlang.');
        timeSelect.focus();
        return false;
    }

    if (guestsSelect && !guestsSelect.value) {
        alert('Iltimos, mehmonlar sonini tanlang.');
        guestsSelect.focus();
        return false;
    }

    return true;
}

// Booking form submit uchun
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
        if (!validateBookingForm()) {
            e.preventDefault();
        } else {
            alert('Bron qilish muvaffaqiyatli yuborildi! Tez orada siz bilan aloqaga chiqamiz.');
            this.reset();
            
            // Sana cheklovlarini qayta o'rnatish
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(today.getDate() + 1);
            const maxDate = new Date(today);
            maxDate.setDate(today.getDate() + 40);

            const yyyy = tomorrow.getFullYear();
            const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
            const dd = String(tomorrow.getDate()).padStart(2, '0');
            const maxYYYY = maxDate.getFullYear();
            const maxMM = String(maxDate.getMonth() + 1).padStart(2, '0');
            const maxDD = String(maxDate.getDate()).padStart(2, '0');

            document.getElementById('date').min = `${yyyy}-${mm}-${dd}`;
            document.getElementById('date').max = `${maxYYYY}-${maxMM}-${maxDD}`;
            
            // Telefon maydonini +998 ga qaytarish
            document.getElementById('phone').value = '+998';
        }
    });
}

const fadeElements = document.querySelectorAll('.fade-in');

const fadeInOnScroll = function () {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
};

window.addEventListener('scroll', fadeInOnScroll);

fadeInOnScroll();

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);

const yyyy = tomorrow.getFullYear();
const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
const dd = String(tomorrow.getDate()).padStart(2, '0');

document.getElementById('date').min = `${yyyy}-${mm}-${dd}`;