// Smooth scroll animation for skill bars
document.addEventListener('DOMContentLoaded', function() {
    // Animate skill bars on scroll
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillProgress = entry.target.querySelector('.skill-progress');
                if (skillProgress) {
                    const width = skillProgress.style.width;
                    skillProgress.style.width = '0%';
                    setTimeout(() => {
                        skillProgress.style.width = width;
                    }, 100);
                }
            }
        });
    }, observerOptions);

    // Observe all skill items
    document.querySelectorAll('.skill-item').forEach(item => {
        observer.observe(item);
    });

    // Add fade-in animation to sections
    const sections = document.querySelectorAll('.section');
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });
});

// Function to update profile image
function updateProfileImage(imageUrl) {
    const img = document.getElementById('profile-img');
    if (img) {
        img.src = imageUrl;
    }
}

// Function to update personal information
function updatePersonalInfo(data) {
    if (data.name) document.getElementById('name').textContent = data.name;
    if (data.title) document.getElementById('title').textContent = data.title;
    if (data.email) document.getElementById('email').textContent = data.email;
    if (data.phone) document.getElementById('phone').textContent = data.phone;
    if (data.location) document.getElementById('location').textContent = data.location;
    if (data.about) document.getElementById('about-text').textContent = data.about;
}

// Example: You can call these functions to update the CV
// updatePersonalInfo({
//     name: 'أحمد محمد',
//     title: 'مطور برمجيات',
//     email: 'ahmed@example.com',
//     phone: '+966 50 123 4567',
//     location: 'الرياض، المملكة العربية السعودية',
//     about: 'مطور برمجيات متخصص في تطوير تطبيقات الويب...'
// });

