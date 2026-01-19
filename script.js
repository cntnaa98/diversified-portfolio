// Sarcastic wallet messages
const walletMessages = [
    "Error: Wallet too poor",
    "Bro, you have 0.002 SOL, go buy a simit instead",
    "Security alert: Loser detected",
    "Insufficient funds to lose more money",
    "Your wallet is sadder than your portfolio",
    "Connection failed: No hopium detected",
    "Error 404: Profits not found",
    "Warning: This won't help your situation",
    "Wallet rejected you before you could reject it",
    "System says: Maybe try forex?",
];

// Meme images and responses
const memeResponses = [
    {
        image: "https://i.imgflip.com/2fm6x.jpg", // Bogdanoff
        text: "F, absolute legend"
    },
    {
        image: "https://i.imgflip.com/1uk80m.jpg", // Hide the Pain Harold
        text: "This is why your parents don't call you"
    },
    {
        image: "https://i.imgflip.com/3oevdk.jpg", // Monkey looking away
        text: "Even I can't watch this"
    },
    {
        image: "https://i.imgflip.com/30b1gx.jpg", // Spider-Man pointing
        text: "You vs. Financial Stability"
    },
    {
        image: "https://i.imgflip.com/1g8my4.jpg", // Distracted boyfriend
        text: "You looking at every new coin"
    }
];

// System Error Popup Close
const systemErrorPopup = document.getElementById('systemErrorPopup');
const errorCloseBtn = document.querySelector('.error-close');

if (errorCloseBtn) {
    errorCloseBtn.addEventListener('click', () => {
        systemErrorPopup.style.animation = 'popupExit 0.3s ease forwards';
        setTimeout(() => {
            systemErrorPopup.style.display = 'none';
        }, 300);
    });
}

// Toxic Wallet Button
const walletBtn = document.getElementById('walletBtn');
const walletPopup = document.getElementById('walletPopup');
const closePopup = document.getElementById('closePopup');
const popupMessage = document.getElementById('popupMessage');

walletBtn.addEventListener('click', () => {
    const randomMessage = walletMessages[Math.floor(Math.random() * walletMessages.length)];
    popupMessage.textContent = randomMessage;
    walletPopup.classList.remove('hidden');
});

closePopup.addEventListener('click', () => {
    walletPopup.classList.add('hidden');
});

walletPopup.addEventListener('click', (e) => {
    if (e.target === walletPopup) {
        walletPopup.classList.add('hidden');
    }
});

// Wall of Shame Upload
const lossUpload = document.getElementById('lossUpload');
const loadingBar = document.getElementById('loadingBar');
const memeResponse = document.getElementById('memeResponse');
const memeImage = document.getElementById('memeImage');
const memeText = document.getElementById('memeText');

lossUpload.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        // Show loading bar
        loadingBar.classList.remove('hidden');
        memeResponse.classList.add('hidden');

        // Simulate scanning
        setTimeout(() => {
            loadingBar.classList.add('hidden');

            // Show random meme response
            const randomMeme = memeResponses[Math.floor(Math.random() * memeResponses.length)];
            memeImage.src = randomMeme.image;
            memeText.textContent = randomMeme.text;
            memeResponse.classList.remove('hidden');

            // Reset file input
            lossUpload.value = '';
        }, 2000);
    }
});

// Add floating geometric shapes
function createFloatingShapes() {
    const shapes = ['▲', '◆', '●', '■', '◢'];
    const colors = ['#ff2cf5', '#b537f2', '#00f3ff'];

    setInterval(() => {
        const shape = document.createElement('div');
        shape.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        shape.style.position = 'fixed';
        shape.style.left = Math.random() * 100 + 'vw';
        shape.style.top = '-50px';
        shape.style.fontSize = (Math.random() * 30 + 20) + 'px';
        shape.style.color = colors[Math.floor(Math.random() * colors.length)];
        shape.style.opacity = '0.3';
        shape.style.zIndex = '1';
        shape.style.pointerEvents = 'none';
        shape.style.animation = `fall ${Math.random() * 5 + 5}s linear`;

        document.body.appendChild(shape);

        setTimeout(() => {
            shape.remove();
        }, 10000);
    }, 2000);
}

// Add CSS for falling animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        from {
            transform: translateY(0) rotate(0deg);
            opacity: 0.3;
        }
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize
createFloatingShapes();

// Add scanline effect
const scanline = document.createElement('div');
scanline.style.position = 'fixed';
scanline.style.top = '0';
scanline.style.left = '0';
scanline.style.width = '100%';
scanline.style.height = '3px';
scanline.style.background = 'rgba(0, 243, 255, 0.5)';
scanline.style.zIndex = '9999';
scanline.style.pointerEvents = 'none';
scanline.style.animation = 'scanline 4s linear infinite';
document.body.appendChild(scanline);

const scanlineStyle = document.createElement('style');
scanlineStyle.textContent = `
    @keyframes scanline {
        from { top: 0; }
        to { top: 100vh; }
    }
`;
document.head.appendChild(scanlineStyle);
