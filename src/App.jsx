import { useState, useContext, createContext, useReducer, useMemo, useCallback } from "react";

// ─── CSS ────────────────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@700&display=swap');

  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{
    --red:#D72638;--red-dark:#A81B2A;--red-light:#FDE8EA;
    --blue:#0F4C81;--blue-light:#E8F0F9;
    --teal:#2EC4B6;--teal-light:#E4F8F7;
    --bg:#F8FAFC;--surface:#FFFFFF;--text:#1E293B;
    --text-muted:#64748B;--border:#E2E8F0;
    --success:#22C55E;--success-light:#F0FDF4;
    --warning:#F59E0B;--warning-light:#FFFBEB;
    --shadow:0 1px 3px rgba(0,0,0,.08),0 1px 2px rgba(0,0,0,.04);
    --shadow-md:0 4px 6px rgba(0,0,0,.07),0 2px 4px rgba(0,0,0,.04);
    --shadow-lg:0 10px 25px rgba(0,0,0,.1),0 4px 10px rgba(0,0,0,.06);
    --radius:8px;--radius-lg:14px;--radius-xl:20px;
    --transition:all .2s ease;
  }
  body{font-family:'Inter',sans-serif;background:var(--bg);color:var(--text);line-height:1.6}
  img{max-width:100%;display:block}
  button{cursor:pointer;font-family:'Inter',sans-serif}
  input,select,textarea{font-family:'Inter',sans-serif}
  a{color:inherit;text-decoration:none}

  /* Layout */
  .app-shell{min-height:100vh;display:flex;flex-direction:column}
  .main-content{flex:1}
  .container{max-width:1200px;margin:0 auto;padding:0 24px}
  .page-wrapper{max-width:1200px;margin:0 auto;padding:24px}

  /* Navbar */
  .navbar{background:var(--surface);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:100;box-shadow:var(--shadow)}
  .nav-inner{display:flex;align-items:center;justify-content:space-between;height:64px}
  .nav-logo{display:flex;align-items:center;gap:10px;font-size:1.3rem;font-weight:700;color:var(--red)}
  .logo-icon{width:36px;height:36px;background:var(--red);border-radius:8px;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:.9rem}
  .nav-links{display:flex;align-items:center;gap:8px}
  .nav-btn{padding:8px 16px;border-radius:var(--radius);border:none;background:transparent;color:var(--text-muted);font-size:.875rem;font-weight:500;transition:var(--transition)}
  .nav-btn:hover{background:var(--bg);color:var(--text)}
  .nav-btn.active{color:var(--red);background:var(--red-light)}
  .nav-cta{padding:8px 18px;border-radius:var(--radius);border:2px solid var(--red);background:var(--red);color:white;font-size:.875rem;font-weight:600;transition:var(--transition)}
  .nav-cta:hover{background:var(--red-dark)}
  .nav-cta.outline{background:transparent;color:var(--red)}
  .nav-cta.outline:hover{background:var(--red-light)}
  .nav-user{display:flex;align-items:center;gap:10px}
  .avatar{width:36px;height:36px;border-radius:50%;background:var(--blue);display:flex;align-items:center;justify-content:center;color:white;font-weight:600;font-size:.8rem}

  /* Buttons */
  .btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:var(--radius);border:none;font-size:.875rem;font-weight:600;transition:var(--transition);cursor:pointer;white-space:nowrap}
  .btn-primary{background:var(--red);color:white}.btn-primary:hover{background:var(--red-dark)}
  .btn-secondary{background:var(--surface);color:var(--text);border:1.5px solid var(--border)}.btn-secondary:hover{background:var(--bg);border-color:var(--text-muted)}
  .btn-blue{background:var(--blue);color:white}.btn-blue:hover{background:#0a3a63}
  .btn-teal{background:var(--teal);color:white}.btn-teal:hover{background:#24a89c}
  .btn-ghost{background:transparent;color:var(--text-muted);border:none}.btn-ghost:hover{color:var(--text);background:var(--bg)}
  .btn-sm{padding:6px 14px;font-size:.8rem}
  .btn-lg{padding:14px 28px;font-size:1rem}
  .btn-danger{background:#fee2e2;color:#991b1b;border:none}.btn-danger:hover{background:#fecaca}

  /* Cards */
  .card{background:var(--surface);border-radius:var(--radius-lg);border:1px solid var(--border);box-shadow:var(--shadow)}
  .card-hover:hover{box-shadow:var(--shadow-md);transform:translateY(-2px);transition:var(--transition)}
  .card-padding{padding:24px}
  .card-header{padding:20px 24px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
  .card-body{padding:20px 24px}

  /* Forms */
  .form-group{margin-bottom:18px}
  .form-label{display:block;font-size:.8rem;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px}
  .form-control{width:100%;padding:10px 14px;border:1.5px solid var(--border);border-radius:var(--radius);font-size:.9rem;color:var(--text);background:var(--surface);transition:var(--transition);outline:none}
  .form-control:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(15,76,129,.1)}
  .form-control:hover{border-color:var(--text-muted)}
  .form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
  .form-row-3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px}
  textarea.form-control{resize:vertical;min-height:90px}

  /* Badges */
  .badge{display:inline-flex;align-items:center;padding:3px 10px;border-radius:20px;font-size:.75rem;font-weight:600}
  .badge-red{background:var(--red-light);color:var(--red)}
  .badge-blue{background:var(--blue-light);color:var(--blue)}
  .badge-teal{background:var(--teal-light);color:#1a7a74}
  .badge-success{background:var(--success-light);color:#166534}
  .badge-warning{background:var(--warning-light);color:#92400e}
  .badge-gray{background:var(--bg);color:var(--text-muted);border:1px solid var(--border)}
  .blood-badge{background:var(--red);color:white;font-weight:700;padding:4px 10px;border-radius:6px;font-size:.85rem}

  /* Stats */
  .stat-card{background:var(--surface);border-radius:var(--radius-lg);padding:20px;border:1px solid var(--border)}
  .stat-num{font-size:2rem;font-weight:700;color:var(--text);line-height:1.1}
  .stat-label{font-size:.8rem;color:var(--text-muted);margin-top:4px;font-weight:500}
  .stat-icon{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;margin-bottom:12px}
  .stat-icon-red{background:var(--red-light)}
  .stat-icon-blue{background:var(--blue-light)}
  .stat-icon-teal{background:var(--teal-light)}
  .stat-icon-green{background:var(--success-light)}

  /* Grid layouts */
  .grid-2{display:grid;grid-template-columns:1fr 1fr;gap:20px}
  .grid-3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px}
  .grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
  .grid-auto{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px}

  /* Sections */
  .section{padding:80px 0}
  .section-sm{padding:48px 0}
  .section-title{font-family:'Playfair Display',serif;font-size:2.2rem;font-weight:700;color:var(--text);margin-bottom:12px}
  .section-sub{font-size:1.05rem;color:var(--text-muted);max-width:580px}
  .section-header{margin-bottom:48px}
  .tag{display:inline-block;padding:5px 14px;border-radius:20px;font-size:.8rem;font-weight:600;text-transform:uppercase;letter-spacing:.08em;margin-bottom:14px}
  .tag-red{background:var(--red-light);color:var(--red)}
  .tag-blue{background:var(--blue-light);color:var(--blue)}

  /* Hero */
  .hero{background:linear-gradient(135deg,#0a3060 0%,#0F4C81 50%,#1a6fa0 100%);color:white;padding:80px 0 100px;position:relative;overflow:hidden}
  .hero::before{content:'';position:absolute;top:-50%;right:-10%;width:600px;height:600px;border-radius:50%;background:rgba(46,196,182,.08);pointer-events:none}
  .hero::after{content:'';position:absolute;bottom:-30%;left:-5%;width:400px;height:400px;border-radius:50%;background:rgba(215,38,56,.06);pointer-events:none}
  .hero-content{position:relative;z-index:1}
  .hero-eyebrow{font-size:.8rem;font-weight:600;text-transform:uppercase;letter-spacing:.12em;color:var(--teal);margin-bottom:18px}
  .hero-title{font-family:'Playfair Display',serif;font-size:3.4rem;line-height:1.15;font-weight:700;margin-bottom:22px;max-width:600px}
  .hero-title span{color:var(--teal)}
  .hero-sub{font-size:1.1rem;color:rgba(255,255,255,.8);max-width:520px;margin-bottom:36px;line-height:1.7}
  .hero-btns{display:flex;gap:14px;flex-wrap:wrap}
  .hero-btn-primary{background:var(--red);color:white;padding:14px 28px;border-radius:var(--radius);border:none;font-size:1rem;font-weight:700;cursor:pointer;transition:var(--transition)}
  .hero-btn-primary:hover{background:var(--red-dark)}
  .hero-btn-outline{background:transparent;color:white;padding:14px 28px;border-radius:var(--radius);border:2px solid rgba(255,255,255,.4);font-size:1rem;font-weight:600;cursor:pointer;transition:var(--transition)}
  .hero-btn-outline:hover{border-color:white;background:rgba(255,255,255,.1)}
  .hero-stats{display:flex;gap:36px;margin-top:52px}
  .hero-stat-num{font-size:2rem;font-weight:700;color:white}
  .hero-stat-label{font-size:.8rem;color:rgba(255,255,255,.6);font-weight:500}
  .hero-blood-types{display:flex;gap:8px;flex-wrap:wrap;margin-top:52px}
  .blood-pill{padding:6px 16px;border-radius:20px;border:1.5px solid rgba(255,255,255,.2);color:rgba(255,255,255,.85);font-size:.8rem;font-weight:600}
  .blood-pill.critical{border-color:var(--red);background:rgba(215,38,56,.2);color:#ffb3bb}

  /* Feature cards */
  .feature-card{background:var(--surface);border-radius:var(--radius-lg);padding:28px;border:1px solid var(--border);transition:var(--transition)}
  .feature-card:hover{box-shadow:var(--shadow-md);border-color:var(--blue)}
  .feature-icon{width:52px;height:52px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;margin-bottom:18px}
  .feature-title{font-size:1.05rem;font-weight:700;margin-bottom:8px}
  .feature-desc{font-size:.9rem;color:var(--text-muted);line-height:1.6}

  /* Process steps */
  .step-card{background:var(--surface);border-radius:var(--radius-lg);padding:28px;border:1px solid var(--border);position:relative}
  .step-num{font-family:'Playfair Display',serif;font-size:3rem;font-weight:700;color:var(--red-light);position:absolute;top:16px;right:20px;line-height:1}
  .step-title{font-size:1rem;font-weight:700;margin-bottom:8px}
  .step-desc{font-size:.88rem;color:var(--text-muted)}

  /* Testimonials */
  .testimonial-card{background:var(--surface);border-radius:var(--radius-lg);padding:28px;border:1px solid var(--border)}
  .testimonial-text{font-size:.95rem;color:var(--text);line-height:1.7;margin-bottom:20px;font-style:italic}
  .testimonial-author{display:flex;align-items:center;gap:12px}

  /* Donor Cards */
  .donor-card{background:var(--surface);border-radius:var(--radius-lg);padding:20px;border:1px solid var(--border);transition:var(--transition)}
  .donor-card:hover{box-shadow:var(--shadow-md);transform:translateY(-2px)}
  .donor-avatar{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1.1rem;color:white;flex-shrink:0}
  .donor-name{font-weight:700;font-size:.95rem;margin-bottom:2px}
  .donor-meta{font-size:.8rem;color:var(--text-muted)}
  .availability-dot{width:8px;height:8px;border-radius:50%;display:inline-block}
  .dot-available{background:var(--success)}
  .dot-unavailable{background:var(--text-muted)}

  /* Emergency Cards */
  .emergency-card{background:var(--surface);border-radius:var(--radius-lg);padding:20px;border:1.5px solid var(--border);position:relative;overflow:hidden;transition:var(--transition)}
  .emergency-card::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px}
  .emergency-card.critical::before{background:var(--red)}
  .emergency-card.urgent::before{background:var(--warning)}
  .emergency-card.moderate::before{background:var(--teal)}
  .emergency-card:hover{box-shadow:var(--shadow-md)}
  .urgency-badge-critical{background:var(--red-light);color:var(--red);padding:3px 10px;border-radius:20px;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em}
  .urgency-badge-urgent{background:var(--warning-light);color:#b45309;padding:3px 10px;border-radius:20px;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em}
  .urgency-badge-moderate{background:var(--teal-light);color:#1a7a74;padding:3px 10px;border-radius:20px;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em}

  /* Inventory */
  .inv-card{background:var(--surface);border-radius:var(--radius-lg);padding:20px;border:1px solid var(--border);text-align:center}
  .inv-blood{font-size:1.6rem;font-weight:700;color:var(--red);font-family:'Playfair Display',serif}
  .inv-units{font-size:1.4rem;font-weight:700;color:var(--text);margin:8px 0 4px}
  .inv-label{font-size:.78rem;color:var(--text-muted);font-weight:500}
  .inv-bar{height:6px;border-radius:3px;background:var(--border);margin-top:14px;overflow:hidden}
  .inv-fill{height:100%;border-radius:3px;transition:width .6s ease}
  .fill-critical{background:var(--red)}
  .fill-low{background:var(--warning)}
  .fill-good{background:var(--success)}

  /* Health timeline */
  .timeline{position:relative;padding-left:24px}
  .timeline::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:var(--border)}
  .timeline-item{position:relative;padding-bottom:24px}
  .timeline-dot{position:absolute;left:-29px;top:4px;width:12px;height:12px;border-radius:50%;background:var(--red);border:2px solid white;box-shadow:0 0 0 2px var(--red)}
  .timeline-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);padding:16px 20px}
  .timeline-date{font-size:.78rem;color:var(--text-muted);font-weight:600;margin-bottom:10px}

  /* Dashboard layout */
  .dashboard-layout{display:grid;grid-template-columns:240px 1fr;min-height:calc(100vh - 64px)}
  .sidebar{background:var(--surface);border-right:1px solid var(--border);padding:24px 0}
  .sidebar-section{padding:0 16px;margin-bottom:8px}
  .sidebar-label{font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--text-muted);padding:8px 12px}
  .sidebar-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:var(--radius);font-size:.875rem;font-weight:500;color:var(--text-muted);cursor:pointer;transition:var(--transition);margin-bottom:2px;border:none;background:transparent;width:100%;text-align:left}
  .sidebar-item:hover{background:var(--bg);color:var(--text)}
  .sidebar-item.active{background:var(--red-light);color:var(--red)}
  .sidebar-icon{font-size:1.1rem}
  .dash-content{padding:28px;overflow-y:auto}
  .dash-header{margin-bottom:28px}
  .dash-title{font-size:1.6rem;font-weight:700;color:var(--text)}
  .dash-sub{font-size:.9rem;color:var(--text-muted);margin-top:4px}

  /* Toggle */
  .toggle{position:relative;display:inline-block;width:46px;height:26px}
  .toggle input{opacity:0;width:0;height:0}
  .toggle-slider{position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background:var(--border);border-radius:26px;transition:.3s}
  .toggle-slider::before{content:'';position:absolute;height:20px;width:20px;left:3px;bottom:3px;background:white;border-radius:50%;transition:.3s;box-shadow:0 1px 3px rgba(0,0,0,.2)}
  input:checked+.toggle-slider{background:var(--success)}
  input:checked+.toggle-slider::before{transform:translateX(20px)}

  /* Search Panel */
  .search-panel{background:var(--surface);border-radius:var(--radius-lg);padding:20px;border:1px solid var(--border);margin-bottom:24px}
  .search-input-wrap{position:relative}
  .search-input{width:100%;padding:12px 16px 12px 44px;border:1.5px solid var(--border);border-radius:var(--radius);font-size:.95rem;outline:none;transition:var(--transition)}
  .search-input:focus{border-color:var(--blue)}
  .search-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--text-muted);font-size:1.1rem}
  .filter-row{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}

  /* Modal */
  .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px}
  .modal-box{background:var(--surface);border-radius:var(--radius-xl);width:100%;max-width:520px;max-height:90vh;overflow-y:auto;box-shadow:var(--shadow-lg)}
  .modal-header{padding:24px 28px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
  .modal-title{font-size:1.1rem;font-weight:700}
  .modal-close{width:32px;height:32px;border-radius:8px;border:1px solid var(--border);background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--text-muted);font-size:1.1rem}
  .modal-close:hover{background:var(--bg)}
  .modal-body{padding:24px 28px}
  .modal-footer{padding:16px 28px;border-top:1px solid var(--border);display:flex;gap:10px;justify-content:flex-end}

  /* FAQ */
  .faq-item{border:1px solid var(--border);border-radius:var(--radius);margin-bottom:8px;overflow:hidden}
  .faq-q{padding:16px 20px;font-weight:600;font-size:.9rem;cursor:pointer;display:flex;align-items:center;justify-content:space-between;transition:var(--transition)}
  .faq-q:hover{background:var(--bg)}
  .faq-a{padding:0 20px 16px;font-size:.875rem;color:var(--text-muted);line-height:1.7}

  /* Footer */
  .footer{background:#0a1929;color:rgba(255,255,255,.7);padding:64px 0 32px}
  .footer-logo{color:white;font-size:1.3rem;font-weight:700;margin-bottom:12px}
  .footer-desc{font-size:.875rem;line-height:1.6;max-width:260px}
  .footer-heading{color:white;font-weight:700;font-size:.875rem;text-transform:uppercase;letter-spacing:.08em;margin-bottom:16px}
  .footer-link{display:block;font-size:.875rem;margin-bottom:8px;color:rgba(255,255,255,.5);transition:var(--transition)}
  .footer-link:hover{color:white}
  .footer-bottom{margin-top:48px;padding-top:24px;border-top:1px solid rgba(255,255,255,.1);text-align:center;font-size:.8rem;color:rgba(255,255,255,.3)}

  /* Misc */
  .divider{height:1px;background:var(--border);margin:24px 0}
  .text-muted{color:var(--text-muted)}
  .text-red{color:var(--red)}
  .text-blue{color:var(--blue)}
  .text-success{color:var(--success)}
  .fw-600{font-weight:600}
  .fw-700{font-weight:700}
  .flex{display:flex}
  .items-center{align-items:center}
  .justify-between{justify-content:space-between}
  .gap-8{gap:8px}
  .gap-12{gap:12px}
  .gap-16{gap:16px}
  .gap-24{gap:24px}
  .mb-4{margin-bottom:4px}
  .mb-8{margin-bottom:8px}
  .mb-12{margin-bottom:12px}
  .mb-16{margin-bottom:16px}
  .mb-20{margin-bottom:20px}
  .mb-24{margin-bottom:24px}
  .mb-32{margin-bottom:32px}
  .mt-8{margin-top:8px}
  .mt-12{margin-top:12px}
  .mt-16{margin-top:16px}
  .mt-24{margin-top:24px}
  .spinner{display:inline-block;width:20px;height:20px;border:2px solid var(--border);border-top-color:var(--blue);border-radius:50%;animation:spin .7s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  .empty-state{text-align:center;padding:60px 24px}
  .empty-icon{font-size:2.5rem;margin-bottom:12px}
  .empty-title{font-weight:700;margin-bottom:6px}
  .empty-desc{font-size:.875rem;color:var(--text-muted)}

  /* Blood Bank specific */
  .bank-card{background:var(--surface);border-radius:var(--radius-lg);padding:20px;border:1px solid var(--border)}
  .bank-name{font-weight:700;font-size:.95rem}
  .bank-city{font-size:.82rem;color:var(--text-muted)}
  .bank-status-open{color:var(--success);font-size:.78rem;font-weight:600}
  .bank-status-closed{color:var(--red);font-size:.78rem;font-weight:600}

  /* Notification */
  .notif{position:fixed;bottom:24px;right:24px;background:var(--text);color:white;padding:14px 20px;border-radius:var(--radius);font-size:.875rem;font-weight:500;z-index:2000;animation:slideUp .3s ease;max-width:340px;box-shadow:var(--shadow-lg)}
  @keyframes slideUp{from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}}
  .notif-success{background:#166534}
  .notif-error{background:var(--red)}

  /* Responsive */
  @media(max-width:900px){
    .grid-3,.grid-4{grid-template-columns:1fr 1fr}
    .dashboard-layout{grid-template-columns:1fr}
    .sidebar{display:none}
    .hero-title{font-size:2.4rem}
    .hero-stats{flex-wrap:wrap;gap:20px}
    .form-row,.form-row-3{grid-template-columns:1fr}
  }
  @media(max-width:600px){
    .grid-2,.grid-3,.grid-4{grid-template-columns:1fr}
    .hero-title{font-size:1.9rem}
    .nav-links{gap:4px}
    .nav-btn{display:none}
    .page-wrapper{padding:16px}
    .container{padding:0 16px}
    .section{padding:48px 0}
  }
`;

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const BLOOD_GROUPS = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];
const CITIES = ["Mumbai","Delhi","Bangalore","Hyderabad","Chennai","Pune","Kolkata","Ahmedabad","Jaipur","Lucknow"];
const DONOR_COLORS = ["#D72638","#0F4C81","#2EC4B6","#7C3AED","#059669","#DC2626","#2563EB","#0891B2","#9333EA","#16A34A"];

function randomFrom(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function daysAgo(n){ const d=new Date(); d.setDate(d.getDate()-n); return d.toISOString().split("T")[0]; }

const FIRST_NAMES=["Aarav","Priya","Rohit","Sneha","Arjun","Meera","Vikram","Anjali","Karan","Pooja","Rahul","Kavya","Amit","Divya","Suresh","Nisha","Rajesh","Swati","Deepak","Lakshmi","Aditya","Ananya","Gaurav","Shruti","Nikhil","Preeti","Varun","Isha","Sanjay","Rekha","Manish","Sunita","Abhishek","Pallavi","Praveen","Geeta","Vivek","Uma","Ravi","Chandni"];
const LAST_NAMES=["Sharma","Patel","Singh","Reddy","Kumar","Nair","Verma","Iyer","Gupta","Rao","Joshi","Mehta","Desai","Shah","Pillai","Agarwal","Bose","Mishra","Khanna","Chopra"];

const DONORS = Array.from({length:50},(_, i)=>{
  const fn=FIRST_NAMES[i%FIRST_NAMES.length];
  const ln=LAST_NAMES[Math.floor(i/FIRST_NAMES.length*LAST_NAMES.length)%LAST_NAMES.length]||LAST_NAMES[i%LAST_NAMES.length];
  const lastDays = 30 + Math.floor(Math.random()*300);
  return{
    id:`D${i+1}`,name:`${fn} ${ln}`,bloodGroup:BLOOD_GROUPS[i%8],
    age:20+Math.floor(Math.random()*35),gender:i%3===0?"Female":"Male",
    city:CITIES[i%CITIES.length],phone:`+91 9${String(Math.floor(Math.random()*9e8)+1e8)}`,
    available:Math.random()>.3,totalDonations:Math.floor(Math.random()*12)+1,
    lastDonation:daysAgo(lastDays),nextEligible:daysAgo(lastDays-90),
    color:DONOR_COLORS[i%DONOR_COLORS.length],
    healthReports:[
      {id:`HR${i}1`,date:daysAgo(15),hemoglobin:12+Math.random()*4,bp:`${110+Math.floor(Math.random()*30)}/${70+Math.floor(Math.random()*15)}`,weight:55+Math.floor(Math.random()*30),notes:"Feeling healthy and energetic."},
      {id:`HR${i}2`,date:daysAgo(90),hemoglobin:11+Math.random()*4,bp:`${108+Math.floor(Math.random()*25)}/${68+Math.floor(Math.random()*15)}`,weight:54+Math.floor(Math.random()*30),notes:"Good health, cleared to donate."},
    ]
  };
});

const EMERGENCY_REQUESTS = Array.from({length:20},(_, i)=>{
  const urgencies=["critical","urgent","moderate"];
  const hospitals=["AIIMS","Apollo Hospital","Fortis Healthcare","Manipal Hospital","Kokilaben Hospital","Medanta","Max Hospital","Narayana Health","Ruby Hall Clinic","Lilavati Hospital"];
  const names=["Sita Devi","Ram Prasad","Abdul Karim","Mary Joseph","Sunita Rao","Geeta Kumari","Harish Patel","Leela Singh","Mohan Das","Vimala Nair","Kavitha Reddy","Joseph Thomas","Parveen Khan","Asha Iyer","Bharat Sharma","Radha Krishnan","Fatima Begum","Suresh Kumar","Anita Gupta","Rajan Pillai"];
  return{
    id:`R${i+1}`,patientName:names[i%names.length],bloodGroup:BLOOD_GROUPS[i%8],
    unitsRequired:Math.floor(Math.random()*4)+1,hospital:hospitals[i%hospitals.length],
    city:CITIES[i%CITIES.length],contact:`+91 9${String(Math.floor(Math.random()*9e8)+1e8)}`,
    urgency:urgencies[i%3],timestamp:daysAgo(Math.floor(Math.random()*7)),
    active:Math.random()>.25,
  };
});

const BLOOD_BANKS = Array.from({length:10},(_, i)=>{
  const bankNames=["LifeSave Blood Bank","Red Cross Regional Center","HopeCare Donation Hub","Sanjivani Blood Centre","NovaMed Blood Services","Amrit Blood Bank","Suraksha Life Bank","Praan Blood Centre","Arogyam Blood Hub","Jeevan Blood Services"];
  const inventory={};
  BLOOD_GROUPS.forEach(g=>{ inventory[g]=Math.floor(Math.random()*80)+5; });
  return{
    id:`BB${i+1}`,name:bankNames[i],city:CITIES[i],phone:`+91 22${String(Math.floor(Math.random()*9e6)+1e6)}`,
    open:Math.random()>.2,hours:"8:00 AM – 8:00 PM",inventory,
    lastUpdated:daysAgo(Math.floor(Math.random()*3))
  };
});

// ─── CONTEXTS ────────────────────────────────────────────────────────────────
const UserContext = createContext(null);
const DonorContext = createContext(null);
const BloodBankContext = createContext(null);
const RequestContext = createContext(null);
const UIContext = createContext(null);

function UserProvider({children}){
  const [currentUser,setCurrentUser] = useState(null);
  const [role,setRole] = useState(null); // 'donor','patient','bloodbank'
  const login = useCallback((r,userData)=>{setRole(r);setCurrentUser(userData);},[]);
  const logout = useCallback(()=>{setRole(null);setCurrentUser(null);},[]);
  return <UserContext.Provider value={{currentUser,role,login,logout}}>{children}</UserContext.Provider>;
}

function DonorProvider({children}){
  const [donors,setDonors] = useState(DONORS);
  const updateDonor = useCallback((id,updates)=>{
    setDonors(prev=>prev.map(d=>d.id===id?{...d,...updates}:d));
  },[]);
  const addHealthReport = useCallback((donorId,report)=>{
    setDonors(prev=>prev.map(d=>d.id===donorId?{...d,healthReports:[report,...d.healthReports]}:d));
  },[]);
  return <DonorContext.Provider value={{donors,updateDonor,addHealthReport}}>{children}</DonorContext.Provider>;
}

function BloodBankProvider({children}){
  const [bloodBanks,setBloodBanks] = useState(BLOOD_BANKS);
  const updateInventory = useCallback((bankId,bloodGroup,units)=>{
    setBloodBanks(prev=>prev.map(b=>b.id===bankId?{...b,inventory:{...b.inventory,[bloodGroup]:units}}:b));
  },[]);
  return <BloodBankContext.Provider value={{bloodBanks,updateInventory}}>{children}</BloodBankContext.Provider>;
}

function RequestProvider({children}){
  const [requests,setRequests] = useState(EMERGENCY_REQUESTS);
  const addRequest = useCallback((req)=>{
    const newReq={...req,id:`R${Date.now()}`,timestamp:new Date().toISOString().split("T")[0],active:true};
    setRequests(prev=>[newReq,...prev]);
  },[]);
  const closeRequest = useCallback((id)=>{
    setRequests(prev=>prev.map(r=>r.id===id?{...r,active:false}:r));
  },[]);
  return <RequestContext.Provider value={{requests,addRequest,closeRequest}}>{children}</RequestContext.Provider>;
}

function UIProvider({children}){
  const [notification,setNotification] = useState(null);
  const notify = useCallback((msg,type="success")=>{
    setNotification({msg,type});
    setTimeout(()=>setNotification(null),3200);
  },[]);
  return <UIContext.Provider value={{notification,notify}}>{children}</UIContext.Provider>;
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar({page,setPage}){
  const {currentUser,role,logout} = useContext(UserContext);
  const {notify} = useContext(UIContext);
  const handleLogout=()=>{ logout(); setPage("landing"); notify("Logged out successfully"); };
  const initials = currentUser?.name?.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2)||"U";
  return(
    <nav className="navbar">
      <div className="container">
        <div className="nav-inner">
          <div className="nav-logo" onClick={()=>setPage("landing")} style={{cursor:"pointer"}}>
            <div className="logo-icon">LL</div>
            Life Link
          </div>
          <div className="nav-links">
            {!currentUser&&<>
              <button className={`nav-btn ${page==="landing"?"active":""}`} onClick={()=>setPage("landing")}>Home</button>
              <button className="nav-btn" onClick={()=>setPage("search")}>Find Donors</button>
              <button className="nav-btn" onClick={()=>setPage("emergency")}>Emergency Feed</button>
              <button className="nav-cta outline" onClick={()=>setPage("login")} style={{marginLeft:4}}>Log In</button>
              <button className="nav-cta" onClick={()=>setPage("register")}>Join Now</button>
            </>}
            {currentUser&&<>
              <button className="nav-btn" onClick={()=>setPage("search")}>Find Donors</button>
              <button className="nav-btn" onClick={()=>setPage("emergency")}>Emergency Feed</button>
              <button className="nav-btn" onClick={()=>setPage(role==="donor"?"donor-dash":role==="patient"?"patient-dash":"bank-dash")}>Dashboard</button>
              <div className="nav-user">
                <div className="avatar" style={{background:role==="donor"?DONOR_COLORS[0]:role==="patient"?"#7C3AED":"#059669"}}>{initials}</div>
                <button className="nav-btn" onClick={handleLogout}>Log Out</button>
              </div>
            </>}
          </div>
        </div>
      </div>
    </nav>
  );
}

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
function LandingPage({setPage}){
  const {donors} = useContext(DonorContext);
  const {requests} = useContext(RequestContext);
  const activeReqs=requests.filter(r=>r.active).length;
  const availDonors=donors.filter(d=>d.available).length;
  const [openFaq,setOpenFaq]=useState(null);

  const faqs=[
    {q:"How does Life Link work?",a:"Life Link connects blood donors with patients and blood banks. Donors register their profile, and patients can search for compatible donors in their city for emergency needs."},
    {q:"Is it safe to donate blood?",a:"Yes! Blood donation is safe. The process takes about 30-45 minutes and donors are eligible to donate again after 90 days (for whole blood). Professional staff ensure your safety throughout."},
    {q:"How often can I donate blood?",a:"Healthy adults can donate whole blood every 90 days. Platelets can be donated every 2 weeks. Always consult a healthcare professional before donating."},
    {q:"What blood types are most needed?",a:"O- is the universal donor type and is always in high demand. AB+ is the universal plasma donor. However, all blood types are needed regularly."},
    {q:"How do I update my availability status?",a:"Log into your donor dashboard and toggle the availability switch. This instantly updates your status visible to patients searching for donors."},
  ];

  const testimonials=[
    {text:"Life Link connected me with a compatible donor within 2 hours during my mother's surgery. This platform literally saved her life.",author:"Ananya Krishnan",role:"Patient's Family",city:"Bangalore"},
    {text:"As a regular donor, Life Link makes it incredibly easy to manage my donation schedule and track my health metrics all in one place.",author:"Rajesh Mehta",role:"Blood Donor",city:"Mumbai"},
    {text:"Our blood bank has seen a 40% increase in donor registrations since partnering with Life Link. The platform is exceptional.",author:"Dr. Sunita Rao",role:"Blood Bank Director",city:"Hyderabad"},
  ];

  return(
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <p className="hero-eyebrow">🩸 Life Link — Connecting Donors, Saving Lives</p>
            <h1 className="hero-title">Every Donation Has the Power to <span>Save a Life</span></h1>
            <p className="hero-sub">Find blood donors, monitor blood availability, and connect communities across India — all in one seamless platform.</p>
            <div className="hero-btns">
              <button className="hero-btn-primary" onClick={()=>setPage("register")}>Become a Donor</button>
              <button className="hero-btn-outline" onClick={()=>setPage("search")}>Find Blood</button>
            </div>
            <div className="hero-stats">
              {[{n:donors.length,l:"Registered Donors"},{n:availDonors,l:"Available Now"},{n:activeReqs,l:"Active Requests"},{n:10,l:"Blood Banks"}].map(s=>(
                <div key={s.l}>
                  <div className="hero-stat-num">{s.n}+</div>
                  <div className="hero-stat-label">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section" style={{background:var_bg}}>
        <div className="container">
          <div className="section-header">
            <span className="tag tag-red">Features</span>
            <h2 className="section-title">Everything You Need in One Place</h2>
            <p className="section-sub">A complete ecosystem for blood donors, patients, and blood banks to work together seamlessly.</p>
          </div>
          <div className="grid-3">
            {[
              {icon:"🩸",color:"#FDE8EA",title:"Smart Donor Matching",desc:"Advanced filters help patients find compatible donors by blood group, city, and real-time availability."},
              {icon:"🚨",color:"#FDE8EA",title:"Emergency Request Feed",desc:"Instantly broadcast critical blood requests to all compatible donors in the area with urgency indicators."},
              {icon:"🏥",color:"#E8F0F9",title:"Blood Bank Integration",desc:"Real-time inventory tracking across 10 blood banks with live unit counts for all 8 blood types."},
              {icon:"📊",color:"#E4F8F7",title:"Health Report Tracking",desc:"Donors can track hemoglobin levels, blood pressure, and weight over time with beautiful timeline views."},
              {icon:"✅",color:"#F0FDF4",title:"Donation History",desc:"Complete donation records with next eligible date calculations to help donors manage their schedule."},
              {icon:"🔔",color:"#FFFBEB",title:"Availability Toggle",desc:"One-click availability management lets donors instantly signal when they're ready to donate."},
            ].map(f=>(
              <div className="feature-card" key={f.title}>
                <div className="feature-icon" style={{background:f.color}}>{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="section" style={{background:"white"}}>
        <div className="container">
          <div className="section-header">
            <span className="tag tag-blue">How It Works</span>
            <h2 className="section-title">Simple Steps, Big Impact</h2>
            <p className="section-sub">Getting started with Life Link takes under 2 minutes.</p>
          </div>
          <div className="grid-4">
            {[
              {n:"01",title:"Create Your Profile",desc:"Register as a donor, patient, or blood bank. Fill in your details and blood group."},
              {n:"02",title:"Search & Connect",desc:"Patients search for donors by blood group and city. Emergency requests appear instantly."},
              {n:"03",title:"Coordinate Donation",desc:"Connect via phone, confirm details, and head to the designated collection point."},
              {n:"04",title:"Save a Life",desc:"Your donation helps patients recover. Track your impact through your dashboard."},
            ].map(s=>(
              <div className="step-card" key={s.n}>
                <span className="step-num">{s.n}</span>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="section" style={{background:"var(--red)",color:"white"}}>
        <div className="container">
          <div className="flex items-center justify-between mb-32">
            <div>
              <span className="tag" style={{background:"rgba(255,255,255,.15)",color:"white"}}>Impact</span>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"2.2rem",fontWeight:700,marginTop:8}}>Stories That Inspire</h2>
            </div>
            <button className="btn" style={{background:"rgba(255,255,255,.15)",color:"white",border:"1.5px solid rgba(255,255,255,.3)"}} onClick={()=>setPage("register")}>Join the Community →</button>
          </div>
          <div className="grid-3">
            {testimonials.map((t,i)=>(
              <div key={i} style={{background:"rgba(255,255,255,.08)",borderRadius:"var(--radius-lg)",padding:28,border:"1px solid rgba(255,255,255,.15)"}}>
                <p style={{fontSize:".95rem",lineHeight:1.7,marginBottom:20,fontStyle:"italic",color:"rgba(255,255,255,.9)"}}>"{t.text}"</p>
                <div className="flex items-center gap-12">
                  <div style={{width:44,height:44,borderRadius:"50%",background:"rgba(255,255,255,.2)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:"1rem"}}>{t.author.split(" ").map(n=>n[0]).join("")}</div>
                  <div>
                    <div style={{fontWeight:700,fontSize:".9rem"}}>{t.author}</div>
                    <div style={{fontSize:".78rem",color:"rgba(255,255,255,.6)"}}>{t.role} · {t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container" style={{maxWidth:720}}>
          <div className="section-header" style={{textAlign:"center"}}>
            <span className="tag tag-blue">FAQ</span>
            <h2 className="section-title">Common Questions</h2>
          </div>
          {faqs.map((f,i)=>(
            <div className="faq-item" key={i}>
              <div className="faq-q" onClick={()=>setOpenFaq(openFaq===i?null:i)}>
                {f.q}<span style={{color:"var(--text-muted)"}}>{openFaq===i?"▲":"▼"}</span>
              </div>
              {openFaq===i&&<p className="faq-a">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-sm" style={{background:"var(--blue)"}}>
        <div className="container" style={{textAlign:"center",color:"white"}}>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"2rem",fontWeight:700,marginBottom:12}}>Ready to Make a Difference?</h2>
          <p style={{fontSize:"1rem",color:"rgba(255,255,255,.75)",marginBottom:28,maxWidth:460,margin:"0 auto 28px"}}>Join thousands of donors and help us build a stronger blood donation network across India.</p>
          <div className="flex gap-12" style={{justifyContent:"center"}}>
            <button className="btn btn-primary btn-lg" onClick={()=>setPage("register")}>Become a Donor</button>
            <button className="btn btn-lg" style={{background:"rgba(255,255,255,.1)",color:"white",border:"1.5px solid rgba(255,255,255,.3)"}} onClick={()=>setPage("emergency")}>View Emergency Feed</button>
          </div>
        </div>
      </section>

      <Footer setPage={setPage}/>
    </div>
  );
}
const var_bg="var(--bg)";

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({setPage}){
  return(
    <footer className="footer">
      <div className="container">
        <div className="grid-4">
          <div>
            <div className="footer-logo">🩸 Life Link</div>
            <p className="footer-desc">Connecting blood donors with patients and blood banks to save lives across India.</p>
          </div>
          <div>
            <div className="footer-heading">Platform</div>
            {["Find Donors","Emergency Feed","Blood Banks","How It Works"].map(l=>(
              <span key={l} className="footer-link" style={{cursor:"pointer"}} onClick={()=>setPage("search")}>{l}</span>
            ))}
          </div>
          <div>
            <div className="footer-heading">For Donors</div>
            {["Register","Donation Guide","Health Tips","Eligibility Check","Schedule Donation"].map(l=>(
              <span key={l} className="footer-link">{l}</span>
            ))}
          </div>
          <div>
            <div className="footer-heading">Support</div>
            {["About Life Link","Contact Us","Privacy Policy","Terms of Service","Partner With Us"].map(l=>(
              <span key={l} className="footer-link">{l}</span>
            ))}
          </div>
        </div>
        <div className="footer-bottom">© 2025 Life Link. Built for National Health Hackathon. All rights reserved.</div>
      </div>
    </footer>
  );
}

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
function LoginPage({setPage}){
  const {login} = useContext(UserContext);
  const {donors} = useContext(DonorContext);
  const {notify} = useContext(UIContext);
  const [form,setForm]=useState({email:"",role:"donor"});
  const handle=()=>{
    if(!form.email){notify("Please enter your email","error"); return;}
    let userData;
    if(form.role==="donor") userData={...donors[0],email:form.email};
    else if(form.role==="patient") userData={id:"P1",name:"Rahul Sharma",email:form.email};
    else userData={id:"BB1",name:"LifeSave Blood Bank",email:form.email};
    login(form.role,userData);
    notify(`Welcome back! Logged in as ${form.role}.`);
    setPage(form.role==="donor"?"donor-dash":form.role==="patient"?"patient-dash":"bank-dash");
  };
  return(
    <div style={{minHeight:"calc(100vh - 64px)",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:24}}>
      <div className="card" style={{width:"100%",maxWidth:420,padding:36}}>
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{fontSize:"2rem",marginBottom:8}}>🩸</div>
          <h1 style={{fontSize:"1.5rem",fontWeight:700,marginBottom:6}}>Welcome Back</h1>
          <p style={{color:"var(--text-muted)",fontSize:".9rem"}}>Sign in to your Life Link account</p>
        </div>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input className="form-control" type="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/>
        </div>
        <div className="form-group">
          <label className="form-label">I am a</label>
          <select className="form-control" value={form.role} onChange={e=>setForm(f=>({...f,role:e.target.value}))}>
            <option value="donor">Blood Donor</option>
            <option value="patient">Patient / Family Member</option>
            <option value="bloodbank">Blood Bank</option>
          </select>
        </div>
        <button className="btn btn-primary" style={{width:"100%",justifyContent:"center",padding:"12px"}} onClick={handle}>Sign In →</button>
        <div className="divider"/>
        <p style={{textAlign:"center",fontSize:".875rem",color:"var(--text-muted)"}}>Don't have an account? <span style={{color:"var(--red)",fontWeight:600,cursor:"pointer"}} onClick={()=>setPage("register")}>Register here</span></p>
      </div>
    </div>
  );
}

// ─── REGISTER PAGE ────────────────────────────────────────────────────────────
function RegisterPage({setPage}){
  const {login} = useContext(UserContext);
  const {donors} = useContext(DonorContext);
  const {notify} = useContext(UIContext);
  const [role,setRole]=useState(null);
  const [form,setForm]=useState({name:"",email:"",bloodGroup:"A+",city:"",phone:"",age:"",gender:"Male"});
  const up=f=>e=>setForm(prev=>({...prev,[f]:e.target.value}));

  const handleRegister=()=>{
    if(!form.name||!form.email){notify("Please fill in required fields","error"); return;}
    const userData={...donors[0],...form,id:`D_NEW_${Date.now()}`};
    login(role||"donor",userData);
    notify("Account created successfully! Welcome to Life Link 🎉");
    setPage(role==="donor"?"donor-dash":role==="patient"?"patient-dash":"bank-dash");
  };

  if(!role) return(
    <div style={{minHeight:"calc(100vh - 64px)",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:24}}>
      <div style={{width:"100%",maxWidth:600}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <div style={{fontSize:"2rem",marginBottom:8}}>🩸</div>
          <h1 style={{fontSize:"2rem",fontWeight:700,marginBottom:8}}>Join Life Link</h1>
          <p style={{color:"var(--text-muted)"}}>Choose how you want to participate</p>
        </div>
        <div className="grid-3">
          {[
            {r:"donor",icon:"🩸",title:"Blood Donor",desc:"Register to donate blood and help save lives in your community."},
            {r:"patient",icon:"🏥",title:"Patient / Family",desc:"Search for donors and submit emergency blood requests."},
            {r:"bloodbank",icon:"🏦",title:"Blood Bank",desc:"Manage your inventory and connect with donors and patients."},
          ].map(opt=>(
            <div key={opt.r} className="card card-hover" style={{padding:28,textAlign:"center",cursor:"pointer"}} onClick={()=>setRole(opt.r)}>
              <div style={{fontSize:"2.5rem",marginBottom:14}}>{opt.icon}</div>
              <h3 style={{fontWeight:700,marginBottom:8}}>{opt.title}</h3>
              <p style={{fontSize:".875rem",color:"var(--text-muted)",lineHeight:1.5}}>{opt.desc}</p>
              <button className="btn btn-primary btn-sm" style={{marginTop:16,justifyContent:"center"}}>Select →</button>
            </div>
          ))}
        </div>
        <p style={{textAlign:"center",marginTop:20,fontSize:".875rem",color:"var(--text-muted)"}}>Already have an account? <span style={{color:"var(--red)",fontWeight:600,cursor:"pointer"}} onClick={()=>setPage("login")}>Sign in</span></p>
      </div>
    </div>
  );

  return(
    <div style={{minHeight:"calc(100vh - 64px)",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:24}}>
      <div className="card" style={{width:"100%",maxWidth:520,padding:36}}>
        <button className="btn btn-ghost btn-sm" style={{marginBottom:20}} onClick={()=>setRole(null)}>← Back</button>
        <h2 style={{fontWeight:700,fontSize:"1.4rem",marginBottom:4}}>Create Account</h2>
        <p style={{color:"var(--text-muted)",fontSize:".875rem",marginBottom:24}}>Register as a {role==="donor"?"Blood Donor":role==="patient"?"Patient":""}</p>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Full Name *</label><input className="form-control" placeholder="Your full name" value={form.name} onChange={up("name")}/></div>
          <div className="form-group"><label className="form-label">Email *</label><input className="form-control" type="email" placeholder="email@example.com" value={form.email} onChange={up("email")}/></div>
        </div>
        {role==="donor"&&<>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Blood Group</label><select className="form-control" value={form.bloodGroup} onChange={up("bloodGroup")}>{BLOOD_GROUPS.map(g=><option key={g}>{g}</option>)}</select></div>
            <div className="form-group"><label className="form-label">Age</label><input className="form-control" type="number" placeholder="e.g. 28" value={form.age} onChange={up("age")}/></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Gender</label><select className="form-control" value={form.gender} onChange={up("gender")}><option>Male</option><option>Female</option><option>Other</option></select></div>
            <div className="form-group"><label className="form-label">City</label><select className="form-control" value={form.city} onChange={up("city")}><option value="">Select city</option>{CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
          </div>
          <div className="form-group"><label className="form-label">Phone Number</label><input className="form-control" placeholder="+91 98765 43210" value={form.phone} onChange={up("phone")}/></div>
        </>}
        <button className="btn btn-primary" style={{width:"100%",justifyContent:"center",padding:12,marginTop:8}} onClick={handleRegister}>Create Account →</button>
      </div>
    </div>
  );
}

// ─── DONOR DASHBOARD ─────────────────────────────────────────────────────────
function DonorDashboard(){
  const {currentUser} = useContext(UserContext);
  const {donors,updateDonor,addHealthReport} = useContext(DonorContext);
  const {notify} = useContext(UIContext);
  const [tab,setTab]=useState("overview");
  const [showAddReport,setShowAddReport]=useState(false);
  const [showEditProfile,setShowEditProfile]=useState(false);
  const donor = donors.find(d=>d.id===currentUser?.id)||donors[0];
  const [reportForm,setReportForm]=useState({date:"",hemoglobin:"",bp:"",weight:"",notes:""});
  const [profileForm,setProfileForm]=useState({...donor});

  const toggleAvailability=()=>{
    updateDonor(donor.id,{available:!donor.available});
    notify(donor.available?"You are now marked as unavailable":"You are now available to donate 🎉");
  };

  const handleAddReport=()=>{
    if(!reportForm.date||!reportForm.hemoglobin){notify("Please fill in required fields","error");return;}
    addHealthReport(donor.id,{id:`HR${Date.now()}`,date:reportForm.date,hemoglobin:parseFloat(reportForm.hemoglobin),bp:reportForm.bp,weight:parseFloat(reportForm.weight),notes:reportForm.notes});
    setReportForm({date:"",hemoglobin:"",bp:"",weight:"",notes:""});
    setShowAddReport(false);
    notify("Health report added successfully");
  };

  const handleSaveProfile=()=>{
    updateDonor(donor.id,profileForm);
    setShowEditProfile(false);
    notify("Profile updated successfully");
  };

  const nextEligibleDate=new Date(donor.lastDonation);
  nextEligibleDate.setDate(nextEligibleDate.getDate()+90);
  const isEligible=new Date()>=nextEligibleDate;
  const daysLeft=Math.max(0,Math.ceil((nextEligibleDate-new Date())/(1000*60*60*24)));

  const sidebarItems=[
    {key:"overview",icon:"📊",label:"Overview"},
    {key:"profile",icon:"👤",label:"My Profile"},
    {key:"health",icon:"💊",label:"Health Reports"},
    {key:"history",icon:"📋",label:"Donation History"},
  ];

  return(
    <div className="dashboard-layout">
      <div className="sidebar">
        <div style={{padding:"16px 20px 12px",borderBottom:"1px solid var(--border)",marginBottom:16}}>
          <div className="flex items-center gap-12">
            <div className="donor-avatar" style={{background:donor.color,width:44,height:44,fontSize:"1rem"}}>{donor.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</div>
            <div>
              <div style={{fontWeight:700,fontSize:".9rem"}}>{donor.name}</div>
              <div className="flex items-center gap-8 mt-4">
                <span className="blood-badge" style={{fontSize:".7rem",padding:"2px 8px"}}>{donor.bloodGroup}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="sidebar-section">
          <div className="sidebar-label">Navigation</div>
          {sidebarItems.map(s=>(
            <button key={s.key} className={`sidebar-item ${tab===s.key?"active":""}`} onClick={()=>setTab(s.key)}>
              <span className="sidebar-icon">{s.icon}</span>{s.label}
            </button>
          ))}
        </div>
        <div className="sidebar-section" style={{marginTop:16}}>
          <div style={{padding:"14px 12px",background:"var(--bg)",borderRadius:"var(--radius)",margin:"0 4px"}}>
            <div className="flex items-center justify-between mb-8">
              <span style={{fontSize:".8rem",fontWeight:600}}>Available to Donate</span>
              <label className="toggle"><input type="checkbox" checked={donor.available} onChange={toggleAvailability}/><span className="toggle-slider"/></label>
            </div>
            <span className={`badge ${donor.available?"badge-success":"badge-gray"}`} style={{fontSize:".72rem"}}>{donor.available?"🟢 Available":"⚫ Unavailable"}</span>
          </div>
        </div>
      </div>

      <div className="dash-content">
        {/* Overview Tab */}
        {tab==="overview"&&<>
          <div className="dash-header">
            <h1 className="dash-title">Good morning, {donor.name.split(" ")[0]} 👋</h1>
            <p className="dash-sub">Here's your donation overview and health status</p>
          </div>
          <div className="grid-4 mb-24">
            <div className="stat-card">
              <div className="stat-icon stat-icon-red">🩸</div>
              <div className="stat-num">{donor.totalDonations}</div>
              <div className="stat-label">Total Donations</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon stat-icon-blue">📅</div>
              <div className="stat-num" style={{fontSize:"1.3rem"}}>{donor.lastDonation}</div>
              <div className="stat-label">Last Donation</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{background:isEligible?"var(--success-light)":"var(--warning-light)"}}>✅</div>
              <div className="stat-num" style={{fontSize:"1.1rem",color:isEligible?"var(--success)":"var(--warning)"}}>{isEligible?"Eligible Now":`${daysLeft} days`}</div>
              <div className="stat-label">Donation Eligibility</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon stat-icon-teal">📊</div>
              <div className="stat-num" style={{fontSize:"1.2rem"}}>{donor.healthReports[0]?.hemoglobin?.toFixed(1)||"N/A"}g</div>
              <div className="stat-label">Last Hemoglobin</div>
            </div>
          </div>
          {!isEligible&&<div style={{background:"var(--warning-light)",border:"1px solid #fcd34d",borderRadius:"var(--radius-lg)",padding:"16px 20px",marginBottom:24,display:"flex",alignItems:"center",gap:12}}>
            <span style={{fontSize:"1.3rem"}}>⏳</span>
            <div><div style={{fontWeight:700,fontSize:".9rem",color:"#92400e"}}>Not yet eligible to donate</div><div style={{fontSize:".82rem",color:"#b45309"}}>Next eligible date: {nextEligibleDate.toDateString()}. That's {daysLeft} days away.</div></div>
          </div>}
          {isEligible&&<div style={{background:"var(--success-light)",border:"1px solid #86efac",borderRadius:"var(--radius-lg)",padding:"16px 20px",marginBottom:24,display:"flex",alignItems:"center",gap:12}}>
            <span style={{fontSize:"1.3rem"}}>🎉</span>
            <div><div style={{fontWeight:700,fontSize:".9rem",color:"#166534"}}>You're eligible to donate today!</div><div style={{fontSize:".82rem",color:"#15803d"}}>Your last donation was {donor.lastDonation}. You can donate again now.</div></div>
          </div>}
          <div className="card">
            <div className="card-header"><h3 style={{fontWeight:700}}>Recent Health Reports</h3><button className="btn btn-sm btn-primary" onClick={()=>setShowAddReport(true)}>+ Add Report</button></div>
            <div className="card-body" style={{paddingTop:24}}>
              {donor.healthReports.length===0?<div className="empty-state"><div className="empty-icon">📋</div><div className="empty-title">No health reports yet</div><div className="empty-desc">Add your first health report to track your wellness over time</div></div>:
              <div className="timeline">
                {donor.healthReports.slice(0,4).map(r=>(
                  <div className="timeline-item" key={r.id}>
                    <div className="timeline-dot"/>
                    <div className="timeline-card">
                      <div className="timeline-date">📅 {r.date}</div>
                      <div className="grid-3" style={{gap:12}}>
                        <div><div style={{fontSize:".72rem",color:"var(--text-muted)",fontWeight:600}}>HEMOGLOBIN</div><div style={{fontWeight:700,fontSize:".95rem"}}>{r.hemoglobin?.toFixed(1)} g/dL</div></div>
                        <div><div style={{fontSize:".72rem",color:"var(--text-muted)",fontWeight:600}}>BLOOD PRESSURE</div><div style={{fontWeight:700,fontSize:".95rem"}}>{r.bp} mmHg</div></div>
                        <div><div style={{fontSize:".72rem",color:"var(--text-muted)",fontWeight:600}}>WEIGHT</div><div style={{fontWeight:700,fontSize:".95rem"}}>{r.weight} kg</div></div>
                      </div>
                      {r.notes&&<p style={{marginTop:10,fontSize:".82rem",color:"var(--text-muted)",fontStyle:"italic"}}>"{r.notes}"</p>}
                    </div>
                  </div>
                ))}
              </div>}
            </div>
          </div>
        </>}

        {/* Profile Tab */}
        {tab==="profile"&&<>
          <div className="dash-header flex items-center justify-between">
            <div><h1 className="dash-title">My Profile</h1><p className="dash-sub">Manage your personal and donation information</p></div>
            <button className="btn btn-primary" onClick={()=>setShowEditProfile(true)}>Edit Profile</button>
          </div>
          <div className="grid-2">
            <div className="card">
              <div className="card-header"><h3 style={{fontWeight:700}}>Personal Information</h3></div>
              <div className="card-body">
                {[["Full Name",donor.name],["Blood Group",<span className="blood-badge">{donor.bloodGroup}</span>],["Age",`${donor.age} years`],["Gender",donor.gender],["City",donor.city],["Phone",donor.phone]].map(([l,v])=>(
                  <div key={l} className="flex justify-between" style={{padding:"10px 0",borderBottom:"1px solid var(--border)"}}>
                    <span style={{fontSize:".82rem",color:"var(--text-muted)",fontWeight:600}}>{l}</span>
                    <span style={{fontSize:".875rem",fontWeight:600}}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-header"><h3 style={{fontWeight:700}}>Donation Stats</h3></div>
              <div className="card-body">
                {[["Total Donations",donor.totalDonations+" donations"],["Last Donation",donor.lastDonation],["Next Eligible",nextEligibleDate.toDateString()],["Status",<span className={`badge ${donor.available?"badge-success":"badge-gray"}`}>{donor.available?"Available":"Unavailable"}</span>]].map(([l,v])=>(
                  <div key={l} className="flex justify-between" style={{padding:"10px 0",borderBottom:"1px solid var(--border)"}}>
                    <span style={{fontSize:".82rem",color:"var(--text-muted)",fontWeight:600}}>{l}</span>
                    <span style={{fontSize:".875rem",fontWeight:600}}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>}

        {/* Health Tab */}
        {tab==="health"&&<>
          <div className="dash-header flex items-center justify-between">
            <div><h1 className="dash-title">Health Reports</h1><p className="dash-sub">Track your hemoglobin, blood pressure, and weight over time</p></div>
            <button className="btn btn-primary" onClick={()=>setShowAddReport(true)}>+ Add Report</button>
          </div>
          {donor.healthReports.length===0?<div className="card" style={{padding:60,textAlign:"center"}}><div style={{fontSize:"3rem",marginBottom:12}}>📋</div><h3 style={{fontWeight:700,marginBottom:8}}>No health reports yet</h3><p style={{color:"var(--text-muted)",marginBottom:20}}>Track your health metrics to monitor your donation eligibility</p><button className="btn btn-primary" onClick={()=>setShowAddReport(true)}>Add Your First Report</button></div>:
          <div className="timeline">
            {donor.healthReports.map(r=>(
              <div className="timeline-item" key={r.id}>
                <div className="timeline-dot"/>
                <div className="timeline-card">
                  <div className="timeline-date">📅 {r.date}</div>
                  <div className="grid-4" style={{gap:16}}>
                    <div style={{textAlign:"center",background:"var(--red-light)",borderRadius:"var(--radius)",padding:12}}>
                      <div style={{fontSize:".7rem",color:"var(--red)",fontWeight:700,marginBottom:4}}>HEMOGLOBIN</div>
                      <div style={{fontWeight:700,fontSize:"1.3rem",color:"var(--red)"}}>{r.hemoglobin?.toFixed(1)}</div>
                      <div style={{fontSize:".72rem",color:"var(--text-muted)"}}>g/dL</div>
                    </div>
                    <div style={{textAlign:"center",background:"var(--blue-light)",borderRadius:"var(--radius)",padding:12}}>
                      <div style={{fontSize:".7rem",color:"var(--blue)",fontWeight:700,marginBottom:4}}>BLOOD PRESSURE</div>
                      <div style={{fontWeight:700,fontSize:"1rem",color:"var(--blue)"}}>{r.bp}</div>
                      <div style={{fontSize:".72rem",color:"var(--text-muted)"}}>mmHg</div>
                    </div>
                    <div style={{textAlign:"center",background:"var(--teal-light)",borderRadius:"var(--radius)",padding:12}}>
                      <div style={{fontSize:".7rem",color:"#1a7a74",fontWeight:700,marginBottom:4}}>WEIGHT</div>
                      <div style={{fontWeight:700,fontSize:"1.3rem",color:"var(--teal)"}}>{r.weight}</div>
                      <div style={{fontSize:".72rem",color:"var(--text-muted)"}}>kg</div>
                    </div>
                    {r.notes&&<div style={{padding:12,background:"var(--bg)",borderRadius:"var(--radius)"}}>
                      <div style={{fontSize:".7rem",color:"var(--text-muted)",fontWeight:700,marginBottom:4}}>NOTES</div>
                      <div style={{fontSize:".8rem",fontStyle:"italic",color:"var(--text-muted)"}}>{r.notes}</div>
                    </div>}
                  </div>
                </div>
              </div>
            ))}
          </div>}
        </>}

        {/* History Tab */}
        {tab==="history"&&<>
          <div className="dash-header"><h1 className="dash-title">Donation History</h1><p className="dash-sub">Your complete blood donation record</p></div>
          <div className="card">
            <div className="card-header"><h3 style={{fontWeight:700}}>All Donations</h3><span className="badge badge-blue">{donor.totalDonations} total</span></div>
            <div className="card-body" style={{padding:0}}>
              {Array.from({length:donor.totalDonations},(_, i)=>{
                const d=new Date(donor.lastDonation);
                d.setDate(d.getDate()-(i*95));
                return(
                  <div key={i} className="flex items-center justify-between" style={{padding:"16px 24px",borderBottom:"1px solid var(--border)"}}>
                    <div className="flex items-center gap-16">
                      <div style={{width:40,height:40,borderRadius:"50%",background:"var(--red-light)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem"}}>🩸</div>
                      <div>
                        <div style={{fontWeight:600,fontSize:".9rem"}}>Whole Blood Donation</div>
                        <div style={{fontSize:".8rem",color:"var(--text-muted)"}}>{d.toDateString()}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-12">
                      <span className="blood-badge">{donor.bloodGroup}</span>
                      <span className="badge badge-success">Completed</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>}
      </div>

      {/* Add Report Modal */}
      {showAddReport&&<div className="modal-overlay" onClick={e=>{if(e.target===e.currentTarget)setShowAddReport(false)}}>
        <div className="modal-box">
          <div className="modal-header"><h3 className="modal-title">Add Health Report</h3><button className="modal-close" onClick={()=>setShowAddReport(false)}>✕</button></div>
          <div className="modal-body">
            <div className="form-group"><label className="form-label">Report Date *</label><input className="form-control" type="date" value={reportForm.date} onChange={e=>setReportForm(f=>({...f,date:e.target.value}))}/></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Hemoglobin (g/dL) *</label><input className="form-control" type="number" step="0.1" placeholder="e.g. 13.5" value={reportForm.hemoglobin} onChange={e=>setReportForm(f=>({...f,hemoglobin:e.target.value}))}/></div>
              <div className="form-group"><label className="form-label">Blood Pressure</label><input className="form-control" placeholder="e.g. 120/80" value={reportForm.bp} onChange={e=>setReportForm(f=>({...f,bp:e.target.value}))}/></div>
            </div>
            <div className="form-group"><label className="form-label">Weight (kg)</label><input className="form-control" type="number" placeholder="e.g. 65" value={reportForm.weight} onChange={e=>setReportForm(f=>({...f,weight:e.target.value}))}/></div>
            <div className="form-group"><label className="form-label">Notes</label><textarea className="form-control" placeholder="Any additional notes..." value={reportForm.notes} onChange={e=>setReportForm(f=>({...f,notes:e.target.value}))}/></div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={()=>setShowAddReport(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleAddReport}>Save Report</button>
          </div>
        </div>
      </div>}

      {/* Edit Profile Modal */}
      {showEditProfile&&<div className="modal-overlay" onClick={e=>{if(e.target===e.currentTarget)setShowEditProfile(false)}}>
        <div className="modal-box">
          <div className="modal-header"><h3 className="modal-title">Edit Profile</h3><button className="modal-close" onClick={()=>setShowEditProfile(false)}>✕</button></div>
          <div className="modal-body">
            <div className="form-group"><label className="form-label">Full Name</label><input className="form-control" value={profileForm.name} onChange={e=>setProfileForm(f=>({...f,name:e.target.value}))}/></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Blood Group</label><select className="form-control" value={profileForm.bloodGroup} onChange={e=>setProfileForm(f=>({...f,bloodGroup:e.target.value}))}>{BLOOD_GROUPS.map(g=><option key={g}>{g}</option>)}</select></div>
              <div className="form-group"><label className="form-label">Age</label><input className="form-control" type="number" value={profileForm.age} onChange={e=>setProfileForm(f=>({...f,age:e.target.value}))}/></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Gender</label><select className="form-control" value={profileForm.gender} onChange={e=>setProfileForm(f=>({...f,gender:e.target.value}))}><option>Male</option><option>Female</option><option>Other</option></select></div>
              <div className="form-group"><label className="form-label">City</label><select className="form-control" value={profileForm.city} onChange={e=>setProfileForm(f=>({...f,city:e.target.value}))}>{CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
            </div>
            <div className="form-group"><label className="form-label">Phone Number</label><input className="form-control" value={profileForm.phone} onChange={e=>setProfileForm(f=>({...f,phone:e.target.value}))}/></div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={()=>setShowEditProfile(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSaveProfile}>Save Changes</button>
          </div>
        </div>
      </div>}
    </div>
  );
}

// ─── PATIENT DASHBOARD ────────────────────────────────────────────────────────
function PatientDashboard({setPage}){
  const {donors} = useContext(DonorContext);
  const {requests,addRequest,closeRequest} = useContext(RequestContext);
  const {notify} = useContext(UIContext);
  const [tab,setTab]=useState("search");
  const [showRequestForm,setShowRequestForm]=useState(false);
  const [search,setSearch]=useState({q:"",bloodGroup:"",city:""});
  const [reqForm,setReqForm]=useState({patientName:"",bloodGroup:"A+",unitsRequired:1,hospital:"",city:"",contact:"",urgency:"urgent"});

  const filteredDonors=useMemo(()=>donors.filter(d=>{
    if(search.bloodGroup&&d.bloodGroup!==search.bloodGroup)return false;
    if(search.city&&d.city!==search.city)return false;
    if(search.q&&!d.name.toLowerCase().includes(search.q.toLowerCase()))return false;
    return true;
  }),[donors,search]);

  const myRequests=requests.slice(0,5);

  const handleSubmitRequest=()=>{
    if(!reqForm.patientName||!reqForm.hospital){notify("Please fill required fields","error");return;}
    addRequest(reqForm);
    setReqForm({patientName:"",bloodGroup:"A+",unitsRequired:1,hospital:"",city:"",contact:"",urgency:"urgent"});
    setShowRequestForm(false);
    notify("Emergency request submitted! Donors will be notified.");
  };

  const sideItems=[
    {key:"search",icon:"🔍",label:"Search Donors"},
    {key:"requests",icon:"🚨",label:"Emergency Requests"},
    {key:"active",icon:"✅",label:"Active Requests"},
  ];

  return(
    <div className="dashboard-layout">
      <div className="sidebar">
        <div style={{padding:"16px 20px 12px",borderBottom:"1px solid var(--border)",marginBottom:16}}>
          <div className="flex items-center gap-12">
            <div style={{width:44,height:44,borderRadius:"50%",background:"#7C3AED",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontWeight:700}}>P</div>
            <div><div style={{fontWeight:700,fontSize:".9rem"}}>Patient Portal</div><div style={{fontSize:".78rem",color:"var(--text-muted)"}}>Life Link</div></div>
          </div>
        </div>
        <div className="sidebar-section">
          <div className="sidebar-label">Navigation</div>
          {sideItems.map(s=>(
            <button key={s.key} className={`sidebar-item ${tab===s.key?"active":""}`} onClick={()=>setTab(s.key)}>
              <span className="sidebar-icon">{s.icon}</span>{s.label}
            </button>
          ))}
        </div>
        <div className="sidebar-section" style={{marginTop:12}}>
          <button className="btn btn-primary" style={{width:"100%",justifyContent:"center",fontSize:".82rem"}} onClick={()=>setShowRequestForm(true)}>🚨 Post Emergency Request</button>
        </div>
      </div>

      <div className="dash-content">
        {tab==="search"&&<>
          <div className="dash-header"><h1 className="dash-title">Find Blood Donors</h1><p className="dash-sub">Search our network of {donors.filter(d=>d.available).length} available donors</p></div>
          <div className="search-panel">
            <div className="search-input-wrap">
              <span className="search-icon">🔍</span>
              <input className="search-input" placeholder="Search donor name..." value={search.q} onChange={e=>setSearch(s=>({...s,q:e.target.value}))}/>
            </div>
            <div className="filter-row">
              <select className="form-control" style={{width:"auto",minWidth:140}} value={search.bloodGroup} onChange={e=>setSearch(s=>({...s,bloodGroup:e.target.value}))}>
                <option value="">All Blood Groups</option>{BLOOD_GROUPS.map(g=><option key={g}>{g}</option>)}
              </select>
              <select className="form-control" style={{width:"auto",minWidth:140}} value={search.city} onChange={e=>setSearch(s=>({...s,city:e.target.value}))}>
                <option value="">All Cities</option>{CITIES.map(c=><option key={c}>{c}</option>)}
              </select>
              <button className="btn btn-secondary btn-sm" onClick={()=>setSearch({q:"",bloodGroup:"",city:""})}>Clear Filters</button>
              <span style={{marginLeft:"auto",fontSize:".82rem",color:"var(--text-muted)",alignSelf:"center"}}>{filteredDonors.length} donors found</span>
            </div>
          </div>
          {filteredDonors.length===0?
            <div className="empty-state"><div className="empty-icon">🔍</div><div className="empty-title">No donors found</div><div className="empty-desc">Try adjusting your search filters</div></div>:
            <div className="grid-auto">
              {filteredDonors.map(d=><DonorCard key={d.id} donor={d} notify={notify}/>)}
            </div>}
        </>}

        {tab==="requests"&&<>
          <div className="dash-header flex items-center justify-between">
            <div><h1 className="dash-title">Emergency Requests</h1><p className="dash-sub">Active blood requests in the network</p></div>
            <button className="btn btn-primary" onClick={()=>setShowRequestForm(true)}>+ New Request</button>
          </div>
          <div className="grid-auto">
            {requests.filter(r=>r.active).map(r=><EmergencyCard key={r.id} request={r} onClose={()=>{closeRequest(r.id);notify("Request marked as fulfilled");}}/>)}
          </div>
        </>}

        {tab==="active"&&<>
          <div className="dash-header"><h1 className="dash-title">Your Requests</h1><p className="dash-sub">Track your submitted emergency requests</p></div>
          <div className="grid-auto">
            {myRequests.map(r=><EmergencyCard key={r.id} request={r} showClose onClose={()=>{closeRequest(r.id);notify("Request closed");}}/>)}
          </div>
        </>}
      </div>

      {showRequestForm&&<div className="modal-overlay" onClick={e=>{if(e.target===e.currentTarget)setShowRequestForm(false)}}>
        <div className="modal-box">
          <div className="modal-header"><h3 className="modal-title">🚨 Emergency Blood Request</h3><button className="modal-close" onClick={()=>setShowRequestForm(false)}>✕</button></div>
          <div className="modal-body">
            <div style={{background:"var(--red-light)",border:"1px solid #fca5a5",borderRadius:"var(--radius)",padding:"12px 16px",marginBottom:20,fontSize:".82rem",color:"var(--red)",fontWeight:500}}>⚠️ This request will be broadcast to all compatible donors immediately</div>
            <div className="form-group"><label className="form-label">Patient Name *</label><input className="form-control" placeholder="Full name of patient" value={reqForm.patientName} onChange={e=>setReqForm(f=>({...f,patientName:e.target.value}))}/></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Blood Group *</label><select className="form-control" value={reqForm.bloodGroup} onChange={e=>setReqForm(f=>({...f,bloodGroup:e.target.value}))}>{BLOOD_GROUPS.map(g=><option key={g}>{g}</option>)}</select></div>
              <div className="form-group"><label className="form-label">Units Required</label><input className="form-control" type="number" min="1" max="10" value={reqForm.unitsRequired} onChange={e=>setReqForm(f=>({...f,unitsRequired:parseInt(e.target.value)}))}/></div>
            </div>
            <div className="form-group"><label className="form-label">Hospital Name *</label><input className="form-control" placeholder="Hospital where blood is needed" value={reqForm.hospital} onChange={e=>setReqForm(f=>({...f,hospital:e.target.value}))}/></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">City</label><select className="form-control" value={reqForm.city} onChange={e=>setReqForm(f=>({...f,city:e.target.value}))}><option value="">Select city</option>{CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
              <div className="form-group"><label className="form-label">Contact Number</label><input className="form-control" placeholder="+91 98765 43210" value={reqForm.contact} onChange={e=>setReqForm(f=>({...f,contact:e.target.value}))}/></div>
            </div>
            <div className="form-group"><label className="form-label">Urgency Level</label>
              <div className="flex gap-8">
                {["critical","urgent","moderate"].map(u=>(
                  <button key={u} className={`btn btn-sm`} style={{flex:1,justifyContent:"center",background:reqForm.urgency===u?(u==="critical"?"var(--red)":u==="urgent"?"var(--warning)":"var(--teal)"):"var(--bg)",color:reqForm.urgency===u?"white":"var(--text-muted)",border:"1.5px solid "+(u==="critical"?"var(--red)":u==="urgent"?"var(--warning)":"var(--teal)"),textTransform:"capitalize"}} onClick={()=>setReqForm(f=>({...f,urgency:u}))}>{u}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={()=>setShowRequestForm(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSubmitRequest}>Submit Request</button>
          </div>
        </div>
      </div>}
    </div>
  );
}

// ─── BLOOD BANK DASHBOARD ─────────────────────────────────────────────────────
function BloodBankDashboard(){
  const {bloodBanks,updateInventory} = useContext(BloodBankContext);
  const {requests} = useContext(RequestContext);
  const {notify} = useContext(UIContext);
  const [tab,setTab]=useState("overview");
  const [selectedBank,setSelectedBank]=useState(bloodBanks[0]);
  const [editingGroup,setEditingGroup]=useState(null);
  const [editVal,setEditVal]=useState("");

  const bank=bloodBanks.find(b=>b.id===selectedBank.id)||bloodBanks[0];
  const totalUnits=Object.values(bank.inventory).reduce((a,b)=>a+b,0);
  const criticalGroups=Object.entries(bank.inventory).filter(([,u])=>u<15).length;

  const handleUpdate=()=>{
    updateInventory(bank.id,editingGroup,parseInt(editVal)||0);
    setEditingGroup(null);
    notify(`${editingGroup} inventory updated to ${editVal} units`);
  };

  const getBarColor=(units)=>units<15?"fill-critical":units<40?"fill-low":"fill-good";

  const sideItems=[
    {key:"overview",icon:"📊",label:"Overview"},
    {key:"inventory",icon:"🩸",label:"Inventory"},
    {key:"banks",icon:"🏥",label:"All Banks"},
    {key:"demand",icon:"📈",label:"Demand Overview"},
  ];

  return(
    <div className="dashboard-layout">
      <div className="sidebar">
        <div style={{padding:"16px 20px 12px",borderBottom:"1px solid var(--border)",marginBottom:16}}>
          <div className="flex items-center gap-12">
            <div style={{width:44,height:44,borderRadius:10,background:"#059669",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:"1.1rem"}}>🏥</div>
            <div><div style={{fontWeight:700,fontSize:".875rem"}}>{bank.name}</div><div style={{fontSize:".78rem",color:"var(--text-muted)"}}>{bank.city}</div></div>
          </div>
        </div>
        <div className="sidebar-section">
          <div className="sidebar-label">Navigation</div>
          {sideItems.map(s=>(
            <button key={s.key} className={`sidebar-item ${tab===s.key?"active":""}`} onClick={()=>setTab(s.key)}>
              <span className="sidebar-icon">{s.icon}</span>{s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="dash-content">
        {tab==="overview"&&<>
          <div className="dash-header"><h1 className="dash-title">Blood Bank Dashboard</h1><p className="dash-sub">{bank.name} · {bank.city}</p></div>
          <div className="grid-4 mb-24">
            <div className="stat-card"><div className="stat-icon stat-icon-teal">🩸</div><div className="stat-num">{totalUnits}</div><div className="stat-label">Total Units</div></div>
            <div className="stat-card"><div className="stat-icon" style={{background:criticalGroups>0?"var(--red-light)":"var(--success-light)"}}>{criticalGroups>0?"⚠️":"✅"}</div><div className="stat-num" style={{color:criticalGroups>0?"var(--red)":"var(--success)"}}>{criticalGroups}</div><div className="stat-label">Critical Groups</div></div>
            <div className="stat-card"><div className="stat-icon stat-icon-blue">📋</div><div className="stat-num">{requests.filter(r=>r.active).length}</div><div className="stat-label">Active Requests</div></div>
            <div className="stat-card"><div className="stat-icon stat-icon-green">📅</div><div className="stat-num" style={{fontSize:"1rem"}}>{bank.lastUpdated}</div><div className="stat-label">Last Updated</div></div>
          </div>
          <div className="card mb-24">
            <div className="card-header"><h3 style={{fontWeight:700}}>Blood Inventory Summary</h3><span className={`badge ${bank.open?"badge-success":"badge-red"}`}>{bank.open?"Open":"Closed"}</span></div>
            <div className="card-body">
              <div className="grid-4">
                {Object.entries(bank.inventory).map(([g,u])=>(
                  <div className="inv-card" key={g}>
                    <div className="inv-blood">{g}</div>
                    <div className="inv-units">{u}</div>
                    <div className="inv-label">units available</div>
                    <div className="inv-bar"><div className={`inv-fill ${getBarColor(u)}`} style={{width:`${Math.min(100,u/80*100)}%`}}/></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>}

        {tab==="inventory"&&<>
          <div className="dash-header flex items-center justify-between">
            <div><h1 className="dash-title">Manage Inventory</h1><p className="dash-sub">Update blood unit counts for each blood group</p></div>
            <span className={`badge ${bank.open?"badge-success":"badge-red"}`} style={{fontSize:".875rem",padding:"6px 14px"}}>{bank.open?"🟢 Open":"🔴 Closed"}</span>
          </div>
          <div className="card">
            <div className="card-body" style={{padding:0}}>
              {Object.entries(bank.inventory).map(([g,u])=>(
                <div key={g} className="flex items-center justify-between" style={{padding:"16px 24px",borderBottom:"1px solid var(--border)"}}>
                  <div className="flex items-center gap-16">
                    <span className="blood-badge" style={{fontSize:"1rem",padding:"6px 14px"}}>{g}</span>
                    <div>
                      <div style={{fontWeight:700,fontSize:".95rem"}}>{u} units</div>
                      <div style={{fontSize:".78rem",color:u<15?"var(--red)":u<40?"var(--warning)":"var(--success)",fontWeight:600}}>{u<15?"⚠️ Critical":u<40?"↓ Low":"✓ Adequate"}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-12">
                    <div className="inv-bar" style={{width:100}}><div className={`inv-fill ${getBarColor(u)}`} style={{width:`${Math.min(100,u/80*100)}%`}}/></div>
                    {editingGroup===g?
                      <div className="flex items-center gap-8">
                        <input className="form-control" type="number" value={editVal} onChange={e=>setEditVal(e.target.value)} style={{width:80,padding:"6px 10px"}}/>
                        <button className="btn btn-primary btn-sm" onClick={handleUpdate}>Save</button>
                        <button className="btn btn-secondary btn-sm" onClick={()=>setEditingGroup(null)}>Cancel</button>
                      </div>:
                      <button className="btn btn-secondary btn-sm" onClick={()=>{setEditingGroup(g);setEditVal(u);}}>Edit</button>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>}

        {tab==="banks"&&<>
          <div className="dash-header"><h1 className="dash-title">All Blood Banks</h1><p className="dash-sub">Network of {bloodBanks.length} registered blood banks</p></div>
          <div className="grid-auto">
            {bloodBanks.map(b=>(
              <div key={b.id} className="bank-card card-hover" onClick={()=>{setSelectedBank(b);setTab("inventory");}}>
                <div className="flex items-center justify-between mb-12">
                  <div style={{width:40,height:40,borderRadius:10,background:"var(--success-light)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem"}}>🏥</div>
                  <span className={b.open?"bank-status-open":"bank-status-closed"}>{b.open?"● Open":"● Closed"}</span>
                </div>
                <div className="bank-name">{b.name}</div>
                <div className="bank-city">📍 {b.city}</div>
                <div style={{fontSize:".78rem",color:"var(--text-muted)",marginTop:4}}>{b.phone}</div>
                <div className="divider"/>
                <div className="flex gap-8" style={{flexWrap:"wrap"}}>
                  {Object.entries(b.inventory).filter(([,u])=>u<20).map(([g])=>(
                    <span key={g} className="badge badge-red" style={{fontSize:".7rem"}}>{g} low</span>
                  ))}
                  {Object.values(b.inventory).every(u=>u>=20)&&<span className="badge badge-success" style={{fontSize:".7rem"}}>All groups adequate</span>}
                </div>
              </div>
            ))}
          </div>
        </>}

        {tab==="demand"&&<>
          <div className="dash-header"><h1 className="dash-title">Demand Overview</h1><p className="dash-sub">Active emergency requests by blood group</p></div>
          <div className="grid-2">
            <div className="card">
              <div className="card-header"><h3 style={{fontWeight:700}}>Requests by Blood Group</h3></div>
              <div className="card-body" style={{padding:0}}>
                {BLOOD_GROUPS.map(g=>{
                  const count=requests.filter(r=>r.bloodGroup===g&&r.active).length;
                  return(
                    <div key={g} className="flex items-center justify-between" style={{padding:"12px 24px",borderBottom:"1px solid var(--border)"}}>
                      <div className="flex items-center gap-12"><span className="blood-badge">{g}</span><div style={{height:6,borderRadius:3,background:"var(--red)",width:count*20,minWidth:4,transition:"width .3s"}}/></div>
                      <span style={{fontWeight:700,fontSize:".9rem"}}>{count} requests</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="card">
              <div className="card-header"><h3 style={{fontWeight:700}}>Recent Emergency Requests</h3></div>
              <div className="card-body" style={{padding:0}}>
                {requests.filter(r=>r.active).slice(0,6).map(r=>(
                  <div key={r.id} className="flex items-center justify-between" style={{padding:"12px 24px",borderBottom:"1px solid var(--border)"}}>
                    <div>
                      <div className="flex items-center gap-8 mb-4"><span className="blood-badge" style={{fontSize:".75rem",padding:"2px 8px"}}>{r.bloodGroup}</span><span className={`urgency-badge-${r.urgency}`}>{r.urgency}</span></div>
                      <div style={{fontSize:".82rem",color:"var(--text-muted)"}}>{r.hospital} · {r.city}</div>
                    </div>
                    <div style={{fontSize:".82rem",fontWeight:600}}>{r.unitsRequired}u</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>}
      </div>
    </div>
  );
}

// ─── SEARCH PAGE ──────────────────────────────────────────────────────────────
function SearchPage(){
  const {donors} = useContext(DonorContext);
  const {notify} = useContext(UIContext);
  const [filters,setFilters]=useState({q:"",bloodGroup:"",city:"",available:false});

  const filtered=useMemo(()=>donors.filter(d=>{
    if(filters.bloodGroup&&d.bloodGroup!==filters.bloodGroup)return false;
    if(filters.city&&d.city!==filters.city)return false;
    if(filters.available&&!d.available)return false;
    if(filters.q&&!d.name.toLowerCase().includes(filters.q.toLowerCase()))return false;
    return true;
  }),[donors,filters]);

  return(
    <div className="page-wrapper">
      <div className="dash-header">
        <h1 className="dash-title" style={{fontSize:"1.8rem"}}>Find Blood Donors</h1>
        <p className="dash-sub">Search across {donors.length} registered donors in our network</p>
      </div>
      <div className="search-panel">
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input className="search-input" placeholder="Search by donor name..." value={filters.q} onChange={e=>setFilters(f=>({...f,q:e.target.value}))}/>
        </div>
        <div className="filter-row">
          <select className="form-control" style={{width:"auto",minWidth:150}} value={filters.bloodGroup} onChange={e=>setFilters(f=>({...f,bloodGroup:e.target.value}))}>
            <option value="">All Blood Groups</option>{BLOOD_GROUPS.map(g=><option key={g}>{g}</option>)}
          </select>
          <select className="form-control" style={{width:"auto",minWidth:140}} value={filters.city} onChange={e=>setFilters(f=>({...f,city:e.target.value}))}>
            <option value="">All Cities</option>{CITIES.map(c=><option key={c}>{c}</option>)}
          </select>
          <label className="flex items-center gap-8" style={{cursor:"pointer",fontSize:".875rem",fontWeight:500}}>
            <input type="checkbox" checked={filters.available} onChange={e=>setFilters(f=>({...f,available:e.target.checked}))} style={{accentColor:"var(--success)"}}/>Available Only
          </label>
          <button className="btn btn-secondary btn-sm" onClick={()=>setFilters({q:"",bloodGroup:"",city:"",available:false})}>Clear All</button>
          <span style={{marginLeft:"auto",fontSize:".82rem",color:"var(--text-muted)",alignSelf:"center",fontWeight:600}}>{filtered.length} of {donors.length} donors</span>
        </div>
      </div>
      {filtered.length===0?
        <div className="empty-state"><div className="empty-icon">🔍</div><div className="empty-title">No donors match your filters</div><div className="empty-desc">Try adjusting or clearing your search filters to see more donors</div></div>:
        <div className="grid-auto">{filtered.map(d=><DonorCard key={d.id} donor={d} notify={notify}/>)}</div>}
    </div>
  );
}

// ─── EMERGENCY FEED ───────────────────────────────────────────────────────────
function EmergencyFeed(){
  const {requests,addRequest,closeRequest} = useContext(RequestContext);
  const {notify} = useContext(UIContext);
  const {currentUser,role} = useContext(UserContext);
  const [filter,setFilter]=useState({urgency:"",bloodGroup:"",city:""});
  const [showForm,setShowForm]=useState(false);
  const [reqForm,setReqForm]=useState({patientName:"",bloodGroup:"A+",unitsRequired:1,hospital:"",city:"",contact:"",urgency:"urgent"});

  const filtered=requests.filter(r=>{
    if(!r.active)return false;
    if(filter.urgency&&r.urgency!==filter.urgency)return false;
    if(filter.bloodGroup&&r.bloodGroup!==filter.bloodGroup)return false;
    if(filter.city&&r.city!==filter.city)return false;
    return true;
  });

  const criticalCount=filtered.filter(r=>r.urgency==="critical").length;

  return(
    <div className="page-wrapper">
      <div className="flex items-center justify-between mb-24">
        <div>
          <h1 className="dash-title" style={{fontSize:"1.8rem"}}>Emergency Feed</h1>
          <p className="dash-sub">{filtered.length} active requests · {criticalCount} critical</p>
        </div>
        {(role==="patient"||!currentUser)&&<button className="btn btn-primary" onClick={()=>showForm?setShowForm(false):setShowForm(true)}>🚨 Post Emergency Request</button>}
      </div>

      {criticalCount>0&&<div style={{background:"var(--red-light)",border:"1.5px solid #fca5a5",borderRadius:"var(--radius-lg)",padding:"14px 20px",marginBottom:20,display:"flex",alignItems:"center",gap:12}}>
        <span style={{fontSize:"1.3rem",animation:"pulse 1.5s infinite"}}>🚨</span>
        <div><div style={{fontWeight:700,color:"var(--red)"}}>Critical Alert</div><div style={{fontSize:".85rem",color:"#991b1b"}}>{criticalCount} critical request{criticalCount>1?"s":""} need immediate attention</div></div>
      </div>}

      <div className="search-panel" style={{marginBottom:24}}>
        <div className="filter-row" style={{marginTop:0}}>
          <select className="form-control" style={{width:"auto",minWidth:140}} value={filter.urgency} onChange={e=>setFilter(f=>({...f,urgency:e.target.value}))}>
            <option value="">All Urgencies</option><option value="critical">Critical</option><option value="urgent">Urgent</option><option value="moderate">Moderate</option>
          </select>
          <select className="form-control" style={{width:"auto",minWidth:150}} value={filter.bloodGroup} onChange={e=>setFilter(f=>({...f,bloodGroup:e.target.value}))}>
            <option value="">All Blood Groups</option>{BLOOD_GROUPS.map(g=><option key={g}>{g}</option>)}
          </select>
          <select className="form-control" style={{width:"auto",minWidth:140}} value={filter.city} onChange={e=>setFilter(f=>({...f,city:e.target.value}))}>
            <option value="">All Cities</option>{CITIES.map(c=><option key={c}>{c}</option>)}
          </select>
          <button className="btn btn-secondary btn-sm" onClick={()=>setFilter({urgency:"",bloodGroup:"",city:""})}>Clear</button>
        </div>
      </div>

      <div className="grid-auto">
        {filtered.map(r=><EmergencyCard key={r.id} request={r} showClose={role==="patient"} onClose={()=>{closeRequest(r.id);notify("Request marked as fulfilled");}}/>)}
        {filtered.length===0&&<div className="empty-state" style={{gridColumn:"1/-1"}}><div className="empty-icon">🏥</div><div className="empty-title">No active requests</div><div className="empty-desc">There are currently no emergency blood requests matching your filters.</div></div>}
      </div>

      {showForm&&<div className="modal-overlay" onClick={e=>{if(e.target===e.currentTarget)setShowForm(false)}}>
        <div className="modal-box">
          <div className="modal-header"><h3 className="modal-title">🚨 Post Emergency Request</h3><button className="modal-close" onClick={()=>setShowForm(false)}>✕</button></div>
          <div className="modal-body">
            <div className="form-group"><label className="form-label">Patient Name *</label><input className="form-control" placeholder="Full name" value={reqForm.patientName} onChange={e=>setReqForm(f=>({...f,patientName:e.target.value}))}/></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Blood Group</label><select className="form-control" value={reqForm.bloodGroup} onChange={e=>setReqForm(f=>({...f,bloodGroup:e.target.value}))}>{BLOOD_GROUPS.map(g=><option key={g}>{g}</option>)}</select></div>
              <div className="form-group"><label className="form-label">Units Required</label><input className="form-control" type="number" min="1" value={reqForm.unitsRequired} onChange={e=>setReqForm(f=>({...f,unitsRequired:parseInt(e.target.value)}))}/></div>
            </div>
            <div className="form-group"><label className="form-label">Hospital *</label><input className="form-control" value={reqForm.hospital} onChange={e=>setReqForm(f=>({...f,hospital:e.target.value}))}/></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">City</label><select className="form-control" value={reqForm.city} onChange={e=>setReqForm(f=>({...f,city:e.target.value}))}><option value="">Select</option>{CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
              <div className="form-group"><label className="form-label">Contact</label><input className="form-control" value={reqForm.contact} onChange={e=>setReqForm(f=>({...f,contact:e.target.value}))}/></div>
            </div>
            <div className="form-group"><label className="form-label">Urgency</label>
              <div className="flex gap-8">{["critical","urgent","moderate"].map(u=>(
                <button key={u} className="btn btn-sm" style={{flex:1,justifyContent:"center",background:reqForm.urgency===u?(u==="critical"?"var(--red)":u==="urgent"?"var(--warning)":"var(--teal)"):"transparent",color:reqForm.urgency===u?"white":"var(--text-muted)",border:"1.5px solid "+(u==="critical"?"var(--red)":u==="urgent"?"var(--warning)":"var(--teal)"),textTransform:"capitalize"}} onClick={()=>setReqForm(f=>({...f,urgency:u}))}>{u}</button>
              ))}</div>
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={()=>setShowForm(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={()=>{if(!reqForm.patientName||!reqForm.hospital){notify("Fill required fields","error");return;}addRequest(reqForm);setReqForm({patientName:"",bloodGroup:"A+",unitsRequired:1,hospital:"",city:"",contact:"",urgency:"urgent"});setShowForm(false);notify("Emergency request posted!");}} >Post Request</button>
          </div>
        </div>
      </div>}
    </div>
  );
}

// ─── REUSABLE COMPONENTS ──────────────────────────────────────────────────────
function DonorCard({donor,notify}){
  return(
    <div className="donor-card">
      <div className="flex items-center gap-12 mb-12">
        <div className="donor-avatar" style={{background:donor.color}}>{donor.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</div>
        <div style={{flex:1}}>
          <div className="donor-name">{donor.name}</div>
          <div className="donor-meta">{donor.age} yrs · {donor.gender}</div>
        </div>
        <span className="blood-badge">{donor.bloodGroup}</span>
      </div>
      <div className="flex items-center gap-8 mb-12">
        <span className="availability-dot" style={{background:donor.available?"var(--success)":"var(--text-muted)"}}/>
        <span style={{fontSize:".78rem",color:donor.available?"var(--success)":"var(--text-muted)",fontWeight:600}}>{donor.available?"Available":"Unavailable"}</span>
        <span style={{marginLeft:"auto",fontSize:".78rem",color:"var(--text-muted)"}}>📍 {donor.city}</span>
      </div>
      <div className="flex justify-between" style={{fontSize:".75rem",color:"var(--text-muted)",marginBottom:16,padding:"8px 10px",background:"var(--bg)",borderRadius:"var(--radius)"}}>
        <span>Last donated: <b>{donor.lastDonation}</b></span>
        <span>🩸 {donor.totalDonations} times</span>
      </div>
      <div className="flex gap-8">
        <button className="btn btn-primary btn-sm" style={{flex:1,justifyContent:"center"}} onClick={()=>notify(`Contacting ${donor.name} at ${donor.phone}`)}>Contact</button>
        {!donor.available&&<button className="btn btn-secondary btn-sm" onClick={()=>notify(`${donor.name} is currently unavailable`)}>Request</button>}
      </div>
    </div>
  );
}

function EmergencyCard({request:r,onClose,showClose}){
  return(
    <div className={`emergency-card ${r.urgency}`}>
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-8">
          <span className="blood-badge">{r.bloodGroup}</span>
          <span className={`urgency-badge-${r.urgency}`}>{r.urgency.toUpperCase()}</span>
        </div>
        <span style={{fontSize:".78rem",color:"var(--text-muted)"}}>{r.timestamp}</span>
      </div>
      <h4 style={{fontWeight:700,marginBottom:4,fontSize:".95rem"}}>{r.patientName}</h4>
      <p style={{fontSize:".82rem",color:"var(--text-muted)",marginBottom:12}}>{r.unitsRequired} unit{r.unitsRequired>1?"s":""} needed</p>
      <div style={{background:"var(--bg)",borderRadius:"var(--radius)",padding:"10px 12px",marginBottom:14}}>
        <div style={{fontSize:".8rem",fontWeight:600,marginBottom:2}}>🏥 {r.hospital}</div>
        <div style={{fontSize:".78rem",color:"var(--text-muted)"}}>📍 {r.city}</div>
        {r.contact&&<div style={{fontSize:".78rem",color:"var(--text-muted)"}}>📞 {r.contact}</div>}
      </div>
      <div className="flex gap-8">
        <button className="btn btn-primary btn-sm" style={{flex:1,justifyContent:"center"}}>Respond</button>
        {(showClose||onClose)&&<button className="btn btn-secondary btn-sm" onClick={onClose}>Mark Fulfilled</button>}
      </div>
    </div>
  );
}

// ─── NOTIFICATION ─────────────────────────────────────────────────────────────
function Notification(){
  const {notification} = useContext(UIContext);
  if(!notification)return null;
  return(
    <div className={`notif ${notification.type==="success"?"notif-success":notification.type==="error"?"notif-error":""}`}>
      {notification.type==="success"?"✅ ":notification.type==="error"?"❌ ":""}{notification.msg}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App(){
  const [page,setPage]=useState("landing");

  return(
    <>
      <style>{STYLES}</style>
      <UIProvider>
        <UserProvider>
          <DonorProvider>
            <BloodBankProvider>
              <RequestProvider>
                <AppContent page={page} setPage={setPage}/>
              </RequestProvider>
            </BloodBankProvider>
          </DonorProvider>
        </UserProvider>
      </UIProvider>
    </>
  );
}

function AppContent({page,setPage}){
  const {role} = useContext(UserContext);
  const showNavbar=true;

  return(
    <div className="app-shell">
      {showNavbar&&<Navbar page={page} setPage={setPage}/>}
      <main className="main-content">
        {page==="landing"&&<LandingPage setPage={setPage}/>}
        {page==="login"&&<LoginPage setPage={setPage}/>}
        {page==="register"&&<RegisterPage setPage={setPage}/>}
        {page==="donor-dash"&&<DonorDashboard/>}
        {page==="patient-dash"&&<PatientDashboard setPage={setPage}/>}
        {page==="bank-dash"&&<BloodBankDashboard/>}
        {page==="search"&&<SearchPage/>}
        {page==="emergency"&&<EmergencyFeed/>}
      </main>
      <Notification/>
    </div>
  );
}
