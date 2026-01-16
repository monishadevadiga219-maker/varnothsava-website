// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');
const cartModal = document.getElementById('.cartModal');
const closeCart = document.getElementById('closeCart');
const cartLink = document.querySelector('.cart-link');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const emptyCart = document.getElementById('emptyCart');
const cartTotalCount = document.getElementById('cartTotalCount');
const checkoutBtn = document.getElementById('checkoutBtn');
const eventsGrid = document.getElementById('eventsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const scheduleTabs = document.querySelectorAll('.schedule-tab');
const scheduleAddButtons = document.querySelectorAll('.btn-schedule-add');
const registeredEvents = document.getElementById('registeredEvents');
const quickRegister = document.getElementById('quickRegister');
const participationProgress = document.getElementById('participationProgress');
const participationText = document.getElementById('participationText');
const levelText = document.getElementById('levelText');

// Event Data (FREE events, no prices)
const events = [
    {
        id: 1,
        title: "Battle of Bands",
        category: "music",
        description: "Rock the stage with your band in this ultimate musical showdown. Form a band and showcase your talent with any genre.",
        registered: 45,
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Solo Singing",
        category: "music",
        description: "Showcase your vocal talent in solo singing competition. Western, classical, and contemporary categories available.",
        registered: 78,
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Solo Dance",
        category: "dance",
        description: "Express yourself through dance in solo performance. Any dance style is welcome.",
        registered: 32,
        image: "https://images.unsplash.com/photo-1547153760-18fc86324498?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Fashion Show",
        category: "arts",
        description: "Walk the ramp and showcase creative fashion designs. Traditional and western wear categories.",
        registered: 56,
        image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        title: "Reel Making",
        category: "tech",
        description: "Create engaging short videos/reels on given themes. Use creativity and editing skills.",
        registered: 42,
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        title: "Photography Contest",
        category: "arts",
        description: "Capture beautiful moments through your lens. Themes: Nature, College Life, Culture.",
        registered: 67,
        image: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        title: "Moto Mania",
        category: "tech",
        description: "Gaming competition and bike show. Includes E-Sports tournaments and gaming marathons.",
        registered: 89,
        image: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        title: "Traditional Day Events",
        category: "arts",
        description: "Cultural performances, traditional fashion show, and folk arts celebration.",
        registered: 112,
        image: "https://images.unsplash.com/photo-1547825407-12d434919a47?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

// Cart Data
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let registeredEventsCount = parseInt(localStorage.getItem('registeredEvents')) || 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Hide loading screen
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);

    // Load events
    loadEvents();
    
    // Update cart
    updateCart();
    
    // Setup event listeners
    setupEventListeners();
    
    // Setup schedule tabs
    setupScheduleTabs();
    
    // Update registered events count
    updateRegisteredEvents();
    
    // Update participation stats
    updateParticipationStats();
});

// Setup Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            
            // Update active link
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Cart toggle
    cartLink.addEventListener('click', (e) => {
        e.preventDefault();
        cartModal.classList.add('active');
    });

    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });

    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        if (!cartModal.contains(e.target) && !cartLink.contains(e.target)) {
            cartModal.classList.remove('active');
        }
    });

    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            alert('Registration Successful! You have registered for ' + cart.length + ' events.');
            registeredEventsCount += cart.length;
            localStorage.setItem('registeredEvents', registeredEventsCount);
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCart();
            updateRegisteredEvents();
            updateParticipationStats();
            cartModal.classList.remove('active');
        } else {
            alert('No events selected. Please add events first!');
        }
    });

    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active filter
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter events
            const filter = button.dataset.filter;
            loadEvents(filter);
        });
    });

    // Schedule add buttons
    scheduleAddButtons.forEach(button => {
        button.addEventListener('click', () => {
            const eventName = button.dataset.event;
            addToCartFromSchedule(eventName);
        });
    });

    // Quick register button
    quickRegister.addEventListener('click', () => {
        alert('Redirecting to registration page... (This would open a registration form in real implementation)');
    });

    // Register button in header
    document.querySelector('.btn-register').addEventListener('click', () => {
        alert('Opening registration form...');
    });

    // Edit profile button
    document.querySelector('.btn-edit-profile').addEventListener('click', () => {
        alert('Profile editing would open here in full implementation');
    });
}

// Load Events
function loadEvents(filter = 'all') {
    eventsGrid.innerHTML = '';
    
    const filteredEvents = filter === 'all' 
        ? events 
        : events.filter(event => event.category === filter);
    
    filteredEvents.forEach(event => {
        const eventCard = createEventCard(event);
        eventsGrid.appendChild(eventCard);
    });
}

// Create Event Card
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card animate-in';
    card.dataset.category = event.category;
    
    const isInCart = cart.some(item => item.id === event.id);
    
    card.innerHTML = `
        <div class="event-image">
            <img src="${event.image}" alt="${event.title}">
        </div>
        <div class="event-content">
            <span class="event-category">${event.category.toUpperCase()}</span>
            <h3 class="event-title">${event.title}</h3>
            <p class="event-description">${event.description}</p>
            <div class="event-details">
                <div class="event-registered">
                    <i class="fas fa-users"></i> ${event.registered} Registered
                </div>
            </div>
            <div class="event-actions">
                <button class="btn-add-to-cart ${isInCart ? 'added' : ''}" data-id="${event.id}">
                    <i class="fas ${isInCart ? 'fa-check' : 'fa-calendar-plus'}"></i>
                    ${isInCart ? 'Already Selected' : 'Select Event'}
                </button>
                <button class="btn-details" data-id="${event.id}">
                    <i class="fas fa-info-circle"></i> Details
                </button>
            </div>
        </div>
    `;
    
    // Add event listeners
    const addToCartBtn = card.querySelector('.btn-add-to-cart');
    const detailsBtn = card.querySelector('.btn-details');
    
    addToCartBtn.addEventListener('click', () => {
        if (isInCart) {
            removeFromCart(event.id);
            addToCartBtn.innerHTML = '<i class="fas fa-calendar-plus"></i> Select Event';
            addToCartBtn.classList.remove('added');
        } else {
            addToCart(event);
            addToCartBtn.innerHTML = '<i class="fas fa-check"></i> Already Selected';
            addToCartBtn.classList.add('added');
        }
    });
    
    detailsBtn.addEventListener('click', () => {
        showEventDetails(event);
    });
    
    return card;
}

// Add to Cart
function addToCart(event) {
    cart.push(event);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

// Remove from Cart
function removeFromCart(eventId) {
    cart = cart.filter(item => item.id !== eventId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

// Update Cart Display
function updateCart() {
    // Update cart count
    cartCount.textContent = cart.length;
    
    // Update cart items
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartItems.style.display = 'none';
        cartTotalCount.textContent = '0';
    } else {
        emptyCart.style.display = 'none';
        cartItems.style.display = 'block';
        cartTotalCount.textContent = cart.length;
        
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <p class="cart-item-category">${item.category.toUpperCase()}</p>
                </div>
                <button class="cart-item-remove" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            
            const removeBtn = cartItem.querySelector('.cart-item-remove');
            removeBtn.addEventListener('click', () => {
                removeFromCart(item.id);
                // Update event card button
                const eventCardBtn = document.querySelector(`.btn-add-to-cart[data-id="${item.id}"]`);
                if (eventCardBtn) {
                    eventCardBtn.innerHTML = '<i class="fas fa-calendar-plus"></i> Select Event';
                    eventCardBtn.classList.remove('added');
                }
            });
            
            cartItems.appendChild(cartItem);
        });
    }
}

// Show Event Details
function showEventDetails(event) {
    const modalHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${event.title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <img src="${event.image}" alt="${event.title}" class="modal-image">
                    <div class="modal-details">
                        <p><strong>Category:</strong> ${event.category.toUpperCase()}</p>
                        <p><strong>Registration:</strong> FREE for College Students</p>
                        <p><strong>Participants:</strong> ${event.registered} registered</p>
                        <p><strong>Description:</strong> ${event.description}</p>
                        <p><strong>Rules & Guidelines:</strong></p>
                        <ul>
                            <li>Open only to our college students</li>
                            <li>College ID card is mandatory</li>
                            <li>Registration closes 1 hour before event</li>
                            <li>Participants must follow college code of conduct</li>
                            <li>Judges' decision will be final</li>
                            <li>Certificates will be awarded to all participants</li>
                        </ul>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary modal-add-to-cart">
                        <i class="fas fa-calendar-plus"></i> Select This Event
                    </button>
                </div>
            </div>
        </div>
    `;
    
    const modal = document.createElement('div');
    modal.innerHTML = modalHTML;
    document.body.appendChild(modal);
    
    // Add event listeners
    const overlay = modal.querySelector('.modal-overlay');
    const closeBtn = modal.querySelector('.modal-close');
    const addToCartBtn = modal.querySelector('.modal-add-to-cart');
    
    const closeModal = () => {
        document.body.removeChild(modal);
    };
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    
    closeBtn.addEventListener('click', closeModal);
    
    addToCartBtn.addEventListener('click', () => {
        const isInCart = cart.some(item => item.id === event.id);
        if (!isInCart) {
            addToCart(event);
            // Update event card button
            const eventCardBtn = document.querySelector(`.btn-add-to-cart[data-id="${event.id}"]`);
            if (eventCardBtn) {
                eventCardBtn.innerHTML = '<i class="fas fa-check"></i> Already Selected';
                eventCardBtn.classList.add('added');
            }
        }
        closeModal();
    });
}

// Setup Schedule Tabs
function setupScheduleTabs() {
    scheduleTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            scheduleTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show corresponding day
            const dayId = tab.dataset.day;
            document.querySelectorAll('.schedule-day').forEach(day => {
                day.classList.remove('active');
            });
            document.getElementById(dayId).classList.add('active');
        });
    });
}

// Add to Cart from Schedule
function addToCartFromSchedule(eventName) {
    // Find event in events array
    const event = events.find(e => e.title === eventName);
    if (event) {
        const isInCart = cart.some(item => item.id === event.id);
        if (!isInCart) {
            addToCart(event);
            // Update event card button
            const eventCardBtn = document.querySelector(`.btn-add-to-cart[data-id="${event.id}"]`);
            if (eventCardBtn) {
                eventCardBtn.innerHTML = '<i class="fas fa-check"></i> Already Selected';
                eventCardBtn.classList.add('added');
            }
            alert(`${eventName} added to your selections!`);
        } else {
            alert(`${eventName} is already in your selections.`);
        }
    } else {
        // Create a dummy event for schedule items not in main events
        const dummyEvent = {
            id: Date.now(),
            title: eventName,
            category: "schedule",
            description: "Scheduled event from the fest timeline.",
            registered: 0,
            image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        };
        addToCart(dummyEvent);
        alert(`${eventName} added to your selections!`);
    }
}

// Update Registered Events
function updateRegisteredEvents() {
    registeredEventsCount = cart.length;
    localStorage.setItem('registeredEvents', registeredEventsCount);
    registeredEvents.textContent = `${registeredEventsCount} Events Selected`;
}

// Update Participation Stats
function updateParticipationStats() {
    const totalEvents = events.length;
    const selectedCount = cart.length;
    const registeredCount = parseInt(localStorage.getItem('registeredEvents')) || 0;
    
    // Calculate participation percentage
    const participationPercentage = Math.min(100, Math.round((selectedCount / 10) * 100));
    participationProgress.style.width = `${participationPercentage}%`;
    
    // Set participation text
    if (selectedCount === 0) {
        participationText.textContent = "Not Started";
    } else if (selectedCount <= 3) {
        participationText.textContent = "Beginner";
    } else if (selectedCount <= 6) {
        participationText.textContent = "Active";
    } else if (selectedCount <= 9) {
        participationText.textContent = "Enthusiast";
    } else {
        participationText.textContent = "Super Active";
    }
    
    // Update level indicator
    const levelDots = document.querySelectorAll('.level-dot');
    levelDots.forEach((dot, index) => {
        if (index < Math.min(5, Math.ceil(selectedCount / 2))) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    // Update level text
    if (selectedCount === 0) {
        levelText.textContent = "Beginner";
    } else if (selectedCount <= 2) {
        levelText.textContent = "Novice";
    } else if (selectedCount <= 4) {
        levelText.textContent = "Intermediate";
    } else if (selectedCount <= 7) {
        levelText.textContent = "Advanced";
    } else {
        levelText.textContent = "Expert";
    }
}

// Smooth Scrolling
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

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.event-card, .stat-card, .gallery-item, .schedule-item').forEach(el => {
    observer.observe(el);
});
const hamburger = document.getElementById("hamburger");
const menuPanel = document.getElementById("menuPanel");

hamburger.addEventListener("click", () => {
  menuPanel.style.display =
    menuPanel.style.display === "flex" ? "none" : "flex";
});
function toggleMenu() {
    const menu=
  document.getElementById("menuPanel").classList.toggle("active");
}
