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
        image: "https://i.imgflip.com/9d.jpg", // Drake
        text: "Buying high, selling low. A classic."
    },
    {
        image: "https://i.imgflip.com/5c7lwq.jpg", // Coffin Dance
        text: "RIP to your portfolio. We hardly knew ye."
    },
    {
        image: "https://i.imgflip.com/4t0m5.jpg", // Always Has Been
        text: "Wait, it was a rug pull? Always has been."
    },
    {
        image: "https://i.imgflip.com/1ihzfe.jpg", // Roll Safe
        text: "Can't lose money if you already lost it all"
    },
    {
        image: "https://i.imgflip.com/3si4.jpg", // Disaster Girl
        text: "Me watching my own portfolio burn"
    },
    {
        image: "https://i.imgflip.com/1otk96.jpg", // Distracted Boyfriend
        text: "You looking at every new shitcoin"
    },
    {
        image: "https://i.imgflip.com/1bip.jpg", // Laughing Leo
        text: "And then he said 'HODL to the moon'"
    },
    {
        image: "https://i.imgflip.com/2hgfw.jpg", // Evil Kermit
        text: "Leverage 100x. Do it. What could go wrong?"
    },
    {
        image: "https://i.imgflip.com/1yxkcp.jpg", // Expanding Brain
        text: "From 'invest wisely' to 'YOLO life savings'"
    },
    {
        image: "https://i.imgflip.com/1h7in3.jpg", // Two Buttons
        text: "Sell at loss OR Hold and lose more"
    },
    {
        image: "https://i.imgflip.com/265k.jpg", // Futurama Fry
        text: "Not sure if dip or crash"
    },
    {
        image: "https://i.imgflip.com/26am.jpg", // Spiderman Pointing
        text: "You vs. Financial Stability"
    },
    {
        image: "https://i.imgflip.com/9vct.jpg", // Hide the Pain Harold
        text: "This is why your parents don't call you"
    },
    {
        image: "https://i.imgflip.com/3lmzyx.jpg", // Bernie Sanders
        text: "I am once again asking you to buy the dip"
    },
    {
        image: "https://i.imgflip.com/5x4z2.jpg", // Pepe Punch
        text: "Your liquidation was spectacular"
    },
    {
        image: "https://i.imgflip.com/55tu7x.jpg", // Anakin Padme 4 panel
        text: "You sold before the pump, right?"
    },
    {
        image: "https://i.imgflip.com/23ls.jpg", // Clown Makeup
        text: "Your trading strategy in 4 easy steps"
    },
    {
        image: "https://i.imgflip.com/1o00in.jpg", // Pablo Escobar Waiting
        text: "Remembering when you had money"
    },
    {
        image: "https://i.imgflip.com/26br4.jpg", // This is Fine Dog
        text: "Your portfolio is burning. Everything is fine."
    },
    {
        image: "https://i.imgflip.com/9ehk.jpg", // Uno Draw 25
        text: "Stop gambling OR Draw 25 [choosing draw 25]"
    },
    {
        image: "https://i.imgflip.com/2cp1.jpg", // Squidward Window
        text: "Watching everyone else make money"
    },
    {
        image: "https://i.imgflip.com/8p0a.jpg", // Bad Luck Brian
        text: "Bought the dip. It kept dipping."
    },
    {
        image: "https://i.imgflip.com/1bgw.jpg", // Unsettled Tom
        text: "POV: You checked your portfolio"
    },
    {
        image: "https://i.imgflip.com/2fm6x.jpg", // Bogdanoff
        text: "He bought? Dump eet. F, absolute legend."
    },
    {
        image: "https://i.imgflip.com/1ur9b0.jpg", // Woman Yelling at Cat
        text: "Financial advisors vs. Your YOLO trades"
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
