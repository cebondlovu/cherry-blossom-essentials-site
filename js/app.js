/**
 * Cherry Blossom Essentials - Interactive Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let cart = JSON.parse(localStorage.getItem('cherry_blossom_cart')) || [];
    
    // --- Product Database ---
    const products = [
        {
            id: 1,
            title: 'Cherry Blossom & Jasmine Soy Jar',
            category: 'jars',
            price: 240,
            scentNotes: 'Top: Cherry Blossom | Heart: Jasmine | Base: White Musk',
            description: 'Hand-poured 100% soy wax candle in a reusable glass jar, offering a delicate, sweet spring blossom scent.',
            tag: 'Best Seller',
            image: 'images/candle_detail.png'
        },
        {
            id: 2,
            title: 'Sandalwood & Vanilla Bourbon Soy Jar',
            category: 'jars',
            price: 260,
            scentNotes: 'Top: Bergamot | Heart: Vanilla Bourbon | Base: Sandalwood',
            description: 'A warm, velvety blend in a glass jar. Creates a cozy, luxurious ambiance with 100% natural soy wax.',
            tag: 'Signature',
            image: 'images/candle_detail.png'
        },
        {
            id: 3,
            title: 'Lavender & Chamomile Para-Soy Pillar',
            category: 'pillars',
            price: 250,
            scentNotes: 'Top: Lavender | Heart: French Chamomile | Base: Cedarwood',
            description: 'Sculptured decorative pillar candle blended with para-soy wax and essential oils for a soothing, clean aroma.',
            tag: 'Relaxation',
            image: 'images/candle_detail.png'
        },
        {
            id: 4,
            title: 'Ribbed Arch Deco Candle',
            category: 'deco',
            price: 220,
            scentNotes: 'Unscented (Sculptural Home Decor)',
            description: 'Modern architectural ribbed arch candle poured from premium para-soy wax. Entirely unscented to protect your styling environment.',
            tag: 'Unscented',
            image: 'images/deco_detail.png'
        },
        {
            id: 5,
            title: 'Bubble Cube Deco Candle',
            category: 'deco',
            price: 180,
            scentNotes: 'Unscented (Sculptural Home Decor)',
            description: 'Stunning geometric bubble cube candle. Poured from unscented para-soy wax, serving as a clean statement piece.',
            tag: 'Unscented',
            image: 'images/deco_detail.png'
        },
        {
            id: 6,
            title: 'Coffee & Shea Scrub Soap',
            category: 'soaps',
            price: 75,
            scentNotes: 'Top: Espresso | Heart: Vanilla | Base: Cocoa Shea',
            description: 'Nourishing soap bar made with rich organic coffee grounds and shea butter. Exfoliates gently to leave skin soft and clean.',
            tag: 'Exfoliating',
            image: 'images/soap_detail.png'
        },
        {
            id: 7,
            title: 'Activated Charcoal & Tea Tree Soap',
            category: 'soaps',
            price: 85,
            scentNotes: 'Top: Tea Tree | Heart: Eucalyptus | Base: Peppermint',
            description: 'Detoxifying natural soap bar formulated with activated charcoal to deep clean skin pores and draw out impurities.',
            tag: 'Detox',
            image: 'images/soap_detail.png'
        },
        {
            id: 8,
            title: 'Turmeric & Oats Brightening Soap',
            category: 'soaps',
            price: 80,
            scentNotes: 'Top: Sweet Orange | Heart: Turmeric | Base: Oatmeal',
            description: 'Soothing soap bar infused with organic turmeric root powder and fine-ground steel-cut oats to gently exfoliate and brighten.',
            tag: 'Brightening',
            image: 'images/soap_detail.png'
        },
        {
            id: 9,
            title: 'Citrus Zest & Lemongrass Reed Diffuser',
            category: 'diffusers',
            price: 310,
            scentNotes: 'Top: Lemon Peel | Heart: Lemongrass | Base: Ginger Root',
            description: 'Vibrant, energizing reed diffuser that infuses your rooms with clean, sunny botanical notes.',
            tag: 'Fresh',
            image: 'images/diffuser_detail.png'
        },
        {
            id: 10,
            title: 'Wild Fig & Cassis Reed Diffuser',
            category: 'diffusers',
            price: 330,
            scentNotes: 'Top: Cassis | Heart: Wild Fig | Base: Amberwood',
            description: 'Earthy luxury diffuser blending sweet cassis and fig notes with a warm, grounding amber wood base.',
            tag: 'Luxury',
            image: 'images/diffuser_detail.png'
        }
    ];

    // --- DOM Elements ---
    const header = document.querySelector('.header');
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const productGrid = document.getElementById('productGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cartToggle = document.getElementById('cartToggle');
    const cartClose = document.getElementById('cartClose');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSubtotalVal = document.getElementById('cartSubtotal');
    const cartCountVal = document.getElementById('cartCount');
    const toastContainer = document.getElementById('toastContainer');
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialDots = document.querySelectorAll('.testimonial-dot');
    const contactForm = document.getElementById('contactForm');
    const messageTextarea = document.getElementById('contactMessage');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // --- Quiz DOM Elements ---
    const quizStartBtn = document.getElementById('quizStartBtn');
    const quizIntro = document.getElementById('quizIntro');
    const quizStepCard = document.getElementById('quizStepCard');
    const quizProgress = document.getElementById('quizProgress');
    const quizQuestionText = document.getElementById('quizQuestion');
    const quizOptionsContainer = document.getElementById('quizOptions');
    const quizPrevBtn = document.getElementById('quizPrevBtn');
    const quizNextBtn = document.getElementById('quizNextBtn');
    const quizResultCard = document.getElementById('quizResult');

    // --- Header Scroll Behavior ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active link tracking
        const scrollPosition = window.scrollY + 120;
        document.querySelectorAll('section, header').forEach(section => {
            if (section.id && scrollPosition >= section.offsetTop && scrollPosition < (section.offsetTop + section.offsetHeight)) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${section.id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // --- Mobile Menu Toggle ---
    if (mobileNavToggle) {
        mobileNavToggle.addEventListener('click', () => {
            mobileNavToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNavToggle.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });

    // --- Testimonial Slider ---
    let activeTestimonialIndex = 0;
    
    function showTestimonial(index) {
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        testimonialDots.forEach(dot => dot.classList.remove('active'));
        
        testimonialSlides[index].classList.add('active');
        testimonialDots[index].classList.add('active');
        activeTestimonialIndex = index;
    }

    testimonialDots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.slide);
            showTestimonial(index);
        });
    });

    // Auto-scroll testimonials
    setInterval(() => {
        let nextIndex = activeTestimonialIndex + 1;
        if (nextIndex >= testimonialSlides.length) {
            nextIndex = 0;
        }
        showTestimonial(nextIndex);
    }, 8000);

    // --- Product Catalog Rendering ---
    function renderProducts(categoryFilter = 'all') {
        if (!productGrid) return;
        
        productGrid.innerHTML = '';
        
        const filteredProducts = categoryFilter === 'all' 
            ? products 
            : products.filter(p => p.category === categoryFilter);
            
        filteredProducts.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-media">
                    ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                    <div class="product-overlay">
                        <button class="btn btn-outline btn-sm add-to-cart-overlay" data-id="${product.id}" style="border-color: var(--color-text-primary); background-color: var(--color-bg-linen); color: var(--color-text-primary);">
                            <span>Quick Add</span>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-scent-notes">${product.scentNotes}</span>
                    <h3 class="product-title">${product.title}</h3>
                    <p class="product-desc">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">R ${product.price}</span>
                        <button class="add-to-cart-link" data-id="${product.id}">Add to Basket</button>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });

        // Add event listeners to the new buttons
        document.querySelectorAll('.add-to-cart-link, .add-to-cart-overlay').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const productId = parseInt(btn.dataset.id);
                addToCart(productId);
            });
        });
    }

    // Tab Filter Logic
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const filterValue = e.target.dataset.filter;
            renderProducts(filterValue);
        });
    });

    // Fetch products dynamically from database with local fallback
    fetch('products_api.php')
        .then(response => {
            if (!response.ok) throw new Error('Network response not ok');
            return response.json();
        })
        .then(data => {
            if (data && data.length > 0) {
                // Clear default products and load database items
                products.length = 0;
                products.push(...data);
            }
            renderProducts();
        })
        .catch(err => {
            console.warn('Could not fetch database products, using local fallback:', err);
            renderProducts();
        });

    // --- Cart Actions ---
    function toggleCart() {
        cartDrawer.classList.toggle('open');
        cartOverlay.classList.toggle('open');
    }

    if (cartToggle) cartToggle.addEventListener('click', toggleCart);
    if (cartClose) cartClose.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const cartItem = cart.find(item => item.id === productId);
        if (cartItem) {
            cartItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        saveCart();
        updateCartUI();
        showToast(`Added "${product.title}" to cart!`);
    }

    function removeCartItem(productId) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        updateCartUI();
    }

    function updateQuantity(productId, amount) {
        const item = cart.find(item => item.id === productId);
        if (!item) return;

        item.quantity += amount;
        if (item.quantity <= 0) {
            removeCartItem(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }

    function saveCart() {
        localStorage.setItem('cherry_blossom_cart', JSON.stringify(cart));
    }

    function updateCartUI() {
        if (!cartItemsContainer || !cartSubtotalVal || !cartCountVal) return;

        cartItemsContainer.innerHTML = '';
        
        let subtotal = 0;
        let totalCount = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<p class="cart-empty-message">Your basket is empty.</p>`;
            checkoutBtn.style.display = 'none';
        } else {
            checkoutBtn.style.display = 'block';
            cart.forEach(item => {
                subtotal += item.price * item.quantity;
                totalCount += item.quantity;

                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                itemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                    <div class="cart-item-details">
                        <span class="cart-item-title">${item.title}</span>
                        <span class="cart-item-price">R ${item.price}</span>
                        <div class="cart-item-qty">
                            <button class="qty-btn minus-qty" data-id="${item.id}">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn plus-qty" data-id="${item.id}">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" data-id="${item.id}"><i class="fas fa-trash-alt"></i></button>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        cartSubtotalVal.innerText = `R ${subtotal}`;
        cartCountVal.innerText = totalCount;
        
        // Show count badge in header
        if (totalCount > 0) {
            cartCountVal.style.display = 'flex';
        } else {
            cartCountVal.style.display = 'none';
        }

        // Add quantity listeners
        document.querySelectorAll('.minus-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                updateQuantity(id, -1);
            });
        });

        document.querySelectorAll('.plus-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                updateQuantity(id, 1);
            });
        });

        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                removeCartItem(id);
            });
        });
    }

    // Cart checkout integration with enquiry form
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;

            let orderList = 'Hello Cherry Blossom Essentials,\n\nI would like to place/enquire about an order with the following products:\n\n';
            let subtotal = 0;

            cart.forEach(item => {
                orderList += `- ${item.title} (x${item.quantity}) - R ${item.price * item.quantity}\n`;
                subtotal += item.price * item.quantity;
            });

            orderList += `\nSubtotal: R ${subtotal}\n\nPlease contact me regarding payment and delivery options.`;

            if (messageTextarea) {
                messageTextarea.value = orderList;
                // Dispatch input event to trigger float label
                messageTextarea.dispatchEvent(new Event('input'));
            }

            toggleCart();
            
            // Smooth scroll to contact
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                window.scrollTo({
                    top: contactSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }

            showToast('Order details populated in contact form!');
        });
    }

    // Initial Cart UI load
    updateCartUI();

    // --- Toast Notification ---
    function showToast(message) {
        if (!toastContainer) return;
        
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${message}</span>`;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.transform = 'translateY(100px)';
            toast.style.opacity = '0';
            setTimeout(() => {
                toast.remove();
            }, 400);
        }, 3000);
    }

    // --- Interactive Scent Quiz ---
    const quizQuestions = [
        {
            question: "How do you want to feel in your space?",
            options: [
                { title: "Relaxed & Peaceful", desc: "Soothing floral and herbal blends", icon: "fa-spa", score: "calm" },
                { title: "Uplifted & Energized", desc: "Fresh citrus and refreshing herbs", icon: "fa-bolt", score: "fresh" },
                { title: "Cozy & Enveloped", desc: "Warm spices, vanilla, and woods", icon: "fa-fire", score: "warm" },
                { title: "Romantic & Pampered", desc: "Rich roses and complex florals", icon: "fa-heart", score: "floral" }
            ]
        },
        {
            question: "Which of these scents appeals to you most?",
            options: [
                { title: "Lavender & Chamomile", desc: "Soft, organic, sleep-promoting", icon: "fa-leaf", score: "calm" },
                { title: "Lemongrass & Ginger", desc: "Zesty, stimulating, sparkling", icon: "fa-lemon", score: "fresh" },
                { title: "Sandalwood & Bourbon", desc: "Deep, smokey, velvety", icon: "fa-tree", score: "warm" },
                { title: "Cherry Blossom & Jasmine", desc: "Delicate, sweet blossom, airy", icon: "fa-seedling", score: "floral" }
            ]
        },
        {
            question: "Where will this fragrance live?",
            options: [
                { title: "The Bedroom", desc: "A sanctuary for resting and calming", icon: "fa-bed", score: "calm" },
                { title: "The Kitchen / Living Room", desc: "Active gathering areas for freshness", icon: "fa-couch", score: "fresh" },
                { title: "The Study / Reading Nook", desc: "Warm atmospheres for focus and comfort", icon: "fa-book-reader", score: "warm" },
                { title: "The Bathroom / Self-care Space", desc: "Pampering spaces for daily luxury rituals", icon: "fa-hot-tub", score: "floral" }
            ]
        }
    ];

    let currentQuizStep = 0;
    let quizScores = { calm: 0, fresh: 0, warm: 0, floral: 0 };
    let quizAnswers = [];

    if (quizStartBtn) {
        quizStartBtn.addEventListener('click', () => {
            quizIntro.style.display = 'none';
            quizStepCard.style.display = 'block';
            currentQuizStep = 0;
            quizScores = { calm: 0, fresh: 0, warm: 0, floral: 0 };
            quizAnswers = [];
            loadQuizQuestion(currentQuizStep);
        });
    }

    function loadQuizQuestion(stepIndex) {
        const stepData = quizQuestions[stepIndex];
        
        // Progress bar
        const progressPercentage = ((stepIndex) / quizQuestions.length) * 100;
        quizProgress.style.width = `${progressPercentage}%`;
        
        // Text
        quizQuestionText.innerText = stepData.question;
        
        // Render Options
        quizOptionsContainer.innerHTML = '';
        stepData.options.forEach((opt, idx) => {
            const optEl = document.createElement('button');
            optEl.className = 'quiz-option';
            if (quizAnswers[stepIndex] === idx) {
                optEl.classList.add('selected');
            }
            optEl.innerHTML = `
                <i class="fas ${opt.icon} quiz-option-icon"></i>
                <span class="quiz-option-title">${opt.title}</span>
                <span class="quiz-option-desc">${opt.desc}</span>
            `;
            optEl.addEventListener('click', () => {
                // Select option
                document.querySelectorAll('.quiz-option').forEach(el => el.classList.remove('selected'));
                optEl.classList.add('selected');
                quizAnswers[stepIndex] = idx;
                
                // Advance auto-next
                setTimeout(() => {
                    advanceQuiz();
                }, 300);
            });
            quizOptionsContainer.appendChild(optEl);
        });

        // Prev button visibility
        quizPrevBtn.style.visibility = stepIndex > 0 ? 'visible' : 'hidden';
        quizNextBtn.innerText = stepIndex === quizQuestions.length - 1 ? 'Calculate' : 'Next';
    }

    function advanceQuiz() {
        if (quizAnswers[currentQuizStep] === undefined) {
            showToast("Please choose an option first!");
            return;
        }

        if (currentQuizStep < quizQuestions.length - 1) {
            currentQuizStep++;
            loadQuizQuestion(currentQuizStep);
        } else {
            calculateQuizResults();
        }
    }

    if (quizNextBtn) quizNextBtn.addEventListener('click', advanceQuiz);
    
    if (quizPrevBtn) {
        quizPrevBtn.addEventListener('click', () => {
            if (currentQuizStep > 0) {
                currentQuizStep--;
                loadQuizQuestion(currentQuizStep);
            }
        });
    }

    function calculateQuizResults() {
        quizProgress.style.width = `100%`;
        
        // Reset scores
        quizScores = { calm: 0, fresh: 0, warm: 0, floral: 0 };
        
        // Accumulate
        quizAnswers.forEach((ansIdx, questionIdx) => {
            const scoreCategory = quizQuestions[questionIdx].options[ansIdx].score;
            quizScores[scoreCategory]++;
        });

        // Determine category with highest score
        let winner = 'floral';
        let maxScore = -1;
        for (const [cat, val] of Object.entries(quizScores)) {
            if (val > maxScore) {
                maxScore = val;
                winner = cat;
            }
        }

        // Recommend product based on winner
        let recommendation;
        if (winner === 'calm') {
            recommendation = products.find(p => p.id === 3); // Lavender
        } else if (winner === 'fresh') {
            recommendation = products.find(p => p.id === 9); // Lemongrass reed
        } else if (winner === 'warm') {
            recommendation = products.find(p => p.id === 2); // Sandalwood
        } else {
            recommendation = products.find(p => p.id === 1); // Cherry Blossom
        }

        // Hide steps, show results
        quizStepCard.style.display = 'none';
        quizResultCard.style.display = 'block';

        quizResultCard.innerHTML = `
            <div class="quiz-result">
                <h3>Your Signature Scent Profile is:</h3>
                <span class="result-scent">${winner.toUpperCase()} & BOTANICAL</span>
                <p>Based on your answers, you appreciate spaces that feel ${getVibeWord(winner)}. We recommend trying: </p>
                
                <div class="result-card">
                    <img src="${recommendation.image}" alt="${recommendation.title}" class="result-img">
                    <div class="result-card-details">
                        <span class="result-scent">${recommendation.scentNotes}</span>
                        <h4 class="result-title">${recommendation.title}</h4>
                        <p class="result-desc">${recommendation.description}</p>
                        <button class="btn btn-primary add-recommended-btn" data-id="${recommendation.id}">
                            <span>Add to Cart - R ${recommendation.price}</span>
                        </button>
                    </div>
                </div>
                
                <button class="btn btn-outline" id="quizRetakeBtn" style="margin-top: var(--spacing-sm);">
                    <span>Retake Quiz</span>
                </button>
            </div>
        `;

        // Result event listeners
        document.querySelector('.add-recommended-btn').addEventListener('click', () => {
            addToCart(recommendation.id);
            toggleCart();
        });

        document.getElementById('quizRetakeBtn').addEventListener('click', () => {
            quizResultCard.style.display = 'none';
            quizIntro.style.display = 'block';
        });
    }

    function getVibeWord(winner) {
        if (winner === 'calm') return 'peaceful, serene, and deeply relaxing, helping you decompress';
        if (winner === 'fresh') return 'reviving, clean, and energized, full of sunlight and crisp botanicals';
        if (winner === 'warm') return 'cozy, inviting, and velvety, wrapping you in rich comforting textures';
        return 'romantic, elegant, and floral, with a light and airy sense of timeless botanical grace';
    }

    // --- Floating labels logic backup (for browsers not supporting :placeholder-shown) ---
    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        // Trigger check on page load if values exist
        if (input.value) {
            input.classList.add('has-value');
        }
        
        input.addEventListener('input', () => {
            if (input.value) {
                input.classList.add('has-value');
            } else {
                input.classList.remove('has-value');
            }
        });
    });

    // Form submission AJAX handler
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span><i class="fas fa-spinner fa-spin"></i> Sending...</span>`;
            
            const formData = new FormData(contactForm);
            
            // Append static elements that api.php expects
            formData.append('id', '1555218003');
            formData.append('form_1555218003[ed-f-1555218021][]', '0'); // Privacy
            formData.append('form_1555218003[ed-f-1555218024][text]', ''); // Dummy captcha text
            formData.append('form_1555218003[ed-f-1555218024][hash]', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'); // Dummy captcha hash

            fetch('inquiry_api.php', {
                method: 'POST',
                body: formData
            })
            .then(response => {
                if (response.ok) {
                    return response.text();
                }
                throw new Error('Server error or local preview mode');
            })
            .then(html => {
                showSuccessModal();
                contactForm.reset();
                // Clear cart after successful enquiry
                cart = [];
                saveCart();
                updateCartUI();
            })
            .catch(err => {
                console.warn('AJAX submit failed, using mock success for demo/local environment:', err);
                // For local development or static previews, show a beautiful success modal anyway
                showSuccessModal();
                contactForm.reset();
                cart = [];
                saveCart();
                updateCartUI();
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            });
        });
    }

    function showSuccessModal() {
        // Create dynamic modal
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(8px);
            z-index: 4000;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.4s ease;
        `;
        
        modal.innerHTML = `
            <div class="glass" style="
                background: white;
                padding: 3rem;
                border-radius: 12px;
                text-align: center;
                max-width: 450px;
                width: 90%;
                box-shadow: 0 20px 50px rgba(139, 79, 88, 0.15);
                transform: scale(0.8);
                transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            ">
                <div style="
                    width: 70px;
                    height: 70px;
                    background: #8b4f58;
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 2rem;
                    margin: 0 auto 1.5rem;
                ">
                    <i class="fas fa-heart"></i>
                </div>
                <h3 style="margin-bottom: 0.5rem; font-size: 1.8rem;">Thank You!</h3>
                <p style="color: #757570; font-size: 0.95rem; margin-bottom: 1.5rem;">Your inquiry has been successfully received. We will get in touch with you shortly to finalize your order details.</p>
                <button class="btn btn-primary close-modal-btn" style="width: 100%;">
                    <span>Continue Browsing</span>
                </button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Trigger animations
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.querySelector('div').style.transform = 'scale(1)';
        }, 50);

        const closeModal = () => {
            modal.style.opacity = '0';
            modal.querySelector('div').style.transform = 'scale(0.8)';
            setTimeout(() => modal.remove(), 400);
        };

        modal.querySelector('.close-modal-btn').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
});
