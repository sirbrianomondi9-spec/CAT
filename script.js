@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Poppins', sans-serif; background: #0f172a; color: #e2e8f0; min-height: 100vh; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
.text-center { text-align: center; }

.rainbow-text {
    background: linear-gradient(90deg, #ff3366, #9966ff, #3399ff, #00ccff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 700;
}

/* Hero */
.hero { position: relative; height: 70vh; overflow: hidden; border-radius: 0 0 30px 30px; }
.hero-content { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center; z-index: 3; width: 100%; }
.tagline { font-size: 1.6rem; margin: 1.2rem 0; color: #cbd5e1; }
.cta-btn { background: #6366f1; color: white; padding: 1rem 2.5rem; border-radius: 50px; text-decoration: none; font-size: 1.3rem; box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4); transition: 0.3s; }
.cta-btn:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(99, 102, 241, 0.6); }

.slide img { width: 100%; height: 70vh; object-fit: cover; filter: brightness(0.55); }
.dots { position: absolute; bottom: 25px; left: 50%; transform: translateX(-50%); }

/* Nav */
.glass-nav { position: fixed; top: 0; width: 100%; background: rgba(15,23,42,0.85); backdrop-filter: blur(12px); z-index: 1000; border-bottom: 1px solid rgba(99,102,241,0.2); }
.nav-container { display: flex; justify-content: space-between; align-items: center; padding: 1.2rem 0; }
.glass-nav a { color: white; padding: 0.8rem 1.5rem; border-radius: 30px; text-decoration: none; transition: 0.3s; }
.glass-nav a:hover { background: rgba(99,102,241,0.3); }

/* Cards & Layout */
.card { background: rgba(30,41,59,0.7); backdrop-filter: blur(12px); border-radius: 20px; padding: 2.5rem; margin: 3rem 0; border: 1px solid rgba(99,102,241,0.3); }

/* Tabs */
.tabs { display: flex; margin-bottom: 2rem; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.3); }
.tab-btn { flex: 1; padding: 1.3rem; background: rgba(30,41,59,0.9); border: none; color: white; font-size: 1.2rem; cursor: pointer; transition: 0.3s; }
.tab-btn.active { background: #6366f1; font-weight: 600; }

/* Flights */
.flight-list { display: grid; gap: 1.5rem; margin: 2rem 0; }
.flight-item { background: rgba(15,23,42,0.8); padding: 1.8rem; border-radius: 16px; border: 1px solid rgba(99,102,241,0.3); transition: 0.3s; }
.flight-item:hover { transform: translateY(-5px); box-shadow: 0 10px 25px rgba(0,0,0,0.3); }

/* Hotels - Smaller & Richer */
.hotel-gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin: 2rem 0; }
.hotel-card { background: rgba(15,23,42,0.8); border-radius: 16px; overflow: hidden; border: 1px solid rgba(99,102,241,0.3); transition: 0.3s; }
.hotel-card:hover { transform: translateY(-8px); box-shadow: 0 15px 35px rgba(0,0,0,0.4); }
.hotel-slideshow { height: 180px; overflow: hidden; position: relative; }
.hotel-slide { width: 100%; height: 100%; object-fit: cover; display: none; }
.hotel-slide.active { display: block; }
.hotel-info { padding: 1.5rem; }
.hotel-desc { font-size: 0.95rem; color: #cbd5e1; margin: 0.8rem 0; line-height: 1.5; }

/* Shared */
.price { font-size: 1.3rem; font-weight: bold; color: #34d399; }
.discount { color: #fbbf24; font-weight: bold; font-size: 1.1rem; }
.book-btn { background: #10b981; color: white; border: none; padding: 0.9rem 1.8rem; border-radius: 10px; cursor: pointer; margin-top: 1rem; font-weight: 600; transition: 0.3s; }
.book-btn:hover { background: #059669; transform: scale(1.05); }

/* Forms */
.form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.2rem; margin: 2.5rem 0; }
input, select { padding: 1.1rem; background: rgba(15,23,42,0.8); border: 1px solid rgba(99,102,241,0.4); border-radius: 12px; color: white; font-size: 1rem; }
.submit-btn, .download-btn { width: 100%; padding: 1.3rem; background: #6366f1; color: white; border: none; border-radius: 12px; font-size: 1.3rem; cursor: pointer; margin-top: 1rem; transition: 0.3s; }
.submit-btn:hover, .download-btn:hover { background: #4f46e5; transform: translateY(-2px); }

/* Receipt */
.amount { font-size: 2rem; margin: 2rem 0; }

/* Footer */
footer { background: #020617; padding: 2.5rem 0; text-align: center; margin-top: 5rem; font-size: 0.95rem; color: #94a3b8; }

/* Responsive */
@media (max-width: 768px) {
    .hero { height: 60vh; }
    .slide img { height: 60vh; }
    .tagline { font-size: 1.3rem; }
    .hotel-gallery { grid-template-columns: 1fr; }
    .nav-container ul { display: flex; gap: 1rem; }
}