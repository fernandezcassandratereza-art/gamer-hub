/* 
    GamerHub - Interactive Logic
    Developed by Cassandra Tereza S. Fernandez
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- Stats Search Logic (Simulation) ---
    // In a real production app, you would fetch data from Moonton/TiMi APIs here.
    window.searchPlayer = function() {
        const game = document.getElementById('game-select').value;
        const playerId = document.getElementById('player-id').value;
        
        const resultDiv = document.getElementById('stats-result');
        
        // UI Elements
        const nameEl = document.getElementById('player-name');
        const rankEl = document.getElementById('player-rank');
        const wrEl = document.getElementById('stat-wr');
        const kdaEl = document.getElementById('stat-kda');
        const matchesEl = document.getElementById('stat-matches');
        const avatarImg = document.getElementById('player-avatar');

        if (!playerId.trim()) {
            alert("Please enter a Player ID to search.");
            return;
        }

        // Show the card and add a loading effect
        resultDiv.classList.remove('hidden');
        resultDiv.style.opacity = '0.5';
        
        // Simulate network delay (1 second)
        setTimeout(() => {
            // Generate random stats based on the selected game
            const data = getMockData(game, playerId);

            // Update the HTML with data
            nameEl.innerText = data.name;
            rankEl.innerText = "Rank: " + data.rank;
            wrEl.innerText = data.wr;
            kdaEl.innerText = data.kda;
            matchesEl.innerText = data.matches;
            
            // Change avatar color placeholder based on game
            avatarImg.src = game === 'ml' 
                ? "https://via.placeholder.com/100/6f42c1/ffffff?text=ML" 
                : "https://via.placeholder.com/100/ffde00/000000?text=COD";

            // Restore opacity
            resultDiv.style.opacity = '1';
        }, 800);
    }

    // Helper function to create fake data
    function getMockData(game, id) {
        const randomNum = Math.floor(Math.random() * 1000);
        
        if (game === 'ml') {
            // Mobile Legends Stats
            const ranks = ['Warrior', 'Elite', 'Master', 'Grandmaster', 'Mythic Glory'];
            return {
                name: MLPlayer_${id.slice(-4)},
                rank: ranks[Math.floor(Math.random() * ranks.length)],
                wr: (Math.random() * (65 - 40) + 40).toFixed(1) + '%', // Random between 40-65%
                kda: (Math.random() * (7 - 2) + 2).toFixed(2),
                matches: Math.floor(Math.random() * 500) + 50
            };
        } else {
            // Call of Duty Mobile Stats
            const ranks = ['Rookie', 'Recruit', 'Veteran', 'Elite', 'Master'];
            return {
                name: CODSnip3r_${id.slice(-4)},
                rank: ranks[Math.floor(Math.random() * ranks.length)],
                wr: (Math.random() * (60 - 30) + 30).toFixed(1) + '%',
                kda: (Math.random() * (2.5 - 0.😎 + 0.😎.toFixed(2),
                matches: Math.floor(Math.random() * 300) + 20
            };
        }
    }

    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if(navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });
});