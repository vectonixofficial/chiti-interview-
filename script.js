/* ============================================
   MY CHITI INTERVIEW — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ─── Firebase Config & Init ───────────
  // Paste your Firebase Web App configuration here:
  const firebaseConfig = {
    apiKey: "AIzaSyDhicICzt8T-UDY5yX0obV5SweCayGnOfo",
    authDomain: "my-chiti-interview-web.firebaseapp.com",
    projectId: "my-chiti-interview-web",
    storageBucket: "my-chiti-interview-web.firebasestorage.app",
    messagingSenderId: "717038144293",
    appId: "1:717038144293:web:06b040ba7a9a9401a8e8cc",
    measurementId: "G-X2XVFS2NZV"
  };

  let isFirebaseReady = false;
  if (typeof firebase !== 'undefined' && firebaseConfig.apiKey !== "YOUR_API_KEY") {
    try {
      firebase.initializeApp(firebaseConfig);
      isFirebaseReady = true;
      console.log('✅ Firebase SDK initialized');
    } catch (e) {
      console.warn('⚠️ Firebase SDK initialization failed:', e.message);
    }
  }

  // ─── Navigation ───────────────────────
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('navHamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  // Scroll effect on navbar
  const handleNavScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // Mobile menu toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');

  const updateActiveNavLink = () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  // ─── Scroll Reveal Animations ─────────
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );
  revealElements.forEach(el => revealObserver.observe(el));

  // ─── Scroll to Top Button ────────────
  const scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── Difficulty Selector ──────────────
  const difficultyOptions = document.querySelectorAll('.difficulty-option');
  difficultyOptions.forEach(option => {
    option.addEventListener('click', () => {
      difficultyOptions.forEach(o => o.classList.remove('active'));
      option.classList.add('active');
    });
  });

  // ─── Filter Tags Toggle ──────────────
  const filterTags = document.querySelectorAll('.filter-tag');
  filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
      filterTags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');

      // Filter questions based on tag
      const selectedTag = tag.textContent.trim();
      const questions = document.querySelectorAll('.question-item');
      questions.forEach(q => {
        if (selectedTag === 'All') {
          q.style.display = '';
          return;
        }
        const tags = q.querySelectorAll('.question-tag');
        const match = Array.from(tags).some(t => t.textContent.trim() === selectedTag);
        q.style.display = match ? '' : 'none';
      });
    });
  });

  // ─── Question Bookmark Toggle ────────
  const bookmarks = document.querySelectorAll('.question-bookmark');
  bookmarks.forEach(bm => {
    bm.addEventListener('click', (e) => {
      e.stopPropagation();
      bm.classList.toggle('active');
      bm.textContent = bm.classList.contains('active') ? '★' : '☆';
    });
    bm.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        bm.click();
      }
    });
  });

  // ─── Question Search ─────────────────
  const searchInput = document.getElementById('questionSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      const questions = document.querySelectorAll('.question-item');
      questions.forEach(q => {
        const title = q.querySelector('.question-item-title').textContent.toLowerCase();
        const tags = Array.from(q.querySelectorAll('.question-tag')).map(t => t.textContent.toLowerCase()).join(' ');
        q.style.display = (title.includes(query) || tags.includes(query)) ? '' : 'none';
      });
    });
  }

  // ─── Filter Buttons Toggle ───────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
    });
  });

  // ─── Resume Upload ───────────────────
  const resumeUpload = document.getElementById('resumeUpload');
  const resumeFileInput = document.getElementById('resumeFileInput');

  if (resumeUpload && resumeFileInput) {
    resumeUpload.addEventListener('click', () => resumeFileInput.click());

    resumeUpload.addEventListener('dragover', (e) => {
      e.preventDefault();
      resumeUpload.classList.add('dragover');
    });

    resumeUpload.addEventListener('dragleave', () => {
      resumeUpload.classList.remove('dragover');
    });

    resumeUpload.addEventListener('drop', (e) => {
      e.preventDefault();
      resumeUpload.classList.remove('dragover');
      const file = e.dataTransfer.files[0];
      if (file) handleResumeUpload(file);
    });

    resumeFileInput.addEventListener('change', () => {
      const file = resumeFileInput.files[0];
      if (file) handleResumeUpload(file);
    });
  }

  function handleResumeUpload(file) {
    const validTypes = ['.pdf', '.docx', '.doc', '.txt'];
    const ext = '.' + file.name.split('.').pop().toLowerCase();
    if (!validTypes.includes(ext)) {
      alert('Please upload a PDF, DOCX, or TXT file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be under 5MB.');
      return;
    }

    // Show upload success
    const uploadTitle = resumeUpload.querySelector('.upload-title');
    const uploadSubtitle = resumeUpload.querySelector('.upload-subtitle');
    const uploadIcon = resumeUpload.querySelector('.upload-icon');
    
    uploadIcon.innerHTML = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
    uploadIcon.style.background = 'var(--success-bg)';
    uploadIcon.style.color = 'var(--success)';
    uploadTitle.textContent = file.name;
    uploadSubtitle.textContent = `Uploaded successfully — ${(file.size / 1024).toFixed(1)} KB`;

    // Animate ATS score
    animateATSScore();
  }

  function animateATSScore() {
    const scoreEl = document.querySelector('.ats-score-value');
    if (!scoreEl) return;
    
    let current = 0;
    const target = 78;
    const step = target / 40;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      scoreEl.textContent = Math.round(current);
    }, 30);
  }

  // ─── Pricing Toggle ──────────────────
  const toggleSwitch = document.getElementById('toggleSwitch');
  const monthlyLabel = document.getElementById('monthlyLabel');
  const annualLabel = document.getElementById('annualLabel');
  const pricingAmounts = document.querySelectorAll('.pricing-amount');

  if (toggleSwitch) {
    toggleSwitch.addEventListener('click', () => {
      toggleSwitch.classList.toggle('active');
      const isAnnual = toggleSwitch.classList.contains('active');

      monthlyLabel.classList.toggle('active', !isAnnual);
      annualLabel.classList.toggle('active', isAnnual);

      pricingAmounts.forEach(el => {
        const value = isAnnual ? el.dataset.annual : el.dataset.monthly;
        el.textContent = Number(value).toLocaleString('en-IN');
      });
    });

    toggleSwitch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleSwitch.click();
      }
    });
  }

  // ─── FAQ Accordion ────────────────────
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const content = item.querySelector('.faq-answer-content');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all
      faqItems.forEach(fi => {
        fi.classList.remove('active');
        fi.querySelector('.faq-answer').style.maxHeight = '0';
        fi.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if it was closed)
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = content.scrollHeight + 24 + 'px';
        question.setAttribute('aria-expanded', 'true');
      }
    });

    question.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        question.click();
      }
    });
  });

  // ─── Smooth Scroll for Anchor Links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // ─── Counter Animation ───────────────
  const countElements = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          animateCounter(el, target);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  countElements.forEach(el => counterObserver.observe(el));

  function animateCounter(el, target) {
    let current = 0;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.round(current).toLocaleString('en-IN') + '+';
    }, stepTime);
  }

  // ─── Start Mock Interview Button ─────
  const startMockBtn = document.getElementById('startMockBtn');
  if (startMockBtn) {
    startMockBtn.addEventListener('click', () => {
      const activeLevel = document.querySelector('.difficulty-option.active');
      const level = activeLevel ? activeLevel.dataset.level : 'intermediate';
      
      // Visual feedback
      startMockBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>
        Starting ${level.charAt(0).toUpperCase() + level.slice(1)} Interview…
      `;
      startMockBtn.disabled = true;

      setTimeout(() => {
        startMockBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          Interview Ready!
        `;
        startMockBtn.style.background = 'var(--success)';
        startMockBtn.style.boxShadow = '0 4px 14px rgba(16,185,129,0.3)';

        setTimeout(() => {
          startMockBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Start Mock Interview
          `;
          startMockBtn.disabled = false;
          startMockBtn.style.background = '';
          startMockBtn.style.boxShadow = '';
        }, 2500);
      }, 2000);
    });
  }

  // ─── Keyboard spin animation ──────────
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);

  // ─── Category card hover ripple ───────
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const name = card.querySelector('.category-name').textContent;
      // Smooth scroll to question bank with filter
      const qSection = document.getElementById('question-bank');
      if (qSection) {
        const navHeight = navbar.offsetHeight;
        const targetPos = qSection.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // ─── Performance Chart Tooltips ───────
  document.querySelectorAll('.bar-chart-bar').forEach(bar => {
    bar.addEventListener('mouseenter', () => {
      const height = bar.style.height;
      const value = parseInt(height, 10);
      bar.title = `Score: ${value}%`;
    });
  });

  // ─── ATS Circle Animation on Scroll ──
  const atsCircle = document.querySelector('.score-circle');
  if (atsCircle) {
    const atsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            atsCircle.style.transition = 'stroke-dashoffset 1.5s ease-out';
            atsCircle.style.strokeDashoffset = '143';
            atsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    atsObserver.observe(atsCircle);
  }

  // ─── Lazy load initial state ──────────
  // Set initial ATS circle to no progress, animate on scroll
  if (atsCircle) {
    atsCircle.style.strokeDashoffset = '408';
    atsCircle.style.transition = 'none';
    
    setTimeout(() => {
      atsCircle.style.transition = 'stroke-dashoffset 1.5s ease-out';
    }, 100);
  }

  // ─── Auth Modal Toggle & Controls ───────
  const authModal = document.getElementById('authModal');
  const authModalClose = document.getElementById('authModalClose');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const tabLoginBtn = document.getElementById('tabLoginBtn');
  const tabSignupBtn = document.getElementById('tabSignupBtn');

  const openAuthModal = (tab = 'login') => {
    authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    switchTab(tab);
  };

  const closeAuthModal = () => {
    authModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  const switchTab = (tab) => {
    if (tab === 'login') {
      tabLoginBtn.classList.add('active');
      tabSignupBtn.classList.remove('active');
      loginForm.classList.add('active');
      signupForm.classList.remove('active');
    } else {
      tabSignupBtn.classList.add('active');
      tabLoginBtn.classList.remove('active');
      signupForm.classList.add('active');
      loginForm.classList.remove('active');
    }
  };

  // Event Listeners for Nav buttons
  document.querySelectorAll('.nav-login-btn, .btn-secondary[style*="text-align:center;"]').forEach(btn => {
    if (btn.textContent.trim() === 'Log In') {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openAuthModal('login');
      });
    }
  });

  document.querySelectorAll('.nav-signup-btn, .btn-primary[style*="text-align:center;"], .pricing-card button').forEach(btn => {
    const text = btn.textContent.toLowerCase();
    if (text.includes('get started') || text.includes('sign up') || text.includes('trial') || text.includes('free')) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openAuthModal('signup');
      });
    }
  });

  if (authModalClose) {
    authModalClose.addEventListener('click', closeAuthModal);
  }

  if (authModal) {
    authModal.addEventListener('click', (e) => {
      if (e.target === authModal) closeAuthModal();
    });
  }

  if (tabLoginBtn && tabSignupBtn) {
    tabLoginBtn.addEventListener('click', () => switchTab('login'));
    tabSignupBtn.addEventListener('click', () => switchTab('signup'));
  }

  // Handle forms submits (Firebase Auth with local fallback)
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;

      if (isFirebaseReady) {
        firebase.auth().signInWithEmailAndPassword(email, password)
          .then(async (userCredential) => {
            const idToken = await userCredential.user.getIdToken();
            localStorage.setItem('accessToken', idToken);
            alert(`Logged in successfully as ${userCredential.user.email}!`);
            closeAuthModal();
            window.location.reload();
          })
          .catch((error) => {
            alert('Login failed: ' + error.message);
          });
      } else {
        alert(`[Mock Login] Logging in with: ${email}. Add your Firebase Config in script.js to connect to real auth.`);
        closeAuthModal();
      }
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('signupEmail').value;
      const password = document.getElementById('signupPassword').value;
      const name = document.getElementById('signupName').value;

      if (isFirebaseReady) {
        firebase.auth().createUserWithEmailAndPassword(email, password)
          .then(async (userCredential) => {
            await userCredential.user.updateProfile({ displayName: name });
            const idToken = await userCredential.user.getIdToken();
            localStorage.setItem('accessToken', idToken);
            alert(`Account created successfully for ${name}!`);
            closeAuthModal();
            window.location.reload();
          })
          .catch((error) => {
            alert('Registration failed: ' + error.message);
          });
      } else {
        alert(`[Mock Signup] Welcome ${name}! Account registered successfully. Add your Firebase Config in script.js to connect to real auth.`);
        closeAuthModal();
      }
    });
  }

  const googleAuthBtn = document.getElementById('googleAuthBtn');
  if (googleAuthBtn) {
    googleAuthBtn.addEventListener('click', () => {
      if (isFirebaseReady) {
        const provider = new firebase.auth.GoogleAuthProvider();
        firebase.auth().signInWithPopup(provider)
          .then(async (result) => {
            const idToken = await result.user.getIdToken();
            localStorage.setItem('accessToken', idToken);
            alert(`Logged in via Google as ${result.user.email}!`);
            closeAuthModal();
            window.location.reload();
          })
          .catch((error) => {
            alert('Google Auth failed: ' + error.message);
          });
      } else {
        alert("Redirecting to local Google Authentication / Passport Auth...");
        window.location.href = "/api/auth/google";
      }
    });
  }

  // Update navbar state if logged in
  const token = localStorage.getItem('accessToken');
  if (token) {
    const loginBtn = document.querySelector('.nav-login-btn');
    const signupBtn = document.querySelector('.nav-signup-btn');
    if (loginBtn && signupBtn) {
      loginBtn.textContent = 'Log Out';
      loginBtn.setAttribute('href', '#');
      loginBtn.className = 'btn btn-ghost nav-logout-btn';
      loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (isFirebaseReady) {
          firebase.auth().signOut().then(() => {
            localStorage.removeItem('accessToken');
            window.location.reload();
          });
        } else {
          localStorage.removeItem('accessToken');
          window.location.reload();
        }
      });
      
      signupBtn.textContent = 'Dashboard';
      signupBtn.setAttribute('href', '#dashboard');
    }
  }

  console.log('🎯 My Chiti Interview — Ready');
});
