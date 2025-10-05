
const STORAGE_KEY = 'hti_hackathons_v1';

// initial sample data (if nothing in storage yet)
const sampleHackathons = [
    { 
        id: 'h1', status: 'Open', prize: '$50,000', title: 'AI Innovation Challenge 2024', teams: 1250, 
        date: '2024-12-15', tags: ['AI','Machine Learning'], 
        description: 'Build novel AI models and applications. Judging by top industry experts. The challenge focuses on ethical AI deployment across various sectors, including finance and health. Teams are expected to deliver a working prototype and a comprehensive whitepaper detailing their approach.',
        hasFoodPasses: true, 
        passCode: 'AIC-FOOD-1',
        venue: 'The Silicon Dome, Bangalore, India (Offline)',
        organizer: 'Innovertex Foundation',
        pictures: 6 // Mock number of past pictures
    },
    { id: 'h2', status: 'Upcoming', prize: '$25,000', title: 'Sustainable Tech Hackathon', teams: 890, date: '2025-01-20', tags: ['Sustainability','GreenTech','Climate'], 
        description: 'Innovate towards a greener planet — hardware & software allowed. Focus areas include carbon capture, smart grid technology, and sustainable agriculture. This is an online event accessible worldwide.',
        venue: 'Fully Remote (Global Online)',
        organizer: 'EcoDev Solutions',
        pictures: 3
    },
    { 
        id: 'h3', status: 'Open', prize: '$75,000', title: 'FinTech Revolution', teams: 2100, 
        date: '2025-02-10', tags: ['FinTech','Blockchain','DeFi'], 
        description: 'Create secure and scalable financial products that help millions. Prizes include seed funding and mentorship from major financial institutions. Focus on regulatory compliance and user security.',
        hasFoodPasses: true, 
        passCode: 'FTR-FOOD-2',
        venue: 'Innovation Tower, New York City, USA',
        organizer: 'Blockchain Guild',
        pictures: 10
    },
    { id: 'h4', status: 'Closed', prize: '$10,000', title: 'Web3 & Metaverse Build', teams: 350, date: '2024-10-01', tags: ['Web3','Metaverse','Gaming'], 
        description: 'A classic challenge focused on decentralized applications. This event concluded last quarter, results are published on the organizer page.',
        venue: 'Virtual Worlds (Online)',
        organizer: 'Meta Developers Group',
        pictures: 0
    },
    { 
        id: 'h5', status: 'Open', prize: '$30,000', title: 'HealthTech Innovations', teams: 950, 
        date: '2024-11-20', tags: ['Healthcare','Biotech','IoT'], 
        description: 'Develop solutions to improve patient care, diagnostics, or public health. Specific tracks for remote monitoring and predictive diagnostics are available.',
        hasFoodPasses: true, 
        passCode: 'HTI-FOOD-3',
        venue: 'Health Campus Auditorium, London, UK',
        organizer: 'Global Health Initiative',
        pictures: 5
    },
    { id: 'h6', status: 'Upcoming', prize: '$40,000', title: 'Smart Cities Challenge', teams: 700, date: '2025-03-05', tags: ['Smart Cities','Urban Planning','Data Science'], 
        description: 'Create technologies for more efficient and livable urban environments. Looking for projects in traffic management, waste reduction, and energy optimization.',
        venue: 'City Hall Innovation Center, Toronto, Canada',
        organizer: 'Urban Development Collective',
        pictures: 8
    },
    { id: 'h7', status: 'Closed', prize: '$15,000', title: 'GameDev Marathon', teams: 500, date: '2024-09-01', tags: ['Gaming','Unity','Unreal Engine'], 
        description: 'Build and prototype your next indie game masterpiece in 48 hours. Winners received funding to develop their prototypes into full games.',
        venue: 'Digital Media Labs, Seattle, USA',
        organizer: 'Indie Game League',
        pictures: 4
    },
    { 
        id: 'h8', status: 'Open', prize: '$20,000', title: 'Open Source Contribution Sprint', teams: 400, 
        date: '2024-12-01', tags: ['Open Source','Software Development','Community'], 
        description: 'Contribute to vital open source projects and make a real impact. Mentorship available from maintainers of major projects.',
        hasFoodPasses: true, 
        passCode: 'OSCS-FOOD-4',
        venue: 'Fully Remote (Global Online)',
        organizer: 'OSS Collective',
        pictures: 1
    },
    { id: 'h9', status: 'Upcoming', prize: '$60,000', title: 'Cybersecurity Defense Challenge', teams: 1100, date: '2025-04-10', tags: ['Cybersecurity','Network Security','AI'], 
        description: 'Design robust security systems and counter cyber threats. Simulate real-world attacks and build defenses under pressure.',
        venue: 'Secure Ops Center, Munich, Germany',
        organizer: 'CyberGuard Inc.',
        pictures: 0
    },
    { 
        id: 'h10', status: 'Open', prize: '$18,000', title: 'E-commerce Next Gen', teams: 600, 
        date: '2024-11-10', tags: ['E-commerce','Web Development','UX/UI'], 
        description: 'Reimagine online shopping experiences with innovative features. Looking for projects focused on personalized recommendations and efficient supply chain integration.',
        hasFoodPasses: true, 
        passCode: 'ENG-FOOD-5',
        venue: 'Digital Innovation Hub, Dublin, Ireland',
        organizer: 'ShopTech Labs',
        pictures: 7
    }
];

// --- Global State & Utilities ---
const $ = (sel) => document.querySelector(sel);
const container = $('#hackathonList');
let hackathons = loadFromStorage();

// simple escape to avoid XSS injection
function escapeHtml(s = '') {
    return String(s).replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

// debouncer for search input
function debounce(fn, wait = 180) {
    let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); };
}

// --- Local Storage Management ---
function loadFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleHackathons));
            return sampleHackathons.slice();
        }
        const storedHackathons = JSON.parse(raw);
        const newHackathonsToAdd = sampleHackathons.filter(sample => 
            !storedHackathons.some(stored => stored.id === sample.id)
        );
        if (newHackathonsToAdd.length > 0) {
            const updatedHackathons = [...newHackathonsToAdd, ...storedHackathons];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHackathons));
            return updatedHackathons;
        }
        return storedHackathons;
    } catch (e) {
        console.error('Error reading storage:', e);
        return sampleHackathons.slice();
    }
}

function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hackathons));
}

// --- Card Rendering ---
function createCardElement(h) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.id = h.id;
    card.innerHTML = `
        <div class="card-header">
            <span class="status ${h.status.toLowerCase()}">${h.status}</span>
            <span class="prize">${escapeHtml(h.prize || '—')}</span>
        </div>
        <h3>${escapeHtml(h.title)} ${h.hasFoodPasses ? '🍽️' : ''}</h3> 
        <p class="tags">${escapeHtml((h.tags || []).join(' • '))}</p>
        <div class="card-footer">
            <span>${escapeHtml(String(h.teams))} Teams</span>
            <span>${escapeHtml(h.date || 'TBA')}</span>
        </div>
    `;
    card.addEventListener('click', () => openDetails(h.id));
    return card;
}

function renderCards(list = hackathons) {
    container.innerHTML = '';
    if (list.length === 0) {
        container.innerHTML = `<div style="text-align:center; padding: 40px; color:#94a3b8;">No hackathons match your search criteria.</div>`;
        return;
    }
    list.forEach(h => container.appendChild(createCardElement(h)));
}

// --- Search & Filter Logic ---
const searchBar = $('#searchBar');
const filterStatus = $('#filterStatus');

function filterAndRender() {
    const q = (searchBar.value || '').toLowerCase();
    const status = filterStatus.value;
    
    let list = hackathons.slice();

    if (status && status !== 'all') {
        list = list.filter(h => h.status === status);
    }

    if (q) {
        list = list.filter(h => {
            const hay = (h.title + ' ' + (h.tags || []).join(' ')).toLowerCase();
            return hay.includes(q);
        });
    }

    renderCards(list);
}

searchBar.addEventListener('input', debounce(filterAndRender, 180));
filterStatus.addEventListener('change', filterAndRender);

// --- Modal System (Unified) ---
const modalOverlay = $('#modalOverlay');
const modalContent = $('#modalContent');
const detailsCloseBtn = $('#modalClose');
detailsCloseBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });

function showModal(el) {
    el.dataset.open = "true";
    el.setAttribute('aria-hidden', 'false');
    const focusTarget = el.querySelector('button, [tabindex], input, select') || el;
    setTimeout(() => focusTarget && focusTarget.focus(), 50);
}

function closeModal() {
    modalOverlay.dataset.open = "false";
    modalOverlay.setAttribute('aria-hidden', 'true');
    modalContent.innerHTML = ''; 
}

// --- Modal: Authentication System Elements ---
const authOverlay = $('#authOverlay');
const authTitle = $('#authTitle');
const authForm = $('#authForm');
const authSubmit = $('#authSubmit');
const authMsg = $('#authMsg');
const toggleAuthModeBtn = $('#toggleAuthMode');
let isLoginMode = true; // Default state

$('#openAuthModal').addEventListener('click', openAuth);
$('#authClose').addEventListener('click', closeAuth);
authOverlay.addEventListener('click', (e) => { if (e.target === authOverlay) closeAuth(); });
$('#google-btn').addEventListener('click', () => mockSocialLogin('Google'));
$('#github-btn').addEventListener('click', () => mockSocialLogin('GitHub'));

function closeAuth() {
    authOverlay.dataset.open = "false";
    authOverlay.setAttribute('aria-hidden', 'true');
    setAuthMode(true);
}

function openAuth() {
    setAuthMode(true); 
    authForm.reset();
    authMsg.textContent = '';
    showModal(authOverlay);
}

function setAuthMode(isLogin) {
    isLoginMode = isLogin;
    authForm.reset();
    authMsg.textContent = '';
    
    if (isLogin) {
        authTitle.textContent = "Sign In to Innovertex";
        authSubmit.textContent = "Sign In";
        toggleAuthModeBtn.innerHTML = `Don't have an account? <strong>Sign Up</strong>`;
    } else {
        authTitle.textContent = "Create New Account";
        authSubmit.textContent = "Sign Up";
        toggleAuthModeBtn.innerHTML = `Already have an account? <strong>Sign In</strong>`;
    }
}

toggleAuthModeBtn.addEventListener('click', () => {
    setAuthMode(!isLoginMode);
});

function mockSocialLogin(provider) {
    authMsg.textContent = `Redirecting to ${provider} login...`;
    authMsg.style.color = 'var(--color-primary)';

    setTimeout(() => {
        alert(`Successfully logged in with ${provider}! Welcome to Innovertex 4.0.`);
        closeAuth();
    }, 1000);
}

authForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const action = isLoginMode ? 'Signing in' : 'Creating account';
    
    authMsg.textContent = `${action}...`;
    authMsg.style.color = 'var(--color-primary)'; 
    
    setTimeout(() => {
        if (isLoginMode) {
            alert('✅ Sign In successful! Welcome back!');
        } else {
            alert('✅ Account created successfully! Please check your email.');
        }
        closeAuth();
    }, 1500);
});


// --- Modal: Registration System Elements ---
const registerOverlay = $('#registerOverlay');
const registerForm = $('#registerForm');
const teamMembersContainer = $('#teamMembersContainer');
const addMemberBtn = $('#addMemberBtn');
const registerMsg = $('#registerMsg');
let memberCount = 0;
let currentHackathonId = null; 

$('#registerClose').addEventListener('click', closeRegisterModal);
registerOverlay.addEventListener('click', (e) => { if (e.target === registerOverlay) closeRegisterModal(); });

function closeRegisterModal() {
    registerOverlay.dataset.open = "false";
    registerOverlay.setAttribute('aria-hidden', 'true');
    registerForm.reset();
    teamMembersContainer.innerHTML = '';
    memberCount = 0;
    addMemberBtn.style.display = 'block'; 
}

function addTeamMemberField() {
    if (memberCount >= 3) { 
        alert("Maximum of 3 additional team members allowed.");
        return;
    }
    memberCount++;
    const memberDiv = document.createElement('div');
    memberDiv.className = 'form-group team-member';
    memberDiv.innerHTML = `
        <h4 style="font-size:1rem; margin-top:10px; margin-bottom:5px; color:var(--color-text-body);">Member #${memberCount}</h4>
        <div class="split">
            <input type="text" name="member${memberCount}Name" placeholder="Full Name*" required>
            <input type="email" name="member${memberCount}Email" placeholder="Email ID*" required>
        </div>
        <button type="button" class="btn-text remove-member" data-member-id="${memberCount}" style="padding: 0; margin-top: 5px; color: #dc2626; font-size: 0.8rem; text-align: left;">Remove Member</button>
        <hr style="border: 0; border-top: 1px solid var(--color-bg-light); margin: 10px 0;">
    `;
    teamMembersContainer.appendChild(memberDiv);

    if (memberCount >= 3) {
        addMemberBtn.style.display = 'none';
    }
}

addMemberBtn.addEventListener('click', addTeamMemberField);
teamMembersContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-member')) {
        e.target.closest('.team-member').remove();
        
        let index = 1;
        document.querySelectorAll('.team-member').forEach(member => {
            member.querySelector('h4').textContent = `Member #${index}`;
            member.querySelector(`input[name^="member"]`).name = `member${index}Name`;
            member.querySelector(`input[name$="Email"]`).name = `member${index}Email`;
            member.querySelector('.remove-member').dataset.memberId = index;
            index++;
        });
        
        memberCount--;
        addMemberBtn.style.display = 'block';
    }
});

// Handle Registration Form Submission
registerForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const h = hackathons.find(x => x.id === currentHackathonId);
    if (!h) return;

    const fm = new FormData(registerForm);
    const teamName = fm.get('teamName'); 

    if (!teamName || teamName.trim() === '') {
        registerMsg.textContent = 'Please provide a Team Name.';
        registerMsg.style.color = '#dc2626'; 
        return;
    }

    registerMsg.textContent = 'Processing registration...';
    registerMsg.style.color = 'var(--color-primary)'; 

    setTimeout(() => {
        let confirmationMessage = `🎉 Success! Team "${teamName}" (Leader: ${fm.get('leaderName')}) registered for "${h.title}".`;
        
        if (h.hasFoodPasses) {
            confirmationMessage += `\n\n🍽️ Digital Food Pass Enabled! Your Team's Pass Code is: ${h.passCode}.`;
            confirmationMessage += `\n(In a real app, this would be personalized for each team member.)`;
        }

        alert(confirmationMessage);
        closeRegisterModal();
    }, 1500);
});

// --- Modal: Hackathon Details (The Full-Screen View) ---
function openDetails(id) {
    const h = hackathons.find(x => x.id === id);
    if (!h) return;
    
    currentHackathonId = h.id; // Store ID for registration button

    // Mock Gallery Images (shows mock placeholders)
    const galleryHtml = Array.from({ length: h.pictures || 0 }).map((_, i) => `
        <div class="gallery-item">
            Past Event Photo ${i + 1}
        </div>
    `).join('');
    
    // Main HTML Structure for the new Detail Page
    modalContent.innerHTML = `
        <div class="detail-header">
            <span class="status ${h.status.toLowerCase()}" style="font-size:1.1rem; padding: 5px 15px; border-radius: 4px; background: white; border: 1px solid var(--color-border);">${h.status}</span>
            <h1 style="color:var(--color-text-dark); margin-top:10px; font-size: 2.2rem;">${escapeHtml(h.title)}</h1>
            <p class="muted" style="font-size:1.1rem;">${escapeHtml((h.tags || []).join(' • '))}</p>
        </div>

        <div class="detail-grid">
            
            <div class="left-content">
                
                <h3 style="color:var(--color-primary);">Description</h3>
                <p style="margin-top:10px; font-size:1rem; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(h.description || 'No detailed description provided.')}</p>

                <h3 style="color:var(--color-primary); margin-top: 30px;">Venue & Organizer</h3>
                <div class="detail-venue">
                    <strong>📍 Location:</strong>
                    <span>${escapeHtml(h.venue || 'TBD (Check back soon)')}</span>
                    
                    <strong style="margin-top: 15px;">🧑‍💻 Organizer:</strong>
                    <span>${escapeHtml(h.organizer || 'Hackathon Host')}</span>
                </div>

                <div class="detail-gallery">
                    <h3 style="color:var(--color-secondary); margin-bottom: 15px;">Organizer Past Event Pictures (${h.pictures || 0} Photos)</h3>
                    ${h.pictures > 0 ? `
                        <div class="gallery-grid">
                            ${galleryHtml}
                        </div>
                        <p style="font-size:0.9rem; margin-top:15px; color:#666;">*These are mock placeholders representing the organizer's past work.</p>
                    ` : '<p>The organizer hasn\'t shared any public past event photos yet. This helps in keeping the event focus clear.</p>'}
                </div>

                ${h.hasFoodPasses ? `
                    <div id="qrCodeDisplay" style="text-align:center; padding: 20px 0; border-top: 1px solid var(--color-border); margin-top: 30px; display: none;">
                        <p style="font-weight: 700; color: #10b981; margin-bottom: 10px;">Your Digital Food Pass</p>
                        <div id="qrcode-mock" style="width:150px; height:150px; background: var(--color-bg-light); border: 2px solid #000; margin: 15px auto; border-radius: 5px; display: flex; justify-content: center; align-items: center; font-weight: bold; font-size: 0.8rem; color: var(--color-text-dark);">
                            ${escapeHtml(h.passCode || 'MOCK-QR-DATA')}
                        </div>
                        <p style="font-size: 1.2rem; font-weight: 700; color: var(--color-primary); margin-top: 5px;">${escapeHtml(h.passCode || 'N/A')}</p>
                        <p class="muted" style="font-size: 0.9rem;">Show this to catering staff for redemption.</p>
                    </div>
                ` : ''}

            </div>

            <div class="right-sidebar">
                <div class="register-box">
                    <h3 style="color:var(--color-secondary);">${escapeHtml(h.prize)} Prize Pool</h3>
                    <p style="margin-bottom: 10px;">Submission Deadline: <strong>${escapeHtml(h.date || 'TBA')}</strong></p>
                    
                    <div class="detail-stats">
                        <p><strong>${escapeHtml(String(h.teams))}</strong> Teams Registered</p>
                        <p><strong>Max 4</strong> Members per team</p>
                    </div>

                    <button id="modalJoin" class="btn-primary" style="width:100%; font-size: 1.1rem; padding: 15px;" ${h.status !== 'Open' ? 'disabled' : ''}>
                        ${h.status === 'Open' ? 'Register Your Team Now!' : 'Registration Closed'}
                    </button>
                    <p style="font-size: 0.9rem; margin-top: 10px; color: #666;">*Sign in required before registration.</p>
                    
                    ${h.hasFoodPasses && h.status === 'Open' ? `
                        <button id="viewFoodPass" class="btn-outline" style="width:100%; margin-top: 10px;">View QR Food Pass</button>
                    ` : ''}
                </div>
            </div>

        </div>
    `;

    // Attach listener to the new Registration Button
    $('#modalJoin').addEventListener('click', () => { 
        $('#registerTitle').textContent = `Register for ${h.title}`;
        closeModal(); 
        closeRegisterModal(); 
        showModal(registerOverlay); 
    });
    
    // Food Pass Button Listener (if it exists)
    const viewPassBtn = $('#viewFoodPass');
    if (viewPassBtn) {
        viewPassBtn.addEventListener('click', () => {
            const qrDisplay = $('#qrCodeDisplay');
            if (qrDisplay.style.display === 'none') {
                qrDisplay.style.display = 'block';
                viewPassBtn.textContent = 'Hide QR Food Pass';
                viewPassBtn.classList.remove('btn-outline');
                viewPassBtn.classList.add('btn-dark'); 
            } else {
                qrDisplay.style.display = 'none';
                viewPassBtn.textContent = 'View QR Food Pass';
                viewPassBtn.classList.remove('btn-dark');
                viewPassBtn.classList.add('btn-outline');
            }
        });
    }

    showModal(modalOverlay);
}

// --- Modal: Host Event Form ---
const hostOverlay = $('#hostOverlay');
const hostForm = $('#hostForm');
const hostMsg = $('#hostMsg');

$('#openHostEvent').addEventListener('click', openHost);
$('#hostBtn2').addEventListener('click', openHost);
$('#hostClose').addEventListener('click', closeHost);
$('#hostCancel').addEventListener('click', (e) => { e.preventDefault(); closeHost(); });

function openHost() {
    hostForm.reset();
    hostMsg.textContent = '';
    showModal(hostOverlay);
}

function closeHost() {
    hostOverlay.dataset.open = "false";
    hostOverlay.setAttribute('aria-hidden', 'true');
}

// Handle Host Form Submission 
hostForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const fm = new FormData(hostForm);
    const title = (fm.get('title') || '').trim();
    
    if (!title) {
        hostMsg.textContent = 'Please provide a title.';
        hostMsg.style.color = '#dc2626'; 
        return;
    }

    const id = 'h' + Date.now();
    const newH = { 
        id, 
        title, 
        prize: (fm.get('prize') || '').trim() || '—',
        tags: (fm.get('tags') || '').split(',').map(s => s.trim()).filter(Boolean),
        teams: Number(fm.get('teams')) || 0,
        date: fm.get('date') || 'TBA',
        status: fm.get('status') || 'Open',
        description: fm.get('description') || 'Hosted via the Innovertex platform.',
        hasFoodPasses: fm.get('allowFoodPasses') === 'on', 
        passCode: fm.get('foodPassCode') || null,
        venue: 'To be determined (Online/Offline)',
        organizer: 'Local Host Group',
        // --- UPDATED: Capture image count ---
        pictures: Number(fm.get('imageCount')) || 0 
        // --- END UPDATED ---
    };
    
    hackathons.unshift(newH);
    saveToStorage();
    filterAndRender();
    
    hostMsg.textContent = '🎉 Event created successfully!';
    hostMsg.style.color = '#16a34a'; 
    
    setTimeout(() => { closeHost(); hostMsg.textContent = ''; }, 1500);
});


// --- Modal: Sponsorship/Catering Elements (Vendor Logistics) ---
const sponsorOverlay = $('#sponsorOverlay');
const sponsorForm = $('#sponsorForm');
const sponsorMsg = $('#sponsorMsg');
const eventSelect = $('#eventSelect'); 

$('#openSponsorModal').addEventListener('click', openSponsor); 
$('#sponsorClose').addEventListener('click', closeSponsor);
$('#sponsorCancel').addEventListener('click', (e) => { e.preventDefault(); closeSponsor(); });
sponsorOverlay.addEventListener('click', (e) => { if (e.target === sponsorOverlay) closeSponsor(); });

function populateEventDropdown() {
    // Show events that are Open or Upcoming
    const availableEvents = hackathons.filter(h => h.status === 'Open' || h.status === 'Upcoming');

    eventSelect.innerHTML = '<option value="" disabled selected>— Select an event you are hosting —</option>';
    
    availableEvents.forEach(h => {
        const option = document.createElement('option');
        option.value = h.id;
        option.textContent = `${h.title} (${h.date})`;
        eventSelect.appendChild(option);
    });
}

function openSponsor() {
    sponsorForm.reset();
    sponsorMsg.textContent = '';
    populateEventDropdown(); 
    showModal(sponsorOverlay);
}

function closeSponsor() {
    sponsorOverlay.dataset.open = "false";
    sponsorOverlay.setAttribute('aria-hidden', 'true');
}

// Handle Sponsorship Form Submission
sponsorForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const fm = new FormData(sponsorForm);
    
    const eventId = fm.get('eventId');
    const event = hackathons.find(h => h.id === eventId);

    if (!event) {
        sponsorMsg.textContent = 'Please select a valid event.';
        sponsorMsg.style.color = '#dc2626';
        return;
    }

    sponsorMsg.textContent = `Posting request for ${event.title}...`;
    sponsorMsg.style.color = 'var(--color-primary)';
    
    setTimeout(() => {
        let successMessage = `✅ Vendor Logistics Request posted successfully for "${event.title}"!`;
        successMessage += `\n\nDetails: ${fm.get('headcount')} headcount, ${fm.get('mealType')} meals needed.`;
        successMessage += `\nTarget Budget: ${fm.get('budget')}`;
        
        alert(successMessage);
        closeSponsor();
    }, 1500);
});


// --- Global Event Listeners & Initializers ---

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modalOverlay.dataset.open === "true") closeModal();
        if (hostOverlay.dataset.open === "true") closeHost();
        if (registerOverlay.dataset.open === "true") closeRegisterModal();
        if (sponsorOverlay.dataset.open === "true") closeSponsor(); 
        if (authOverlay.dataset.open === "true") closeAuth(); 
    }
});

$('#exploreBtn').addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('.featured').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelector('a[href="#support-section"]').addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('.support-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

$('#year').textContent = new Date().getFullYear();

// Initial card load
renderCards(hackathons);