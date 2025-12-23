// Fungsi untuk like video
function likeVideo(btn) {
    const countSpan = btn.nextElementSibling;
    let count = parseInt(countSpan.textContent.split(' ')[0]);
    count++;
    countSpan.textContent = count + ' Likes';
    btn.style.background = '#FF1493';
}

// Fungsi untuk menambah komentar
function addComment(btn) {
    const textarea = btn.previousElementSibling;
    const commentList = btn.nextElementSibling;
    if (textarea.value.trim()) {
        const comment = document.createElement('p');
        comment.textContent = textarea.value;
        comment.style.fontSize = '12px';
        comment.style.margin = '5px 0';
        commentList.appendChild(comment);
        textarea.value = '';
    }
}

// Fungsi untuk berpindah section
function switchSection(section) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));

    if (section === 'profile') {
        document.getElementById('profile-section').classList.add('active');
        document.getElementById('nav-profile').classList.add('active');
    } else if (section === 'social') {
        document.getElementById('social-section').classList.add('active');
        document.getElementById('nav-social').classList.add('active');
    } else if (section === 'video') {
        document.getElementById('video-section').classList.add('active');
        document.getElementById('nav-video').classList.add('active');
    }
}

// Auto-scroll untuk video (sederhana, seperti TikTok)
const videos = document.querySelectorAll('video');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.play();
        } else {
            entry.target.pause();
        }
    });
});
videos.forEach(video => observer.observe(video));