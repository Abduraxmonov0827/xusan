document.addEventListener('DOMContentLoaded', () => {
    
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const location = document.getElementById('locationInput').value;
            const job = document.getElementById('jobInput').value;
            
            if (location || job) {
                alert(`Qidirilmoqda: ${job} manzili: ${location}`);
            } else {
                alert('Iltimos, maâ€™lumot kiriting!');
            }
        });
    }

    const applyButtons = document.querySelectorAll('.apply-btn');
    applyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const jobTitle = this.parentElement.querySelector('.card-title').innerText;
            alert(`${jobTitle} lavozimiga so'rovingiz qabul qilindi!`);
            this.innerText = "Applied";
            this.classList.replace('btn-outline-primary', 'btn-success');
            this.disabled = true;
        });
    });

    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            nav.classList.add('shadow');
        } else {
            nav.classList.remove('shadow');
        }
    });

    const contactBtn = document.getElementById('contactBtn');
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            console.log("Contact bo'limiga o'tilmoqda...");
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        });
    }
});


