// =====================================================
// MediTour - In-Memory Backend & State Management
// =====================================================

const MediTour = (() => {

  // ---------- In-Memory Database ----------
  const DB = {
    users: [
      { id: 1, name: "Alex Johnson", email: "alex@example.com", password: "password123", language: "English" },
      { id: 2, name: "Maria Garcia", email: "maria@example.com", password: "pass456", language: "Spanish" }
    ],
    destinations: [
      {
        id: 1, country: "Singapore", specialty: "Advanced Oncology & Neurology", accreditation: "JCI Accredited",
        description: "Singapore offers unparalleled medical infrastructure and leading specialists in complex surgical procedures, maintaining the highest global standards for patient safety and care.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAa1hOmb-qdzWktX6-q0GUcUWu92_LhWgL8PbBEPPQ2koKeI8Yq-1Ys4d3bd_Vc0s8D_AdhbC0rdjvxqsZ1juHoNqwIyVrPIqyUJPQSN29KbW9Gi8-AIk2lO2iwEPY7lCYtIWwcWCqd5HjHL-b4TzisS85Nkq2qzvMnKXGZp8U8br8RbE6UbvhLTSsjbcSEteNJAO0M6uKL_aRCZecRnkVJyvRptjdH6BClvvmQb_Ohu3PjOe1MMFx7lW8hgcgnnCLExHF6RgBUDTKj"
      },
      {
        id: 2, country: "Thailand", specialty: "Orthopedics & Aesthetics", accreditation: "JCI Accredited",
        description: "Renowned for combining premium hospitality with exceptional medical expertise, Thailand provides world-class orthopedic and aesthetic care in serene, supportive environments.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzD9nuojhaYzqDdF3kjetNNAIFChn98mGieuMTwDgDIj7FWnFltu4EP0UGEm7-A4V7hf5OnXlPmY_PzQMOhXvdRpjSP_CqVVllWuwvoirdO7_nxRjuQNqeVuiit1-0PkHyuS0mWVfGEq4IpIwcsj6nHcPMx87FvXMqltBOVx6P7rShPuOGw4o20yu5HveSQYR6lp_NuUBAsduWJ-C_eC9MN6hKAZ-qHgCk8zTNPAayHi-2NYp2ZbZcItn-IOaVpaMSXS-Skq2XG97U"
      },
      {
        id: 3, country: "Spain", specialty: "Fertility & Cardiology", accreditation: "JCI Accredited",
        description: "Spain's healthcare system is globally recognized for pioneering fertility treatments and cardiovascular care, offering patients cutting-edge treatments in a comfortable setting.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_7TEK9e89Mln0Em69WRkk-oXf_OsYGW1UltgHI3RpGrZa_CbTELjgWsu_dE6vhG8vzvR3jd8slenuvmquErEPhaIIqfNoX6n-W33cvbA8eXKyhxgqNwbTXoFo9b-kvAqrq5NenmFiUfqpCWVDvG5FfXov8OvLbGjrG_lUDo4JdDLnRE1i0i0B6Z5ixJav_O0UNyl2TBUMPdokzPVAVxhRRQRZfkPv8jxFIuUNPHKelQwIBWfCqroPchBmAdbBwQIM24aB1gdNw9tb"
      },
      {
        id: 4, country: "Mexico", specialty: "Bariatrics & Dentistry", accreditation: "JCI Accredited",
        description: "Providing highly specialized bariatric and dental procedures, Mexico's premium medical facilities offer North American standards of care with exceptional accessibility.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWeg64aiTIBt8dR4xqrxsiaCpQZGdsFsgb9KvsY7YY4T-_6j-bgf0WTf5SFsA58ijxoSPHW6tBU58Sodr8WtozYv1ehYzB5-7LGc8LCSvsOs8VDPdOj6-NxqV8QJ_ZdhOlEptlm-wMTHCBhH1oYH6amg8RQvVBggIFIfvEct5W32P4sqcMCHttXhuQ7wVI1sHE21T3UOgU5gKVJuVrf_bVFany39Pyql_Dzvo9K5k6s9kIsb-L1-oFQfFQrCB-EB1QkChI840bFTBV"
      }
    ],
    procedures: [
      { id: 1, name: "Joint Replacement", category: "Orthopedics", icon: "accessible_forward", description: "Restore mobility and eliminate chronic pain with state-of-the-art hip and knee replacements." },
      { id: 2, name: "Cardiac Surgery", category: "Cardiology", icon: "favorite", description: "Advanced cardiovascular procedures including bypass and valve repair by leading heart institutes." },
      { id: 3, name: "Dental Implants", category: "Dentistry", icon: "dentistry", description: "Comprehensive restorative dentistry utilizing premium titanium implants for a permanent smile." },
      { id: 4, name: "Bariatric Surgery", category: "Bariatrics", icon: "monitor_weight", description: "Life-changing weight loss procedures such as gastric bypass and sleeve gastrectomy." },
      { id: 5, name: "Cosmetic Surgery", category: "Cosmetics", icon: "face_retouching_natural", description: "Aesthetic enhancements performed by board-certified plastic surgeons in accredited facilities." },
      { id: 6, name: "Vision Correction", category: "Orthopedics", icon: "visibility", description: "Advanced LASIK and cataract surgeries using cutting-edge laser technology for optimal results." },
      { id: 7, name: "Fertility Treatments", category: "Cardiology", icon: "child_care", description: "World-leading IVF and reproductive medicine programs with exceptional success rates." },
      { id: 8, name: "Spine Surgery", category: "Orthopedics", icon: "back_hand", description: "Minimally invasive spinal procedures for herniated discs, stenosis, and scoliosis correction." },
      { id: 9, name: "Oncology Treatment", category: "Cosmetics", icon: "biotech", description: "Comprehensive cancer care with targeted therapies, immunotherapy, and precision radiation." }
    ],
    hospitals: [
      {
        id: 1, name: "Bumrungrad International Hospital", location: "Bangkok, Thailand",
        accreditations: ["JCI Accredited", "Global Healthcare Certified"],
        description: "A pioneer in global healthcare, offering multi-specialty care with advanced robotic surgical suites. Renowned for its dedicated international patient concierge, ensuring seamless coordination from initial diagnosis through post-operative recovery.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZiQRTsyvgzwz1Ylm_mXvP3pTm8osk6f1qKJLXOh7T_bU9YDyA4GVQcfMJgPOVbgQddB51mLaQqoF6fApyHCF1j-qDHrRmOmv2GiUxCnDDT6bzySUt-_UydLrrFRwOE49jstD6fUTNuU8ZYgI06sjMWhUZOuqMobJNHfUQVci8DAZK43hIV1pT9hShOX4ygBQD2zGiabqjQfdelZd_BiHx-wADD-_QFB9uXdCivzOgl15Oc2SormzdgaO65X3T-1dd1MeWG1Nj2hPR"
      },
      {
        id: 2, name: "Acıbadem Maslak Hospital", location: "Istanbul, Turkey",
        accreditations: ["JCI Accredited", "TEMOS Excellence"],
        description: "Specializing in complex oncology and cardiovascular interventions. Acıbadem integrates cutting-edge clinical technology with a healing environment, featuring LEED Gold certified architecture designed specifically to reduce patient anxiety.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLL4pPKULknU-LD8EaoTvnZxnTRBOvlPBL9rpeaabmAzIqaY81BepSwGV0tGLCzlP9txSUYt9v885lu-byK17Bw3vo8hDkmEYbBGwmb33O-N8LYIKwTcPKKT4e9UcCq7L5wp9Gwm-uCTPx_OWw3KsJdQDHrZwPMSijVMnAW50rtIArZ2H6R7256WQ07Rx9hiyOyIOgsOGbkEWexNSccwYnjYhe_Kge5xLfJ2mGFuTb9G2PHo1G5yArPFwtWtngMiomRxF5yxNUZ4bL"
      },
      {
        id: 3, name: "Gleneagles Hospital Singapore", location: "Singapore",
        accreditations: ["JCI Accredited", "TEMOS Excellence"],
        description: "One of Asia's premier private hospitals with specialist centres covering oncology, cardiology and neurology. Features state-of-the-art diagnostic imaging and a dedicated medical tourism programme with multilingual patient liaisons.",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAa1hOmb-qdzWktX6-q0GUcUWu92_LhWgL8PbBEPPQ2koKeI8Yq-1Ys4d3bd_Vc0s8D_AdhbC0rdjvxqsZ1juHoNqwIyVrPIqyUJPQSN29KbW9Gi8-AIk2lO2iwEPY7lCYtIWwcWCqd5HjHL-b4TzisS85Nkq2qzvMnKXGZp8U8br8RbE6UbvhLTSsjbcSEteNJAO0M6uKL_aRCZecRnkVJyvRptjdH6BClvvmQb_Ohu3PjOe1MMFx7lW8hgcgnnCLExHF6RgBUDTKj"
      }
    ],
    bookings: [],
    triageSessions: [],
    chatMessages: [
      { id: 1, sender: "doctor", name: "Dr. Sarah Jenkins", text: "Hello. How have the headaches been since our last consultation?", time: "10:02 AM", lang: "EN" },
      { id: 2, sender: "patient", name: "You", text: "They have improved slightly, but I still feel pressure in the evenings.", time: "10:03 AM", lang: "ES", translated: true },
      { id: 3, sender: "doctor", name: "Dr. Sarah Jenkins", text: "Understood. I will adjust the evening dosage. Let me send over the updated prescription notes now.", time: "10:04 AM", lang: "EN" }
    ],
    nextBookingId: 1,
    nextTriageId: 1
  };

  // ---------- Session / Auth ----------
  let currentSession = JSON.parse(sessionStorage.getItem('meditour_session') || 'null');
  let triageState = JSON.parse(sessionStorage.getItem('meditour_triage') || '{"step":1,"location":"","symptoms":[],"details":""}');

  function saveSession() {
    sessionStorage.setItem('meditour_session', JSON.stringify(currentSession));
  }

  function saveTriageState() {
    sessionStorage.setItem('meditour_triage', JSON.stringify(triageState));
  }

  // ---------- Auth API ----------
  const Auth = {
    login(email, password) {
      const user = DB.users.find(u => u.email === email && u.password === password);
      if (user) {
        currentSession = { userId: user.id, name: user.name, email: user.email };
        saveSession();
        return { success: true, user };
      }
      return { success: false, error: "Invalid email or password." };
    },
    register(name, email, password) {
      if (DB.users.find(u => u.email === email)) {
        return { success: false, error: "An account with this email already exists." };
      }
      const newUser = { id: DB.users.length + 1, name, email, password, language: "English" };
      DB.users.push(newUser);
      currentSession = { userId: newUser.id, name: newUser.name, email: newUser.email };
      saveSession();
      return { success: true, user: newUser };
    },
    logout() {
      currentSession = null;
      sessionStorage.removeItem('meditour_session');
    },
    getSession() { return currentSession; },
    isLoggedIn() { return !!currentSession; }
  };

  // ---------- Destinations API ----------
  const Destinations = {
    getAll() { return [...DB.destinations]; },
    getById(id) { return DB.destinations.find(d => d.id === id); }
  };

  // ---------- Procedures API ----------
  const Procedures = {
    getAll() { return [...DB.procedures]; },
    search(query) {
      const q = query.toLowerCase();
      return DB.procedures.filter(p =>
        p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    },
    filterByCategory(cat) {
      if (!cat || cat === "All Procedures") return DB.procedures;
      return DB.procedures.filter(p => p.category === cat);
    },
    getCategories() {
      return ["All Procedures", ...new Set(DB.procedures.map(p => p.category))];
    }
  };

  // ---------- Hospitals API ----------
  const Hospitals = {
    getAll() { return [...DB.hospitals]; },
    getById(id) { return DB.hospitals.find(h => h.id === id); }
  };

  // ---------- Bookings API ----------
  const Bookings = {
    create(hospitalId, patientName, date, time, reason) {
      if (!Auth.isLoggedIn()) return { success: false, error: "Please sign in to book a consultation." };
      const hospital = DB.hospitals.find(h => h.id === hospitalId);
      if (!hospital) return { success: false, error: "Hospital not found." };
      const booking = {
        id: DB.nextBookingId++,
        hospitalId, hospitalName: hospital.name,
        patientName: patientName || currentSession.name,
        userId: currentSession.userId,
        date, time, reason,
        status: "Confirmed",
        createdAt: new Date().toISOString()
      };
      DB.bookings.push(booking);
      return { success: true, booking };
    },
    getForUser() {
      if (!Auth.isLoggedIn()) return [];
      return DB.bookings.filter(b => b.userId === currentSession.userId);
    },
    cancel(bookingId) {
      const idx = DB.bookings.findIndex(b => b.id === bookingId);
      if (idx !== -1) { DB.bookings[idx].status = "Cancelled"; return true; }
      return false;
    }
  };

  // ---------- Triage API ----------
  const Triage = {
    getState() { return { ...triageState }; },
    setLocation(location) {
      triageState.location = location;
      triageState.step = Math.max(triageState.step, 2);
      saveTriageState();
    },
    setSymptoms(symptoms) {
      triageState.symptoms = symptoms;
      triageState.step = Math.max(triageState.step, 2);
      saveTriageState();
    },
    setDetails(details) {
      triageState.details = details;
      saveTriageState();
    },
    submit() {
      const session = {
        id: DB.nextTriageId++,
        ...triageState,
        matchedSpecialists: Triage._matchSpecialists(triageState.symptoms),
        createdAt: new Date().toISOString()
      };
      DB.triageSessions.push(session);
      triageState = { step: 1, location: "", symptoms: [], details: "" };
      saveTriageState();
      return { success: true, session };
    },
    _matchSpecialists(symptoms) {
      const map = {
        "Fever": ["Dr. Priya Sharma - General Medicine", "Dr. Ahmad Hassan - Infectious Disease"],
        "Injury": ["Dr. Marcus Lee - Orthopedics", "Dr. Elena Voronova - Emergency Medicine"],
        "Stomach": ["Dr. Aiko Tanaka - Gastroenterology", "Dr. Carlos Mendez - Internal Medicine"],
        "Breathing": ["Dr. Yusuf Ibrahim - Pulmonology", "Dr. Sarah Jenkins - Neurology"],
        "Vision": ["Dr. Emma Clarke - Ophthalmology", "Dr. James Park - Neurology"],
        "Chest Pain": ["Dr. Robert Kim - Cardiology", "Dr. Fatima Al-Rashid - Emergency Medicine"],
        "Other": ["Dr. Sarah Jenkins - General Practitioner", "Dr. Marcus Lee - Internal Medicine"]
      };
      const specialists = new Set();
      symptoms.forEach(s => {
        (map[s] || map["Other"]).forEach(sp => specialists.add(sp));
      });
      return [...specialists].slice(0, 3);
    },
    reset() {
      triageState = { step: 1, location: "", symptoms: [], details: "" };
      saveTriageState();
    }
  };

  // ---------- Chat API ----------
  const Chat = {
    getMessages() { return [...DB.chatMessages]; },
    sendMessage(text) {
      const msg = {
        id: DB.chatMessages.length + 1,
        sender: "patient",
        name: currentSession ? currentSession.name : "You",
        text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        lang: "EN"
      };
      DB.chatMessages.push(msg);
      // Simulate doctor reply after 1.5s
      setTimeout(() => {
        const replies = [
          "Thank you for sharing that. I will update your treatment notes accordingly.",
          "I understand. Let me review your latest test results and get back to you shortly.",
          "That is noted. Please ensure you are taking the prescribed medication consistently.",
          "Good to hear. I recommend a follow-up scan in 2 weeks to monitor progress.",
          "I will consult with our specialist team and share a detailed report with you today."
        ];
        const reply = {
          id: DB.chatMessages.length + 1,
          sender: "doctor",
          name: "Dr. Sarah Jenkins",
          text: replies[Math.floor(Math.random() * replies.length)],
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          lang: "EN"
        };
        DB.chatMessages.push(reply);
        document.dispatchEvent(new CustomEvent('meditour:newMessage', { detail: reply }));
      }, 1500);
      return msg;
    }
  };

  // ---------- Utility: Toast Notifications ----------
  function showToast(message, type = "success") {
    const existing = document.getElementById('mt-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'mt-toast';
    const color = type === "success" ? "bg-[#13696a] text-white" : "bg-[#ba1a1a] text-white";
    toast.className = `fixed bottom-6 right-6 z-[999] px-6 py-4 rounded-xl shadow-lg font-semibold text-sm flex items-center gap-3 transition-all duration-300 ${color}`;
    toast.innerHTML = `<span class="material-symbols-outlined">${type === 'success' ? 'check_circle' : 'error'}</span><span>${message}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3500);
  }

  // ---------- Utility: Update Nav Auth State ----------
  function updateNavAuth() {
    const session = Auth.getSession();
    document.querySelectorAll('[data-nav-auth]').forEach(el => {
      if (session) {
        el.innerHTML = `<span class="font-label-md text-label-md text-secondary">${session.name.split(' ')[0]}</span>
        <button onclick="MediTour.Auth.logout(); window.location.reload();" class="font-label-md text-label-md text-on-surface-variant hover:text-primary ml-2">Sign Out</button>`;
      } else {
        el.innerHTML = `<a href="auth.html" class="font-label-md text-label-md text-primary hover:text-secondary transition-colors">Sign In</a>`;
      }
    });
  }

  // Auto-update nav on load
  document.addEventListener('DOMContentLoaded', updateNavAuth);

  return { Auth, Destinations, Procedures, Hospitals, Bookings, Triage, Chat, showToast, updateNavAuth, DB };

})();
