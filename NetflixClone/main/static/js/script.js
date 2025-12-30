// ==================== RASTGELE RENK VE GÖRSEL OLUŞTURMA ====================
function generateRandomColor() {
    const colors = [
        '#E53935', '#C62828', '#AD1457', '#6A1B9A', '#4527A0',
        '#283593', '#1565C0', '#0277BD', '#00838F', '#00695C',
        '#00897B', '#1B5E20', '#33691E', '#558B2F', '#689F38',
        '#AFB42B', '#F57F17', '#E65100', '#D84315', '#BF360C',
        '#FF6F00', '#E91E63', '#9C27B0', '#3F51B5', '#2196F3'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

function generateRandomGradient() {
    const color1 = generateRandomColor();
    const color2 = generateRandomColor();
    return `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`;
}

function generateRandomMovieImage(title) {
    // Picsum.photos'tan rastgele görsel (200x150)
    const randomId = Math.floor(Math.random() * 1000);
    return `https://picsum.photos/250/150?random=${randomId}`;
}

function generateMovieDescription() {
    const descriptions = [
        'Dünyayı kurtarmak için bir maceraya çık. Yüksek aksiyonlu, heyecan dolu bir yolculuk seni bekliyor.',
        'Hayatının en büyük sırrını ortaya çıkaran bir hikaye. Hiç görmediğin bir deneyim yaşayacaksın.',
        'Sevgi, sadakat ve intikam üzerine epik bir destan. Kalp yüksek atışla izle.',
        'Geleceği değiştirebilecek bir gizli operasyon. Her saniye hayati bir karar gerektirir.',
        'İmkansız görünen bir görev. Cesur bir takım bunun için her şeyini riske atar.',
        'Aşkın sınırlarını test eden travmatik bir yolculuk. Sonunu tahmin edemeyeceksin.',
    ];
    return descriptions[Math.floor(Math.random() * descriptions.length)];
}

// ==================== FİLM VERİLERİ ====================
const moviesData = {
    trending: [
        { title: 'Aksiyon Şovmeni', rating: '8.5/10' },
        { title: 'Gemi Yıkıcısı', rating: '8.2/10' },
        { title: 'Uzay Macerası', rating: '8.8/10' },
        { title: 'Korku Saati', rating: '7.9/10' },
        { title: 'Sevgi Görkemi', rating: '7.5/10' },
        { title: 'Zamanın Sırları', rating: '8.4/10' },
    ],
    popular: [
        { title: 'Şarkı Ritmi', rating: '8.1/10' },
        { title: 'Gizli Operasyon', rating: '8.3/10' },
        { title: 'Kara Para Aşkı', rating: '8.6/10' },
        { title: 'Orman Sırları', rating: '7.8/10' },
        { title: 'Dünya Tutkusu', rating: '8.7/10' },
        { title: 'Son Direniş', rating: '8.0/10' },
    ],
    categories: [
        { title: 'Aksiyon', rating: 'Kategori' },
        { title: 'Dram', rating: 'Kategori' },
        { title: 'Komedi', rating: 'Kategori' },
        { title: 'Korku', rating: 'Kategori' },
        { title: 'Bilim Kurgu', rating: 'Kategori' },
        { title: 'Romantik', rating: 'Kategori' },
    ],
};

// ==================== FİLMLERİ DİNAMİK OLARAK YÜKLEMEK ====================
function loadMovies() {
    Object.keys(moviesData).forEach((type) => {
        const container = document.querySelector(`[data-type="${type}"]`);
        const movies = moviesData[type];

        movies.forEach((movie) => {
            const movieCard = document.createElement('div');
            movieCard.className = 'movie-card';
            const randomImg = generateRandomMovieImage(movie.title);
            movieCard.style.backgroundImage = `url('${randomImg}')`;
            movieCard.style.cursor = 'pointer';
            movieCard.setAttribute('data-title', movie.title);
            movieCard.setAttribute('data-rating', movie.rating);

            const movieInfo = document.createElement('div');
            movieInfo.className = 'movie-info';

            const title = document.createElement('div');
            title.className = 'movie-title';
            title.textContent = movie.title;

            const rating = document.createElement('div');
            rating.className = 'movie-rating';
            rating.textContent = movie.rating;

            movieInfo.appendChild(title);
            movieInfo.appendChild(rating);
            movieCard.appendChild(movieInfo);

            // Film kartına tıklama olayı ekle
            movieCard.addEventListener('click', () => openMovieModal(movie.title, movie.rating, randomImg));

            container.appendChild(movieCard);
        });
    });
}

// ==================== MODAL FONKSİYONLARI ====================
function openMovieModal(title, rating, imageUrl) {
    const modal = document.getElementById('movieModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalRating = document.getElementById('modalRating');
    const modalDescription = document.getElementById('modalDescription');

    modalTitle.textContent = title;
    modalRating.textContent = `⭐ Puan: ${rating}`;
    modalDescription.textContent = generateMovieDescription();
    modalImage.style.backgroundImage = `url('${imageUrl}')`;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeMovieModal() {
    const modal = document.getElementById('movieModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// ==================== NAVIGASYON BARI SCROLL EFFEKTİ ====================
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ==================== FİLM KARTı SCROLL CONTROLLERI ====================
function handleMovieScroll() {
    const scrollArrows = document.querySelectorAll('.scroll-arrow');

    scrollArrows.forEach((arrow) => {
        arrow.addEventListener('click', () => {
            const rowType = arrow.getAttribute('data-row');
            const container = document.querySelector(`[data-type="${rowType}"]`);

            const scrollAmount = 250 + 10; // Film kartı genişliği + boşluk

            if (arrow.classList.contains('scroll-arrow-left')) {
                container.scrollBy({
                    left: -scrollAmount,
                    behavior: 'smooth',
                });
            } else {
                container.scrollBy({
                    left: scrollAmount,
                    behavior: 'smooth',
                });
            }
        });
    });
}

// ==================== ARAMA FONKSİYONU ====================
function handleSearch() {
    const searchInput = document.querySelector('#searchInput');
    const searchBtn = document.querySelector('.search-btn');
    const searchModal = document.getElementById('searchModal');
    const searchResults = document.getElementById('searchResults');
    const searchCloseBtn = document.getElementById('searchCloseBtn');

    const performSearch = () => {
        const query = searchInput.value.trim().toLowerCase();
        
        if (!query) {
            alert('Lütfen bir film adı yazın!');
            return;
        }

        // Tüm filmleri ara
        let results = [];
        Object.keys(moviesData).forEach((type) => {
            moviesData[type].forEach((movie) => {
                if (movie.title.toLowerCase().includes(query)) {
                    results.push(movie);
                }
            });
        });

        // Sonuçları göster
        displaySearchResults(results, searchResults);
        searchModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    };

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    searchCloseBtn.addEventListener('click', () => {
        searchModal.classList.remove('show');
        document.body.style.overflow = 'auto';
        searchInput.value = '';
    });

    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
}

function displaySearchResults(results, container) {
    container.innerHTML = '';

    if (results.length === 0) {
        container.innerHTML = '<div class="no-results">Sonuç bulunamadı :(</div>';
        return;
    }

    results.forEach((movie) => {
        const resultCard = document.createElement('div');
        resultCard.className = 'search-result-card';

        const movieImg = generateRandomMovieImage(movie.title);

        resultCard.innerHTML = `
            <div class="search-result-image" style="background-image: url('${movieImg}')"></div>
            <div class="search-result-info">
                <div class="search-result-title">${movie.title}</div>
                <div class="search-result-rating">${movie.rating}</div>
                <button class="search-result-btn add-from-search" data-title="${movie.title}" data-rating="${movie.rating}" data-img="${movieImg}">Listem'e Ekle</button>
            </div>
        `;

        resultCard.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-from-search')) {
                openMovieModal(movie.title, movie.rating, movieImg);
            }
        });

        container.appendChild(resultCard);
    });

    // Listem'e Ekle butonlarını bağla
    document.querySelectorAll('.add-from-search').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const title = btn.getAttribute('data-title');
            const rating = btn.getAttribute('data-rating');
            const img = btn.getAttribute('data-img');
            addToWatchlist(title, rating, img);
            btn.textContent = '✓ Eklendi';
            btn.disabled = true;
        });
    });
}

// ==================== KLAVYE KONTROLLERI ====================
function handleKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        const containers = document.querySelectorAll('.movies-container');

        if (e.key === 'ArrowLeft') {
            containers.forEach((container) => {
                container.scrollBy({
                    left: -250,
                    behavior: 'smooth',
                });
            });
        } else if (e.key === 'ArrowRight') {
            containers.forEach((container) => {
                container.scrollBy({
                    left: 250,
                    behavior: 'smooth',
                });
            });
        }
    });
}

// ==================== MODAL KAPATMA ====================
function setupModal() {
    const modal = document.getElementById('movieModal');
    const closeBtn = document.querySelector('.close-btn');

    closeBtn.addEventListener('click', closeMovieModal);

    // Modal dışında tıklandığında kapat
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeMovieModal();
        }
    });

    // ESC tuşu ile kapat
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMovieModal();
        }
    });
}

// ==================== İZLEME LİSTESİ (WATCHLIST) ====================
function addToWatchlist(title, rating, imageUrl) {
    let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    
    // Aynı film zaten varsa ekleme
    if (watchlist.some(movie => movie.title === title)) {
        alert('Bu film zaten listenizde var!');
        return;
    }

    watchlist.push({ title, rating, imageUrl });
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    alert(`"${title}" listenize eklendi! ✓`);
}

function loadWatchlist() {
    return JSON.parse(localStorage.getItem('watchlist')) || [];
}

function removeFromWatchlist(title) {
    let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    watchlist = watchlist.filter(movie => movie.title !== title);
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
}

function displayWatchlist() {
    const watchlistModal = document.getElementById('watchlistModal');
    const watchlistContent = document.getElementById('watchlistContent');
    const watchlist = loadWatchlist();

    watchlistContent.innerHTML = '';

    if (watchlist.length === 0) {
        watchlistContent.innerHTML = '<div class="no-results">İzleme listesi boş. Film ekleyerek başlayın!</div>';
        watchlistModal.classList.add('show');
        document.body.style.overflow = 'hidden';
        return;
    }

    watchlist.forEach((movie) => {
        const resultCard = document.createElement('div');
        resultCard.className = 'search-result-card';

        resultCard.innerHTML = `
            <div class="search-result-image" style="background-image: url('${movie.imageUrl}')"></div>
            <div class="search-result-info">
                <div class="search-result-title">${movie.title}</div>
                <div class="search-result-rating">${movie.rating}</div>
                <button class="search-result-btn remove-btn" data-title="${movie.title}">🗑️ Kaldır</button>
            </div>
        `;

        resultCard.querySelector('.remove-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            removeFromWatchlist(movie.title);
            resultCard.remove();
            if (watchlistContent.children.length === 0) {
                watchlistContent.innerHTML = '<div class="no-results">İzleme listesi boş.</div>';
            }
        });

        resultCard.addEventListener('click', (e) => {
            if (!e.target.classList.contains('remove-btn')) {
                openMovieModal(movie.title, movie.rating, movie.imageUrl);
            }
        });

        watchlistContent.appendChild(resultCard);
    });

    watchlistModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// ==================== WATCHLIST BUTONU ====================
function setupWatchlistButton() {
    const watchlistBtn = document.getElementById('watchlistBtn');
    const watchlistModal = document.getElementById('watchlistModal');
    const watchlistCloseBtn = document.getElementById('watchlistCloseBtn');

    watchlistBtn.addEventListener('click', displayWatchlist);

    watchlistCloseBtn.addEventListener('click', () => {
        watchlistModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    });

    watchlistModal.addEventListener('click', (e) => {
        if (e.target === watchlistModal) {
            watchlistModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
}

// ==================== MODAL İÇİNDE LISTEM'E EKLE ====================
function setupAddToWatchlistBtn() {
    const addBtn = document.getElementById('addToWatchlistBtn');
    addBtn.addEventListener('click', () => {
        const title = document.getElementById('modalTitle').textContent;
        const rating = document.getElementById('modalRating').textContent.replace('⭐ Puan: ', '');
        const imageUrl = document.getElementById('modalImage').style.backgroundImage.match(/url\("(.*)"\)/)[1];
        addToWatchlist(title, rating, imageUrl);
    });
}

// ==================== OYNAT BUTONU SETUP ====================
function setupPlayButtons() {
    // Dinamik olarak tüm oynat butonlarını dinle
    document.addEventListener('click', (e) => {
        if (e.target.textContent.includes('▶') && e.target.classList.contains('btn-play')) {
            const modal = document.getElementById('movieModal');
            if (modal.classList.contains('show')) {
                const title = document.getElementById('modalTitle').textContent;
                const desc = document.getElementById('modalDescription').textContent;
                playVideo(title, desc);
                console.log('Video oynatılıyor:', title);
            }
        }
    });
}

// ==================== VİDEO OYNATMA ====================
const sampleVideos = [
    {
        title: 'Big Buck Bunny',
        url: 'https://www.w3schools.com/html/mov_bbb.mp4',
        desc: 'Klasik animasyon filmi. Harika görsel efektleri ve eğlenceli karakterleriyle ünlü.'
    },
    {
        title: 'Sintel Fragmanı',
        url: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
        desc: 'Blender\'ın açık kaynaklı filminden. Fantastik ve animasyon sanatının harikası.'
    },
    {
        title: 'Açık Kaynak Filmi',
        url: 'http://clips.vorwaerts-gmbh.de/big_buck_bunny.mp4',
        desc: 'Yüksek kaliteli bir animasyon başyapıtı. İzlemeye değer bir film.'
    },
    {
        title: 'Tears of Steel',
        url: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
        desc: 'Bilim kurgu temalı açık kaynak filmi. Harika aksiyon sahneleri içeriyor.'
    },
    {
        title: 'HTML5 Video Test',
        url: 'https://www.w3schools.com/html/mov_bbb.mp4',
        desc: 'Standart HTML5 video oynatıcı testi. Yüksek çözünürlük ve net ses.'
    },
    {
        title: 'Açık Film Arşivi',
        url: 'http://clips.vorwaerts-gmbh.de/big_buck_bunny.mp4',
        desc: 'Açık kaynak projesinin başarılı örneği. Profesyonel üretim kalitesi.'
    }
];

function getRandomVideo() {
    return sampleVideos[Math.floor(Math.random() * sampleVideos.length)];
}

function playVideo(movieTitle, movieDesc) {
    const videoModal = document.getElementById('videoModal');
    const videoSource = document.getElementById('videoSource');
    const videoPlayer = document.getElementById('videoPlayer');
    const videoTitle = document.getElementById('videoTitle');
    const videoDesc = document.getElementById('videoDesc');

    const video = getRandomVideo();

    videoSource.src = video.url;
    videoPlayer.load();
    videoTitle.textContent = `${movieTitle} - ${video.title}`;
    videoDesc.textContent = movieDesc + '\n\n' + video.desc;

    // Eski modal'ı kapat
    closeMovieModal();

    // Video modal'ı aç
    videoModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function setupVideoModal() {
    const videoModal = document.getElementById('videoModal');
    const videoCloseBtn = document.getElementById('videoCloseBtn');

    videoCloseBtn.addEventListener('click', () => {
        videoModal.classList.remove('show');
        document.body.style.overflow = 'auto';
        document.getElementById('videoPlayer').pause();
    });

    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            videoModal.classList.remove('show');
            document.body.style.overflow = 'auto';
            document.getElementById('videoPlayer').pause();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoModal.classList.contains('show')) {
            videoModal.classList.remove('show');
            document.body.style.overflow = 'auto';
            document.getElementById('videoPlayer').pause();
        }
    });
}

// ==================== SAYFA YÜKLEME ====================
document.addEventListener('DOMContentLoaded', () => {
    loadMovies();
    setupModal();
    setupWatchlistButton();
    setupAddToWatchlistBtn();
    setupPlayButtons();
    setupVideoModal();
    handleNavbarScroll();
    handleMovieScroll();
    handleSearch();
    handleKeyboardNavigation();
    console.log('🎬 Netflix Clone başarıyla yüklendi!');
});
