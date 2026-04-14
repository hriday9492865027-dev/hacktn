/**
 * Demon Slayer Hackathon - Script Initialization
 * Logical Sections:
 * 1. Library Initializations (AOS, Particles.js)
 * 2. Event Listeners
 * 3. Custom Functions
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. AOS (Animate On Scroll) Initialization
       ========================================== */
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true, // Animations happen once
        mirror: false
    });

    /* ==========================================
       2. Particles.js Initialization
       ========================================== */
    // Configuring "Fire Embers" effect
    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": 80,
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": ["#FF4500", "#FF0000", "#FBBF24"] // Orange-red, Red, Flame Yellow
            },
            "shape": {
                "type": "circle"
            },
            "opacity": {
                "value": 0.6,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 1,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 4,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 2,
                    "size_min": 0.3,
                    "sync": false
                }
            },
            "line_linked": {
                "enable": false
            },
            "move": {
                "enable": true,
                "speed": 2,
                "direction": "top", // Drift upwards
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
                "attract": {
                    "enable": false,
                    "rotateX": 600,
                    "rotateY": 1200
                }
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "bubble"
                },
                "onclick": {
                    "enable": true,
                    "mode": "repulse"
                },
                "resize": true
            },
            "modes": {
                "bubble": {
                    "distance": 200,
                    "size": 6,
                    "duration": 2,
                    "opacity": 1,
                    "speed": 3
                },
                "repulse": {
                    "distance": 200,
                    "duration": 0.4
                }
            }
        },
        "retina_detect": true
    });

    /* ==========================================
       3. Navbar Scroll Effect
       ========================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const enlistmentForm = document.getElementById('enlistment-form');
    const teamSizeSelect = document.getElementById('team-size');
    const membersContainer = document.getElementById('members-container');

    const updateMemberFields = (size) => {
        const totalMembers = parseInt(size);
        membersContainer.innerHTML = ''; // Clear existing members

        // We need fields for Member-1, Member-2, Member-3 (Total - 1)
        for (let i = 1; i < totalMembers; i++) {
            const memberBlock = document.createElement('div');
            memberBlock.className = 'member-section';
            memberBlock.innerHTML = `
                <div class="section-divider">MEMBER-${i} DETAILS</div>
                <div class="field-box full-width" style="margin-bottom: 20px;">
                    <label>MEMBER-${i} NAME</label>
                    <input type="text" name="member_${i}_name" placeholder="FULL NAME" required>
                </div>
                <div class="form-grid-3">
                    <div class="field-box">
                        <label>BRANCH</label>
                        <select name="member_${i}_branch" required>
                            <option value="" disabled selected>Select Branch</option>
                            <option value="CS">CS</option>
                            <option value="CSE">CSE</option>
                            <option value="ECE">ECE</option>
                            <option value="ECM">ECM</option>
                            <option value="CIVIL">CIVIL</option>
                            <option value="AI">AI</option>
                            <option value="AI&DS">AI&DS</option>
                            <option value="DS">DS</option>
                            <option value="MECH">MECH</option>
                            <option value="EEE">EEE</option>
                        </select>
                    </div>
                    <div class="field-box">
                        <label>PHONE NO.</label>
                        <input type="tel" name="member_${i}_phone" placeholder="PHONE" required>
                    </div>
                    <div class="field-box">
                        <label>EMAIL ID</label>
                        <input type="email" name="member_${i}_email" placeholder="EMAIL" required>
                    </div>
                </div>
            `;
            membersContainer.appendChild(memberBlock);
        }
    };

    if (teamSizeSelect) {
        // Initialize with default value (2)
        updateMemberFields(teamSizeSelect.value);

        // Listen for changes
        teamSizeSelect.addEventListener('change', (e) => {
            updateMemberFields(e.target.value);
        });
    }

    if (enlistmentForm) {
        enlistmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('Slayer Corps enlisted! Transmitting via Kasugai Crow...');
            alert('Slayer Corps enlisted successfully! Prepare for Final Selection.');
        });
    }

    /* ==========================================
       5. Smooth Scrolling Fallback
       ========================================== */
    // CSS already handles this with scroll-behavior: smooth, 
    // but we can ensure internal links work perfectly.
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    /* ==========================================
       6. Custom Cursor Follower
       ========================================== */
    const cursorFollower = document.querySelector('.cursor-follower');
    if (cursorFollower) {
        document.addEventListener('mousemove', (e) => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        });
    }

});
