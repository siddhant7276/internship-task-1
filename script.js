// Destination details data
const destinationDetails = {
    bali: {
        name: 'Bali, Indonesia',
        description: 'Bali is an Indonesian island known for its forested volcanic mountains, iconic rice paddies, beaches and coral reefs.',
        highlights: [
            '🏖️ Beautiful beaches like Seminyak and Nusa Dua',
            '🛕 Ancient temples including Tanah Lot and Uluwatu',
            '🌾 Iconic Tegalalang Rice Terraces',
            '🎭 Traditional Balinese dance performances',
            '🍜 Delicious local cuisine and fresh seafood',
            '🏄 World-class surfing spots'
        ],
        bestTime: 'April to October (dry season)',
        duration: '7-10 days recommended'
    },
    paris: {
        name: 'Paris, France',
        description: 'Paris, the capital of France, is a major European city and a global center for art, fashion, gastronomy and culture.',
        highlights: [
            '🗼 Eiffel Tower and Champs-Élysées',
            '🎨 Louvre Museum and Musée d\'Orsay',
            '⛪ Notre-Dame Cathedral and Sacré-Cœur',
            '🥐 World-famous cafes and patisseries',
            '🛍️ Luxury shopping districts',
            '🚣 Seine River cruises'
        ],
        bestTime: 'April to June and September to October',
        duration: '5-7 days recommended'
    },
    tokyo: {
        name: 'Tokyo, Japan',
        description: 'Tokyo, Japan\'s busy capital, mixes the ultramodern and the traditional, from neon-lit skyscrapers to historic temples.',
        highlights: [
            '⛩️ Ancient temples and shrines',
            '🏙️ Shibuya Crossing and Tokyo Tower',
            '🍣 World-class sushi and ramen',
            '🌸 Cherry blossoms in spring',
            '🛍️ Shopping in Harajuku and Ginza',
            '🎮 Akihabara electronics district'
        ],
        bestTime: 'March to May (cherry blossoms) or September to November',
        duration: '7-10 days recommended'
    },
    santorini: {
        name: 'Santorini, Greece',
        description: 'Santorini is one of the Cyclades islands in the Aegean Sea, famous for its dramatic views and stunning sunsets.',
        highlights: [
            '🏛️ White-washed buildings with blue domes',
            '🌅 Spectacular sunsets in Oia',
            '🍷 Local wineries and wine tasting',
            '🏖️ Unique red and black sand beaches',
            '🚤 Boat tours around the caldera',
            '🍽️ Fresh Mediterranean cuisine'
        ],
        bestTime: 'April to November',
        duration: '4-6 days recommended'
    },
    dubai: {
        name: 'Dubai, UAE',
        description: 'Dubai is a city and emirate in the UAE known for luxury shopping, ultramodern architecture and lively nightlife scene.',
        highlights: [
            '🏢 Burj Khalifa - world\'s tallest building',
            '🏝️ Palm Jumeirah and luxury resorts',
            '🛍️ Dubai Mall and Gold Souk',
            '🏜️ Desert safari with dune bashing',
            '⛷️ Indoor skiing at Ski Dubai',
            '🎡 Dubai Fountain show'
        ],
        bestTime: 'November to March',
        duration: '4-6 days recommended'
    },
    newyork: {
        name: 'New York, USA',
        description: 'New York City comprises 5 boroughs and is a global hub of culture, art, architecture, gastronomy and business.',
        highlights: [
            '🗽 Statue of Liberty and Ellis Island',
            '🌳 Central Park and Times Square',
            '🎭 Broadway shows and theaters',
            '🏛️ Metropolitan Museum of Art',
            '🌉 Brooklyn Bridge and High Line',
            '🍕 Diverse food scene and street food'
        ],
        bestTime: 'April to June or September to November',
        duration: '5-7 days recommended'
    }
};

// Navigation scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Show destination details in modal
function showDetails(destination) {
    const details = destinationDetails[destination];
    const modal = document.getElementById('detailsModal');
    const modalBody = document.getElementById('modalBody');
    
    let highlightsHTML = details.highlights.map(h => `<li>${h}</li>`).join('');
    
    modalBody.innerHTML = `
        <h2>${details.name}</h2>
        <p style="margin: 1rem 0; color: #666; line-height: 1.8;">${details.description}</p>
        
        <h3 style="margin-top: 1.5rem; color: #1a1a2e;">✨ Highlights</h3>
        <ul style="margin: 1rem 0; padding-left: 1.5rem; line-height: 2;">
            ${highlightsHTML}
        </ul>
        
        <div style="background: #f8f9fa; padding: 1rem; border-radius: 10px; margin-top: 1.5rem;">
            <p style="margin: 0.5rem 0;"><strong>🗓️ Best Time to Visit:</strong> ${details.bestTime}</p>
            <p style="margin: 0.5rem 0;"><strong>⏰ Recommended Duration:</strong> ${details.duration}</p>
        </div>
        
        <button class="book-btn" style="width: 100%; margin-top: 1.5rem; padding: 1rem;" onclick="bookDestination('${details.name}')">Book This Destination</button>
    `;
    
    modal.classList.add('active');
}

// Close modal
function closeModal() {
    document.getElementById('detailsModal').classList.remove('active');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('detailsModal');
    if (event.target == modal) {
        modal.classList.remove('active');
    }
}

// Search destination function
function searchDestination() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm) {
        // Check if search term matches any destination
        const destinations = Object.keys(destinationDetails);
        const found = destinations.find(dest => 
            destinationDetails[dest].name.toLowerCase().includes(searchTerm)
        );
        
        if (found) {
            showDetails(found);
        } else {
            alert(`Searching for destinations matching: "${searchTerm}"\n\nThis feature will be fully implemented soon with more destinations!`);
        }
    } else {
        alert('Please enter a destination to search for!');
    }
}

// Allow enter key for search
document.getElementById('searchInput')?.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchDestination();
    }
});

// Book destination function
function bookDestination(destinationName) {
    alert(`🎉 Thank you for your interest in ${destinationName}!\n\nOur booking system is coming soon. For now, please contact us at:\n📧 bookings@wanderlust.com\n📱 +1-800-WANDER`);
    closeModal();
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll for cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all destination cards
window.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.destination-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
    
    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});

// Console welcome message
console.log(`
🌍 Welcome to Wanderlust Travel Website! 
✈️ Start your journey today!
`);