// --- PHARMAFLOW OS CONTROLLER ---

// 1. TRANSLATION DICTIONARIES (French & Arabic)
const translations = {
    fr: {
        app_title: "PharmaFlow OS - Caisse & Stocks v2.4",
        sync_status: "<i class='fa-solid fa-cloud-arrow-up'></i> Synchronisé en cloud",
        nav_dashboard: "Tableau de bord",
        nav_pos: "Caisse / Vente",
        nav_inventory: "Gestion Stocks",
        nav_prescriptions: "Ordonnances",
        nav_settings: "Paramètres",
        btn_theme: "Nuit",
        btn_refresh: "Actualiser",
        role_pharmacist: "Pharmacien Rédacteur",
        
        // Dashboard
        dash_title: "Tableau de bord",
        dash_sub: "Aperçu quotidien et statistiques clés de la pharmacie",
        stat_sales: "Ventes d'aujourd'hui",
        stat_transactions: "Transactions",
        stat_low_stock: "Alertes de Stock",
        stat_prescriptions: "Ordonnances à traiter",
        lbl_critical: "Critique",
        lbl_pending: "En attente",
        chart_title: "Flux de Ventes (7 derniers jours)",
        lbl_weekly: "Hebdomadaire",
        recent_activity: "Activité Récente",
        recent_sales: "Transactions Récentes",
        
        // Tables header
        th_tx_id: "ID",
        th_client: "Client / Patient",
        th_time: "Heure",
        th_items: "Articles",
        th_total: "Total",
        th_insurance: "Couverture Assur.",
        th_status: "Statut",
        
        // POS Caisse
        pos_title: "Caisse / Vente",
        pos_sub: "Scannez des articles ou sélectionnez-les ci-dessous",
        search_placeholder: "Rechercher médicament...",
        btn_barcode: "Simuler Scan",
        cart_title: "Panier de Vente",
        cart_empty: "Le panier est vide",
        lbl_insurance: "Tiers Payant (Assurance)",
        ins_none: "Aucune (0%)",
        ins_cnas: "CNAS / CASNOS (80%)",
        ins_mutual: "Mutuelle Militaire (100%)",
        ins_chiya: "Carte Chifa (100% Chronique)",
        lbl_subtotal: "Sous-total",
        lbl_insurance_ded: "Déduction Assurance",
        lbl_tax: "TVA (7%)",
        lbl_total_pay: "Net à Payer",
        btn_load_rx: "Charger Rx",
        btn_pay_print: "Enregistrer & Imprimer",
        
        // Stocks
        stock_title: "Gestion des Stocks",
        stock_sub: "Suivi des quantités, des dates de péremption et des emplacements",
        btn_filter_low: "Stock faible",
        btn_add_med: "Ajouter Médicament",
        stock_search_placeholder: "Chercher par nom, molécule ou code...",
        opt_all_categories: "Toutes catégories",
        
        // Stock table header
        th_med_name: "Médicament / Molécule",
        th_category: "Catégorie",
        th_price: "Prix Public",
        th_qty: "Stock Restant",
        th_expiry: "Péremption",
        th_location: "Rayon",
        th_actions: "Actions",
        
        // Prescriptions
        rx_title: "Traitement des Ordonnances",
        rx_sub: "Gestion de la file d'attente des ordonnances numériques de la clinique",
        rx_details_title: "Visualisation de l'ordonnance",
        rx_doc_sub: "Spécialiste en Cardiologie & Médecine Interne",
        btn_reject: "Rejeter / Annuler",
        btn_dispense: "Servir à la caisse",
        
        // Settings
        settings_title: "Configuration Générale",
        settings_sub: "Ajustements système, localisation et préférences d'impression",
        set_lang: "Langue de l'interface",
        set_lang_sub: "Changer entre le Français et l'Arabe",
        set_theme: "Mode Sombre / Thème",
        set_theme_sub: "Activer ou désactiver le mode nuit visuel",
        set_audio: "Signaux Sonores (Bips POS)",
        set_audio_sub: "Bip audio lors de la simulation de scan de code barre",
        set_printer: "Imprimante Ticket",
        set_printer_sub: "Sélectionner l'imprimante thermique POS active",
        set_pharma_name: "Nom de la Pharmacie",
        set_pharma_name_sub: "Nom imprimé sur l'en-tête du ticket de caisse",
        set_status: "Statut de la base de données",
        set_status_sub: "Connecté au serveur local (MySQL 8.0)",
        status_db: "Base de données: Connecté",
        
        // Modals
        receipt_header: "Impression du ticket de caisse",
        btn_close: "Fermer",
        btn_simulate_print: "Imprimer Ticket",
        add_med_title: "Ajouter un nouveau médicament",
        lbl_form_name: "Nom commercial / Molécule",
        lbl_form_category: "Catégorie thérapeutique",
        lbl_form_price: "Prix public (MRO)",
        lbl_form_qty: "Stock initial",
        lbl_form_expiry: "Date de péremption",
        lbl_form_location: "Emplacement (Rayon)",
        lbl_form_barcode: "Code-barre (EAN)",
        btn_cancel: "Annuler",
        btn_add: "Enregistrer"
    },
    ar: {
        app_title: "نظام فارما فلو - الصندوق والمخازن الإصدار 2.4",
        sync_status: "<i class='fa-solid fa-cloud-arrow-up'></i> متزامن مع السحابة",
        nav_dashboard: "لوحة التحكم",
        nav_pos: "نقطة البيع / الصندوق",
        nav_inventory: "إدارة المخزون",
        nav_prescriptions: "الوصفات الطبية",
        nav_settings: "الإعدادات",
        btn_theme: "نهاري",
        btn_refresh: "تحديث",
        role_pharmacist: "صيدلي رئيسي",
        
        // Dashboard
        dash_title: "لوحة التحكم",
        dash_sub: "نظرة عامة والسرعة الإحصائية الرئيسية للصيدلية اليوم",
        stat_sales: "مبيعات اليوم",
        stat_transactions: "عدد المبيعات",
        stat_low_stock: "تنبيهات المخزون",
        stat_prescriptions: "الوصفات الطبية المعلقة",
        lbl_critical: "حرج",
        lbl_pending: "معلق",
        chart_title: "مؤشر المبيعات (آخر 7 أيام)",
        lbl_weekly: "أسبوعي",
        recent_activity: "النشاطات الأخيرة",
        recent_sales: "آخر المعاملات المالية",
        
        // Tables header
        th_tx_id: "رقم العملية",
        th_client: "الزبون / المريض",
        th_time: "الوقت",
        th_items: "المواد",
        th_total: "الإجمالي",
        th_insurance: "نسبة الضمان الاجتماعي",
        th_status: "الحالة",
        
        // POS Caisse
        pos_title: "الصندوق / المبيعات",
        pos_sub: "قم بمسح الباركود أو اختر الأدوية من الأسفل",
        search_placeholder: "ابحث عن دواء...",
        btn_barcode: "محاكاة الباركود",
        cart_title: "سلة المشتريات",
        cart_empty: "سلة المشتريات فارغة",
        lbl_insurance: "صيغة الدفع (الضمان الاجتماعي)",
        ins_none: "بدون ضمان (0%)",
        ins_cnas: "صندوق الضمان CNAS / CASNOS (80%)",
        ins_mutual: "صندوق الضمان العسكري (100%)",
        ins_chiya: "بطاقة الشفاء (100% أمراض مزمنة)",
        lbl_subtotal: "المجموع الفرعي",
        lbl_insurance_ded: "اقتطاع الضمان الاجتماعي",
        lbl_tax: "الضريبة المضافة (7%)",
        lbl_total_pay: "المبلغ الصافي للدفع",
        btn_load_rx: "تحميل وصفة",
        btn_pay_print: "حفظ وطباعة الفاتورة",
        
        // Stocks
        stock_title: "إدارة المخزون",
        stock_sub: "تتبع الكميات، تواريخ انتهاء الصلاحية والمواقع في الرفوف",
        btn_filter_low: "نواقص المخزون",
        btn_add_med: "إضافة دواء جديد",
        stock_search_placeholder: "ابحث بالاسم، المادة الفعالة أو الرمز...",
        opt_all_categories: "جميع الأصناف",
        
        // Stock table header
        th_med_name: "الدواء / المادة الفعالة",
        th_category: "الصنف الطبي",
        th_price: "سعر البيع",
        th_qty: "الكمية المتاحة",
        th_expiry: "تاريخ الصلاحية",
        th_location: "الرف",
        th_actions: "الإجراءات",
        
        // Prescriptions
        rx_title: "معالجة الوصفات الطبية",
        rx_sub: "إدارة قائمة الوصفات الطبية الرقمية المستلمة من العيادة",
        rx_details_title: "معاينة تفاصيل الوصفة",
        rx_doc_sub: "أخصائي أمراض القلب والطب الباطني",
        btn_reject: "رفض / إلغاء",
        btn_dispense: "صرف الدواء بالصندوق",
        
        // Settings
        settings_title: "الإعدادات العامة",
        settings_sub: "تعديل خيارات النظام، الموقع الجغرافي وتفضيلات الطابعة",
        set_lang: "لغة الواجهة الرئيسية",
        set_lang_sub: "تغيير لغة العرض بين الفرنسية والعربية",
        set_theme: "الوضع الليلي / السمة",
        set_theme_sub: "تفعيل أو تعطيل السمة البصرية الداكنة",
        set_audio: "أصوات التنبيه (ماسح الباركود)",
        set_audio_sub: "إصدار صوت بيب عند محاكاة مسح الدواء",
        set_printer: "طابعة الفواتير المحددة",
        set_printer_sub: "اختر طابعة الفواتير الحرارية النشطة بالمنفذ",
        set_pharma_name: "اسم الصيدلية",
        set_pharma_name_sub: "الاسم المطبوع في أعلى فاتورة البيع",
        set_status: "حالة الاتصال بقاعدة البيانات",
        set_status_sub: "متصل بالخادم المحلي بنجاح (MySQL 8.0)",
        status_db: "قاعدة البيانات: متصل",
        
        // Modals
        receipt_header: "طباعة فاتورة العميل",
        btn_close: "إغلاق",
        btn_simulate_print: "محاكاة الطباعة",
        add_med_title: "إضافة دواء جديد للمخزن",
        lbl_form_name: "الاسم التجاري أو العلمي",
        lbl_form_category: "الفئة العلاجية",
        lbl_form_price: "السعر للعموم (أ.م)",
        lbl_form_qty: "المخزون الأولي",
        lbl_form_expiry: "تاريخ انتهاء الصلاحية",
        lbl_form_location: "مكان التخزين (الرف)",
        lbl_form_barcode: "رمز الباركود (EAN)",
        btn_cancel: "إلغاء",
        btn_add: "حفظ الدواء"
    }
};

// 2. MOCK DATABASES
let categories = ["Analgesique", "Antibiotique", "Cardio", "Diabete", "Anti-inflammatoire", "Vitamines"];

let initialMedicines = [
    { id: 1, name: "Doliprane 1g (Paracétamol)", category: "Analgesique", price: 190.00, qty: 120, expiry: "2028-09-30", location: "Rayon A-1", barcode: "613000123456", molecule: "Paracétamol" },
    { id: 2, name: "Amoxicilline Saidal 500mg", category: "Antibiotique", price: 420.00, qty: 8, expiry: "2027-03-15", location: "Rayon B-3", barcode: "613000654321", molecule: "Amoxicilline" },
    { id: 3, name: "Co-Aprovel 150mg/12.5mg", category: "Cardio", price: 1450.00, qty: 45, expiry: "2027-11-20", location: "Rayon C-2", barcode: "613000987654", molecule: "Irbésartan / Hydrochlorothiazide" },
    { id: 4, name: "Glucophage 850mg (Metformine)", category: "Diabete", price: 680.00, qty: 65, expiry: "2028-01-10", location: "Rayon D-1", barcode: "613000456789", molecule: "Metformine" },
    { id: 5, name: "Voltaren Emulgel 1%", category: "Anti-inflammatoire", price: 390.00, qty: 30, expiry: "2026-08-01", location: "Rayon E-4", barcode: "613000321987", molecule: "Diclofenac diéthylamine" },
    { id: 6, name: "Supradyn Intensia Coeurs", category: "Vitamines", price: 920.00, qty: 15, expiry: "2027-05-30", location: "Rayon V-1", barcode: "613000213546", molecule: "Multivitamines / Minéraux" },
    { id: 7, name: "Spasfon Lyoc 80mg", category: "Analgesique", price: 340.00, qty: 4, expiry: "2027-10-18", location: "Rayon A-3", barcode: "613000789123", molecule: "Phloroglucinol" },
    { id: 8, name: "Augmentin Adulte 1g/125mg", category: "Antibiotique", price: 1150.00, qty: 22, expiry: "2027-02-28", location: "Rayon B-1", barcode: "613000852963", molecule: "Amoxicilline / Acide clavulanique" }
];

let prescriptions = [
    { 
        id: "RX-9942", 
        doctor: "Dr. Aissaoui Rachid", 
        specialty_fr: "Cardiologie", 
        specialty_ar: "أمراض القلب",
        patient: "Benmansour Omar", 
        age: 54, 
        date: "2026-06-07",
        insurance_type: "chiya",
        status: "pending", 
        items: [
            { medName: "Co-Aprovel 150mg/12.5mg", qty: 2, dosage: "1 cp le matin au petit déjeuner" },
            { medName: "Doliprane 1g (Paracétamol)", qty: 3, dosage: "1 cp en cas de douleur (Max 3/jour)" }
        ]
    },
    { 
        id: "RX-9943", 
        doctor: "Dr. Bouzidi Kenza", 
        specialty_fr: "Médecine Générale", 
        specialty_ar: "طب عام",
        patient: "Cherifi Yasmina", 
        age: 29, 
        date: "2026-06-07",
        insurance_type: "cnas",
        status: "pending", 
        items: [
            { medName: "Amoxicilline Saidal 500mg", qty: 2, dosage: "2 cp par jour pendant 7 jours" },
            { medName: "Voltaren Emulgel 1%", qty: 1, dosage: "Application 3 fois par jour en massage" }
        ]
    },
    { 
        id: "RX-9944", 
        doctor: "Dr. Khelifi Mourad", 
        specialty_fr: "Diabétologie", 
        specialty_ar: "أمراض السكري",
        patient: "Amrani Mustapha", 
        age: 67, 
        date: "2026-06-06",
        insurance_type: "cnas",
        status: "dispensed", 
        items: [
            { medName: "Glucophage 850mg (Metformine)", qty: 3, dosage: "1 cp midi et soir pendant les repas" }
        ]
    }
];

let salesHistory = [
    { id: "TX-4001", client: "Anonyme", time: "18:24", items: 2, total: 580.00, insurance: "0% (Aucune)", status: "Completed" },
    { id: "TX-4002", client: "Amrani Mustapha (Chifa)", time: "17:15", items: 3, total: 2040.00, insurance: "100% (Chifa)", status: "Completed" },
    { id: "TX-4003", client: "Brahami Said (Militaire)", time: "15:40", items: 5, total: 6410.00, insurance: "100% (Mutuelle)", status: "Completed" },
    { id: "TX-4004", client: "Zouai Amina", time: "12:10", items: 1, total: 190.00, insurance: "0% (Aucune)", status: "Completed" }
];

let activityLogs = [
    { type: "sale", desc_fr: "Vente enregistrée TX-4001", desc_ar: "تم تسجيل عملية بيع TX-4001", time: "10 min" },
    { type: "rx", desc_fr: "Ordonnance RX-9944 servie", desc_ar: "تم صرف الوصفة الطبية RX-9944", time: "1 heure" },
    { type: "stock", desc_fr: "Alerte stock faible : Amoxicilline Saidal", desc_ar: "تنبيه نقص المخزون: أموكسيسيلين صيدال", time: "2 heures" },
    { type: "system", desc_fr: "Base de données synchronisée", desc_ar: "تمت مزامنة قاعدة البيانات بنجاح", time: "3 heures" }
];

// 3. APPLICATION STATE
let state = {
    currentLanguage: "fr",
    currentTheme: "light",
    activeTab: "dashboard",
    medicines: [...initialMedicines],
    cart: [],
    selectedInsurance: "none",
    activePrescriptionId: "RX-9942",
    soundEnabled: true,
    filterLowStock: false,
    stockSearch: "",
    stockCategory: "all",
    posSearch: "",
    posCategory: "all"
};

// Audio simulation sound (using Web Audio API so it works without loading assets!)
function playBeep() {
    if (!state.soundEnabled) return;
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.value = 880; // High pitched beep
        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime); // low volume
        
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1); // beep duration 100ms
    } catch (e) {
        console.log("Audio contexts blocked or not supported", e);
    }
}

// 4. TAB NAVIGATION
function setupTabs() {
    document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => {
        item.addEventListener("click", () => {
            const tabName = item.getAttribute("data-tab");
            switchTab(tabName);
        });
    });
}

function switchTab(tabName) {
    state.activeTab = tabName;
    
    // Update sidebar layout
    document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => {
        if (item.getAttribute("data-tab") === tabName) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

    // Update panel visibility
    document.querySelectorAll(".tab-panel").forEach(panel => {
        panel.classList.remove("active");
    });
    
    const targetPanel = document.getElementById(`panel-${tabName}`);
    if (targetPanel) {
        targetPanel.classList.add("active");
    }

    // Refresh content of the tab
    if (tabName === "dashboard") {
        renderDashboard();
    } else if (tabName === "pos") {
        renderPOSCatalog();
        renderPOSCart();
    } else if (tabName === "inventory") {
        renderInventoryTable();
    } else if (tabName === "prescriptions") {
        renderPrescriptionQueue();
    }
}

// 5. TRANSLATOR LOGIC
function translateUI() {
    const lang = state.currentLanguage;
    const dictionary = translations[lang];

    // Toggle document direction and language code
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    
    // Update general app title and metadata
    document.getElementById("txt-app-title").textContent = dictionary.app_title;
    document.getElementById("txt-sync-status").innerHTML = dictionary.sync_status;
    document.getElementById("txt-status-db").textContent = dictionary.status_db;

    // Translate elements with [data-tr]
    document.querySelectorAll("[data-tr]").forEach(el => {
        const key = el.getAttribute("data-tr");
        if (dictionary[key]) {
            el.innerHTML = dictionary[key];
        }
    });

    // Translate placeholder attributes
    document.querySelectorAll("[data-tr-placeholder]").forEach(el => {
        const key = el.getAttribute("data-tr-placeholder");
        if (dictionary[key]) {
            el.setAttribute("placeholder", dictionary[key]);
        }
    });

    // Update buttons UI text
    const langBtnSpan = document.querySelector("#btn-toggle-lang span");
    if (langBtnSpan) {
        langBtnSpan.textContent = lang === "fr" ? "AR" : "FR";
    }

    // Update user info translation helper if appropriate
    const userRole = document.querySelector(".user-details p");
    if (userRole) userRole.textContent = dictionary.role_pharmacist;

    // Redraw graphs/tables to respect alignments and number displays
    if (state.activeTab === "dashboard") {
        renderDashboard();
    } else if (state.activeTab === "pos") {
        renderPOSCatalog();
        renderPOSCart();
    } else if (state.activeTab === "inventory") {
        renderInventoryTable();
    } else if (state.activeTab === "prescriptions") {
        renderPrescriptionQueue();
    }
}

// 6. DASHBOARD MODULE
function renderDashboard() {
    const isAr = state.currentLanguage === "ar";
    
    // 1. Calculate KPI Metrics
    const totalSalesToday = salesHistory.reduce((acc, sale) => acc + sale.total, 0);
    const formattedSales = totalSalesToday.toLocaleString() + " MRO";
    document.getElementById("stat-sales-val").textContent = formattedSales;
    document.getElementById("stat-tx-val").textContent = salesHistory.length;
    
    const lowStockCount = state.medicines.filter(m => m.qty <= 10).length;
    document.getElementById("stat-stock-val").textContent = lowStockCount;
    
    const pendingRx = prescriptions.filter(p => p.status === "pending").length;
    document.getElementById("stat-rx-val").textContent = pendingRx;

    // 2. Render weekly Sales Graph using CSS columns/SVG
    const chartContainer = document.getElementById("dashboard-chart");
    chartContainer.innerHTML = "";
    
    const daysFr = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
    const daysAr = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    const days = isAr ? daysAr : daysFr;
    
    // Simulating sales values for 7 days
    const weeklyValues = [35000, 48000, 24000, 52000, 61000, 15000, totalSalesToday];
    const maxValue = Math.max(...weeklyValues);
    
    weeklyValues.forEach((val, index) => {
        const heightPct = maxValue > 0 ? (val / maxValue) * 100 : 10;
        
        const barWrapper = document.createElement("div");
        barWrapper.className = "chart-bar-wrapper";
        
        const bar = document.createElement("div");
        bar.className = "chart-bar";
        bar.style.height = `${heightPct}%`;
        bar.setAttribute("title", `${val.toLocaleString()} MRO`);
        
        // Dynamic tooltip
        const tooltip = document.createElement("span");
        tooltip.style.cssText = "position: absolute; top: -25px; font-size: 9px; background: var(--bg-sidebar); color: #fff; padding: 2px 4px; border-radius: 4px; display: none; white-space: nowrap; transform: translateX(-25%); z-index: 10;";
        tooltip.textContent = `${val.toLocaleString()} MRO`;
        bar.appendChild(tooltip);
        
        bar.addEventListener("mouseenter", () => tooltip.style.display = "block");
        bar.addEventListener("mouseleave", () => tooltip.style.display = "none");
        
        const label = document.createElement("div");
        label.className = "chart-label";
        label.textContent = days[index];
        
        barWrapper.appendChild(bar);
        barWrapper.appendChild(label);
        chartContainer.appendChild(barWrapper);
    });

    // 3. Render Activity Logs
    const activityFeed = document.getElementById("activity-feed");
    activityFeed.innerHTML = "";
    activityLogs.slice(0, 4).forEach(log => {
        const item = document.createElement("div");
        item.className = "activity-item";
        
        let iconClass = "fa-circle-info";
        let circleBg = "var(--primary-light)";
        let iconColor = "var(--primary)";
        
        if (log.type === "sale") {
            iconClass = "fa-cart-shopping"; circleBg = "#ecfdf5"; iconColor = "var(--success)";
        } else if (log.type === "rx") {
            iconClass = "fa-file-prescription"; circleBg = "#fef2f2"; iconColor = "var(--danger)";
        } else if (log.type === "stock") {
            iconClass = "fa-triangle-exclamation"; circleBg = "#fffbeb"; iconColor = "var(--warning)";
        }
        
        const circle = document.createElement("div");
        circle.className = "activity-circle";
        circle.style.background = circleBg;
        circle.style.color = iconColor;
        circle.innerHTML = `<i class="fa-solid ${iconClass}"></i>`;
        
        const info = document.createElement("div");
        info.className = "activity-info";
        
        const desc = isAr ? log.desc_ar : log.desc_fr;
        info.innerHTML = `<h4>${desc}</h4><p>${log.time}</p>`;
        
        item.appendChild(circle);
        item.appendChild(info);
        activityFeed.appendChild(item);
    });

    // 4. Render Transaction History Table
    const tbody = document.getElementById("recent-sales-tbody");
    tbody.innerHTML = "";
    
    salesHistory.slice(0, 5).forEach(sale => {
        const tr = document.createElement("tr");
        
        const statusText = isAr ? "مكتمل" : sale.status;
        
        tr.innerHTML = `
            <td><strong>${sale.id}</strong></td>
            <td>${sale.client}</td>
            <td>${sale.time}</td>
            <td>${sale.items}</td>
            <td><strong>${sale.total.toLocaleString()} MRO</strong></td>
            <td>${sale.insurance}</td>
            <td><span class="status-badge success"><i class="fa-solid fa-circle-check"></i> ${statusText}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

// 7. POS REGISTER (CAISSE) MODULE
function renderPOSCatalog() {
    const isAr = state.currentLanguage === "ar";
    
    // Render Category tabs
    const catContainer = document.getElementById("category-tabs-container");
    catContainer.innerHTML = "";
    
    const allTab = document.createElement("button");
    allTab.className = `category-tab ${state.posCategory === "all" ? "active" : ""}`;
    allTab.textContent = isAr ? "الكل" : "Tous";
    allTab.addEventListener("click", () => {
        state.posCategory = "all";
        renderPOSCatalog();
    });
    catContainer.appendChild(allTab);
    
    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = `category-tab ${state.posCategory === cat ? "active" : ""}`;
        
        // Simple translation of categories for visual quality
        let catText = cat;
        if (isAr) {
            if (cat === "Analgesique") catText = "مسكنات";
            else if (cat === "Antibiotique") catText = "مضادات حيوية";
            else if (cat === "Cardio") catText = "أمراض القلب";
            else if (cat === "Diabete") catText = "مرض السكري";
            else if (cat === "Anti-inflammatoire") catText = "مضاد للالتهاب";
            else if (cat === "Vitamines") catText = "فيتامينات";
        }
        
        btn.textContent = catText;
        btn.addEventListener("click", () => {
            state.posCategory = cat;
            renderPOSCatalog();
        });
        catContainer.appendChild(btn);
    });

    // Render Medication items
    const grid = document.getElementById("product-catalog-grid");
    grid.innerHTML = "";
    
    // Filter medicines
    let filtered = state.medicines.filter(med => {
        const matchesCategory = state.posCategory === "all" || med.category === state.posCategory;
        const matchesSearch = med.name.toLowerCase().includes(state.posSearch.toLowerCase()) || 
                              med.molecule.toLowerCase().includes(state.posSearch.toLowerCase()) ||
                              med.barcode.includes(state.posSearch);
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;"><i class="fa-solid fa-face-frown" style="font-size: 32px; margin-bottom: 8px;"></i><br>${isAr ? "لا توجد أدوية مطابقة" : "Aucun médicament trouvé"}</div>`;
        return;
    }

    filtered.forEach(med => {
        const card = document.createElement("div");
        card.className = "product-card";
        
        let stockLabel = isAr ? "متاح" : "En stock";
        let stockClass = "in";
        if (med.qty === 0) {
            stockLabel = isAr ? "نفذ" : "Rupture";
            stockClass = "out";
        } else if (med.qty <= 10) {
            stockLabel = isAr ? "محدود" : "Faible";
            stockClass = "low";
        }

        card.innerHTML = `
            <div class="product-info">
                <h4>${med.name}</h4>
                <span>${med.molecule}</span>
            </div>
            <div class="product-bottom">
                <span class="product-price">${med.price.toFixed(2)} MRO</span>
                <span class="product-stock ${stockClass}">${stockLabel}: ${med.qty}</span>
            </div>
        `;

        card.addEventListener("click", () => {
            if (med.qty <= 0) {
                alert(isAr ? "عذراً! هذا الدواء نفذ من المخزن." : "Ce produit est en rupture de stock.");
                return;
            }
            addToCart(med.id);
        });

        grid.appendChild(card);
    });
}

function addToCart(medId) {
    const isAr = state.currentLanguage === "ar";
    const med = state.medicines.find(m => m.id === medId);
    if (!med) return;

    const cartItemIndex = state.cart.findIndex(item => item.medId === medId);
    
    if (cartItemIndex > -1) {
        // Increment quantity if inventory allows
        if (state.cart[cartItemIndex].quantity < med.qty) {
            state.cart[cartItemIndex].quantity++;
            playBeep();
        } else {
            alert(isAr ? "الكمية المحددة تجاوزت الكمية المتوفرة بالمخزن!" : "La quantité sélectionnée dépasse le stock disponible !");
        }
    } else {
        // Add new
        state.cart.push({ medId: medId, quantity: 1 });
        playBeep();
    }
    
    renderPOSCart();
}

function renderPOSCart() {
    const isAr = state.currentLanguage === "ar";
    const cartList = document.getElementById("cart-items-list");
    const emptyState = document.getElementById("cart-empty-state");
    
    cartList.querySelectorAll(".cart-item").forEach(item => item.remove());

    if (state.cart.length === 0) {
        emptyState.style.display = "block";
        updateCartCalculations(0);
        return;
    }
    emptyState.style.display = "none";

    let rawSubtotal = 0;

    state.cart.forEach((item, index) => {
        const med = state.medicines.find(m => m.id === item.medId);
        if (!med) return;
        
        const lineTotal = med.price * item.quantity;
        rawSubtotal += lineTotal;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";
        
        cartItem.innerHTML = `
            <div class="cart-item-details">
                <h5>${med.name}</h5>
                <span>${med.price.toFixed(2)} MRO</span>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn btn-minus" data-idx="${index}">-</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn btn-plus" data-idx="${index}">+</button>
            </div>
            <div class="cart-item-price">${lineTotal.toFixed(2)} MRO</div>
            <button class="cart-remove btn-del" data-idx="${index}"><i class="fa-solid fa-trash-can"></i></button>
        `;

        // Add events
        cartItem.querySelector(".btn-minus").addEventListener("click", () => {
            if (item.quantity > 1) {
                item.quantity--;
            } else {
                state.cart.splice(index, 1);
            }
            renderPOSCart();
        });

        cartItem.querySelector(".btn-plus").addEventListener("click", () => {
            if (item.quantity < med.qty) {
                item.quantity++;
            } else {
                alert(isAr ? "الكمية المتاحة في المخزن غير كافية !" : "Stock insuffisant !");
            }
            renderPOSCart();
        });

        cartItem.querySelector(".btn-del").addEventListener("click", () => {
            state.cart.splice(index, 1);
            renderPOSCart();
        });

        cartList.appendChild(cartItem);
    });

    updateCartCalculations(rawSubtotal);
}

function updateCartCalculations(subtotal) {
    const insuranceType = document.getElementById("select-insurance-type").value;
    state.selectedInsurance = insuranceType;

    let discountPercentage = 0;
    if (insuranceType === "cnas") discountPercentage = 0.8;
    else if (insuranceType === "mutual") discountPercentage = 1.0;
    else if (insuranceType === "chiya") discountPercentage = 1.0;

    const insuranceDiscount = subtotal * discountPercentage;
    const taxableAmount = subtotal - insuranceDiscount;
    const tax = taxableAmount * 0.07; // 7% TVA on client payables
    const totalToPay = Math.max(0, taxableAmount + tax);

    document.getElementById("cart-subtotal").textContent = `${subtotal.toFixed(2)} MRO`;
    document.getElementById("cart-insurance-discount").textContent = `-${insuranceDiscount.toFixed(2)} MRO`;
    document.getElementById("cart-tax").textContent = `${tax.toFixed(2)} MRO`;
    document.getElementById("cart-total").textContent = `${totalToPay.toFixed(2)} MRO`;
}

// POS Actions
function simulateBarcodeScan() {
    // Select a random product from inventory and add to cart
    const activeProducts = state.medicines.filter(m => m.qty > 0);
    if (activeProducts.length === 0) return;
    
    const randomProduct = activeProducts[Math.floor(Math.random() * activeProducts.length)];
    addToCart(randomProduct.id);
    
    // Visual scan indicator flash
    const input = document.getElementById("pos-search-input");
    const origBg = input.style.background;
    input.style.background = "#e6f4f1";
    setTimeout(() => {
        input.style.background = origBg;
    }, 200);
}

// 8. CHECKOUT & RECEIPT PRINT MODAL
function renderReceiptInvoice() {
    const isAr = state.currentLanguage === "ar";
    const receiptPaper = document.getElementById("receipt-paper-view");
    receiptPaper.innerHTML = "";

    const txId = "TX-" + Math.floor(Math.random() * 9000 + 1000);
    const dateStr = new Date().toLocaleString(isAr ? 'ar-EG' : 'fr-FR');
    
    const insuranceType = state.selectedInsurance;
    let insName = isAr ? "بدون ضمان" : "Aucune (0%)";
    if (insuranceType === "cnas") insName = isAr ? "الضمان الاجتماعي (80%)" : "CNAS (80%)";
    else if (insuranceType === "mutual") insName = isAr ? "الضمان العسكري (100%)" : "Mutuelle (100%)";
    else if (insuranceType === "chiya") insName = isAr ? "بطاقة الشفاء (100%)" : "Chifa (100%)";

    let html = `
        <div class="receipt-center">
            <div class="receipt-logo">PHARMAFLOW SHIFA</div>
            <div>Pharmacie Centrale Shifa, Alger</div>
            <div>Tél: 021 55 44 33</div>
            <div class="receipt-divider"></div>
            <div>Ticket N°: ${txId}</div>
            <div>Date: ${dateStr}</div>
            <div>Vendeur: S. Mohamed</div>
        </div>
        <div class="receipt-divider"></div>
        <div class="receipt-row bold">
            <span style="flex: 2;">${isAr ? "الدواء" : "Médicament"}</span>
            <span style="flex: 0.5; text-align: center;">Qté</span>
            <span style="flex: 1.2; text-align: right;">Total</span>
        </div>
        <div class="receipt-divider"></div>
    `;

    let subtotal = 0;
    state.cart.forEach(item => {
        const med = state.medicines.find(m => m.id === item.medId);
        if (!med) return;
        const lineTotal = med.price * item.quantity;
        subtotal += lineTotal;
        
        html += `
            <div class="receipt-row">
                <span style="flex: 2;">${med.name}</span>
                <span style="flex: 0.5; text-align: center;">${item.quantity}</span>
                <span style="flex: 1.2; text-align: right;">${lineTotal.toFixed(2)}</span>
            </div>
        `;
    });

    let discountPercentage = 0;
    if (insuranceType === "cnas") discountPercentage = 0.8;
    else if (insuranceType === "mutual") discountPercentage = 1.0;
    else if (insuranceType === "chiya") discountPercentage = 1.0;

    const discount = subtotal * discountPercentage;
    const taxable = subtotal - discount;
    const tax = taxable * 0.07;
    const totalToPay = taxable + tax;

    html += `
        <div class="receipt-divider"></div>
        <div class="receipt-row">
            <span>${isAr ? "المجموع الفرعي:" : "Sous-Total:"}</span>
            <span>${subtotal.toFixed(2)} MRO</span>
        </div>
        <div class="receipt-row">
            <span>${isAr ? "تغطية الضمان:" : "Assurance:"} (${insName})</span>
            <span>-${discount.toFixed(2)} MRO</span>
        </div>
        <div class="receipt-row">
            <span>${isAr ? "الضريبة 7%:" : "TVA 7%:"}</span>
            <span>${tax.toFixed(2)} MRO</span>
        </div>
        <div class="receipt-divider"></div>
        <div class="receipt-row bold" style="font-size: 13px;">
            <span>${isAr ? "المبلغ الصافي:" : "NET À PAYER:"}</span>
            <span>${totalToPay.toFixed(2)} MRO</span>
        </div>
        <div class="receipt-divider"></div>
        <div class="receipt-center" style="margin-top: 10px;">
            <div>${isAr ? "شكراً لزيارتكم وطاب شفاؤكم !" : "Merci pour votre visite. Bon rétablissement !"}</div>
            <div>PharmaFlow OS by DeepMind</div>
        </div>
    `;

    receiptPaper.innerHTML = html;
    
    // Store values for check out action
    receiptPaper.dataset.txId = txId;
    receiptPaper.dataset.total = totalToPay;
    receiptPaper.dataset.itemsCount = state.cart.reduce((a, b) => a + b.quantity, 0);
    receiptPaper.dataset.insName = insName;
}

function processCheckoutPayment() {
    const isAr = state.currentLanguage === "ar";
    const receiptPaper = document.getElementById("receipt-paper-view");
    
    const txId = receiptPaper.dataset.txId;
    const total = parseFloat(receiptPaper.dataset.total);
    const itemsCount = parseInt(receiptPaper.dataset.itemsCount);
    const insName = receiptPaper.dataset.insName;

    // 1. Deduct quantities from local medicine array
    state.cart.forEach(item => {
        const med = state.medicines.find(m => m.id === item.medId);
        if (med) {
            med.qty = Math.max(0, med.qty - item.quantity);
        }
    });

    // 2. Add to transaction history
    const date = new Date();
    const timeStr = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    
    const clientName = state.selectedInsurance !== "none" ? `Client / ${insName}` : "Client Anonyme";

    salesHistory.unshift({
        id: txId,
        client: clientName,
        time: timeStr,
        items: itemsCount,
        total: total,
        insurance: insName,
        status: "Completed"
    });

    // 3. Add Activity log
    activityLogs.unshift({
        type: "sale",
        desc_fr: `Vente enregistrée ${txId} (${total.toFixed(0)} MRO)`,
        desc_ar: `تم تسجيل مبيعات ${txId} بقيمة (${total.toFixed(0)} أ.م)`,
        time: "À l'instant"
    });

    // 4. If prescription was loaded, resolve it
    const activePrescription = prescriptions.find(p => p.id === state.activePrescriptionId);
    if (activePrescription && state.cart.length > 0) {
        // Simplistic assumption that we dispensed the active prescription
        activePrescription.status = "dispensed";
    }

    // Reset Cart
    state.cart = [];
    state.selectedInsurance = "none";
    document.getElementById("select-insurance-type").value = "none";

    // Close Modal and reload
    document.getElementById("checkout-receipt-modal").classList.remove("active");
    
    switchTab("dashboard");
}

// 9. INVENTORY (STOCKS) MODULE
function renderInventoryTable() {
    const isAr = state.currentLanguage === "ar";
    const tbody = document.getElementById("inventory-table-body");
    tbody.innerHTML = "";

    // Fill Categories options in filters and modal
    populateCategorySelectors();

    // Filter list
    let filtered = state.medicines.filter(med => {
        const matchesCategory = state.stockCategory === "all" || med.category === state.stockCategory;
        const matchesSearch = med.name.toLowerCase().includes(state.stockSearch.toLowerCase()) || 
                              med.molecule.toLowerCase().includes(state.stockSearch.toLowerCase()) ||
                              med.barcode.includes(state.stockSearch);
        const matchesLow = !state.filterLowStock || med.qty <= 10;
        return matchesCategory && matchesSearch && matchesLow;
    });

    filtered.forEach(med => {
        const tr = document.createElement("tr");

        let statusClass = "success";
        let statusText = isAr ? "مستقر" : "Suffisant";
        if (med.qty === 0) {
            statusClass = "danger";
            statusText = isAr ? "منفذ" : "Rupture";
        } else if (med.qty <= 10) {
            statusClass = "warning";
            statusText = isAr ? "منخفض" : "Faible";
        }

        // Expiry warning
        const expiryDate = new Date(med.expiry);
        const today = new Date();
        const diffTime = expiryDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        let expiryHtml = med.expiry;
        if (diffDays < 90) {
            expiryHtml = `<span style="color: var(--danger); font-weight: 600;"><i class="fa-solid fa-triangle-exclamation"></i> ${med.expiry}</span>`;
        }

        let categoryText = med.category;
        if (isAr) {
            if (med.category === "Analgesique") categoryText = "مسكنات";
            else if (med.category === "Antibiotique") categoryText = "مضادات حيوية";
            else if (med.category === "Cardio") categoryText = "أمراض القلب";
            else if (med.category === "Diabete") categoryText = "مرض السكري";
            else if (med.category === "Anti-inflammatoire") categoryText = "مضاد للالتهاب";
            else if (med.category === "Vitamines") categoryText = "فيتامينات";
        }

        tr.innerHTML = `
            <td>
                <div style="font-weight: 600;">${med.name}</div>
                <div style="font-size: 11px; color: var(--text-muted);">${med.molecule}</div>
                <div style="font-size: 10px; color: var(--text-muted); font-family: monospace;">EAN: ${med.barcode}</div>
            </td>
            <td><span class="status-badge info">${categoryText}</span></td>
            <td><strong>${med.price.toFixed(2)} MRO</strong></td>
            <td>
                <span class="status-badge ${statusClass}">${med.qty} units (${statusText})</span>
            </td>
            <td>${expiryHtml}</td>
            <td><code>${med.location}</code></td>
            <td>
                <button class="btn btn-secondary btn-icon-only btn-edit-qty" data-id="${med.id}" title="Recharger Stock">
                    <i class="fa-solid fa-square-plus"></i>
                </button>
            </td>
        `;

        tr.querySelector(".btn-edit-qty").addEventListener("click", () => {
            const added = prompt(isAr ? "أدخل الكمية المضافة للمخزن:" : "Quantité à ajouter au stock :", "50");
            if (added && !isNaN(added)) {
                med.qty += parseInt(added);
                activityLogs.unshift({
                    type: "stock",
                    desc_fr: `Stock augmenté : ${med.name} (+${added})`,
                    desc_ar: `تم تزويد مخزون: ${med.name} بـ (+${added})`,
                    time: "À l'instant"
                });
                renderInventoryTable();
            }
        });

        tbody.appendChild(tr);
    });
}

function populateCategorySelectors() {
    const isAr = state.currentLanguage === "ar";
    const filterSelect = document.getElementById("stock-filter-category");
    const modalSelect = document.getElementById("med-category-input");

    // Retain only the first option ("all" for filters)
    filterSelect.innerHTML = `<option value="all">${translations[state.currentLanguage].opt_all_categories}</option>`;
    modalSelect.innerHTML = "";

    categories.forEach(cat => {
        let catText = cat;
        if (isAr) {
            if (cat === "Analgesique") catText = "مسكنات";
            else if (cat === "Antibiotique") catText = "مضادات حيوية";
            else if (cat === "Cardio") catText = "أمراض القلب";
            else if (cat === "Diabete") catText = "مرض السكري";
            else if (cat === "Anti-inflammatoire") catText = "مضاد للالتهاب";
            else if (cat === "Vitamines") catText = "فيتامينات";
        }

        const opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = catText;
        filterSelect.appendChild(opt);

        const optModal = document.createElement("option");
        optModal.value = cat;
        optModal.textContent = catText;
        modalSelect.appendChild(optModal);
    });

    // Reset current selected
    filterSelect.value = state.stockCategory;
}

function saveNewMedicine() {
    const name = document.getElementById("med-name-input").value;
    const category = document.getElementById("med-category-input").value;
    const price = parseFloat(document.getElementById("med-price-input").value);
    const qty = parseInt(document.getElementById("med-qty-input").value);
    const expiry = document.getElementById("med-expiry-input").value;
    const location = document.getElementById("med-location-input").value;
    const barcode = document.getElementById("med-barcode-input").value;

    if (!name || isNaN(price) || isNaN(qty) || !expiry) return;

    const newId = state.medicines.length + 1;
    const newMed = {
        id: newId,
        name: name,
        category: category,
        price: price,
        qty: qty,
        expiry: expiry,
        location: location || "Rayon Gen",
        barcode: barcode || ("613" + Math.floor(Math.random() * 100000000)),
        molecule: name.split(" ")[0] // simple parser
    };

    state.medicines.unshift(newMed);

    activityLogs.unshift({
        type: "stock",
        desc_fr: `Nouveau produit inséré: ${name}`,
        desc_ar: `تم إدراج دواء جديد: ${name}`,
        time: "À l'instant"
    });

    // Close Modal and refresh table
    document.getElementById("add-medicine-modal").classList.remove("active");
    document.getElementById("add-medicine-form").reset();
    renderInventoryTable();
}

// 10. PRESCRIPTION QUEUE MODULE
function renderPrescriptionQueue() {
    const isAr = state.currentLanguage === "ar";
    const queueList = document.getElementById("prescription-queue-list");
    queueList.innerHTML = "";

    prescriptions.forEach(rx => {
        const card = document.createElement("div");
        card.className = `prescription-item-card ${rx.id === state.activePrescriptionId ? "active" : ""}`;
        
        let statusText = isAr ? "معلقة" : "En attente";
        let statusBadge = "warning";
        
        if (rx.status === "dispensed") {
            statusText = isAr ? "صُرِفَت" : "Servie";
            statusBadge = "success";
        } else if (rx.status === "cancelled") {
            statusText = isAr ? "ملغاة" : "Annulée";
            statusBadge = "danger";
        }

        const formattedDate = new Date(rx.date).toLocaleDateString(isAr ? 'ar-EG' : 'fr-FR');

        card.innerHTML = `
            <div class="prescription-meta">
                <span>ID: ${rx.id}</span>
                <span>${formattedDate}</span>
            </div>
            <div class="prescription-patient">${rx.patient}</div>
            <div class="prescription-doctor">${rx.doctor} (${isAr ? rx.specialty_ar : rx.specialty_fr})</div>
            <div class="prescription-tags">
                <span class="status-badge ${statusBadge}">${statusText}</span>
                <span style="font-size: 11px; font-weight: bold; color: var(--primary);">${rx.items.length} meds</span>
            </div>
        `;

        card.addEventListener("click", () => {
            state.activePrescriptionId = rx.id;
            renderPrescriptionQueue();
        });

        queueList.appendChild(card);
    });

    // Load active prescription details sheet
    renderPrescriptionDetailSheet();
}

function renderPrescriptionDetailSheet() {
    const isAr = state.currentLanguage === "ar";
    const rx = prescriptions.find(p => p.id === state.activePrescriptionId);
    if (!rx) return;

    // Badges update
    const statusBadge = document.getElementById("rx-detail-status-badge");
    statusBadge.className = "status-badge";
    if (rx.status === "pending") {
        statusBadge.classList.add("warning");
        statusBadge.textContent = isAr ? "معلقة" : "En attente";
    } else if (rx.status === "dispensed") {
        statusBadge.classList.add("success");
        statusBadge.textContent = isAr ? "صُرِفَت" : "Servie";
    } else {
        statusBadge.classList.add("danger");
        statusBadge.textContent = isAr ? "ملغاة" : "Annulée";
    }

    // Doctor info
    document.getElementById("rx-doctor-name").textContent = rx.doctor;
    document.querySelector(".rx-doc-details p").textContent = isAr ? rx.specialty_ar : rx.specialty_fr;
    document.getElementById("rx-number-val").textContent = rx.id;
    document.getElementById("rx-date-val").textContent = (isAr ? "الجزائر، " : "Alger, ") + new Date(rx.date).toLocaleDateString(isAr ? 'ar-EG' : 'fr-FR');
    
    // Patient details
    document.getElementById("rx-patient-name").textContent = rx.patient;
    document.getElementById("rx-patient-age").textContent = `${rx.age} ${isAr ? "سنة" : "Ans"}`;

    // Fill medications lines
    const listLines = document.getElementById("rx-meds-lines");
    listLines.innerHTML = "";

    rx.items.forEach(item => {
        const li = document.createElement("li");
        li.className = "rx-med-item";
        
        li.innerHTML = `
            <div>
                <strong>- ${item.medName}</strong>
                <div class="rx-med-instructions">${item.dosage}</div>
            </div>
            <div style="font-weight: 600;">QSP: x${item.qty}</div>
        `;
        listLines.appendChild(li);
    });
}

function loadPrescriptionToCart() {
    const isAr = state.currentLanguage === "ar";
    const rx = prescriptions.find(p => p.id === state.activePrescriptionId);
    if (!rx) return;

    if (rx.status !== "pending") {
        alert(isAr ? "هذه الوصفة صُرِفَت أو ألغيت بالفعل !" : "Cette ordonnance a déjà été traitée ou annulée !");
        return;
    }

    // Clear cart first or ask? We will just add them.
    state.cart = [];

    // Match meds name in local inventory
    let missingMeds = [];
    rx.items.forEach(rxItem => {
        const matchedMed = state.medicines.find(m => m.name.toLowerCase().includes(rxItem.medName.toLowerCase().split(" ")[0]));
        if (matchedMed && matchedMed.qty >= rxItem.qty) {
            state.cart.push({ medId: matchedMed.id, quantity: rxItem.qty });
        } else {
            missingMeds.push(rxItem.medName);
        }
    });

    // Apply prescription insurance
    document.getElementById("select-insurance-type").value = rx.insurance_type;
    state.selectedInsurance = rx.insurance_type;

    if (missingMeds.length > 0) {
        alert((isAr ? "بعض الأدوية غير متوفرة بكمية كافية بالمخزن:\n" : "Certains médicaments sont indisponibles dans le stock :\n") + missingMeds.join("\n"));
    }

    // Play scan sound
    playBeep();

    // Redirect to POS cart
    switchTab("pos");
}

function cancelPrescription() {
    const rx = prescriptions.find(p => p.id === state.activePrescriptionId);
    if (rx && rx.status === "pending") {
        rx.status = "cancelled";
        activityLogs.unshift({
            type: "rx",
            desc_fr: `Ordonnance rejetée: ${rx.id}`,
            desc_ar: `تم إلغاء الوصفة الطبية: ${rx.id}`,
            time: "À l'instant"
        });
        renderPrescriptionQueue();
    }
}

// 11. INITIALIZATION & BINDINGS
function initializeApp() {
    // A. Add navigation events
    setupTabs();

    // B. Bind language toggles
    document.getElementById("btn-toggle-lang").addEventListener("click", () => {
        state.currentLanguage = state.currentLanguage === "fr" ? "ar" : "fr";
        translateUI();
    });
    
    document.getElementById("select-lang-input").addEventListener("change", (e) => {
        state.currentLanguage = e.target.value;
        translateUI();
    });

    // C. Bind theme toggles
    const themeHandler = () => {
        state.currentTheme = state.currentTheme === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", state.currentTheme);
        document.getElementById("checkbox-darkmode").checked = state.currentTheme === "dark";
        
        // Update sidebar button text
        const themeBtnText = document.querySelector("#btn-toggle-theme span");
        const themeBtnIcon = document.querySelector("#btn-toggle-theme i");
        if (state.currentTheme === "dark") {
            themeBtnText.textContent = state.currentLanguage === "fr" ? "Jour" : "نهاري";
            themeBtnIcon.className = "fa-solid fa-sun";
        } else {
            themeBtnText.textContent = state.currentLanguage === "fr" ? "Nuit" : "ليلي";
            themeBtnIcon.className = "fa-solid fa-moon";
        }
    };
    
    document.getElementById("btn-toggle-theme").addEventListener("click", themeHandler);
    document.getElementById("checkbox-darkmode").addEventListener("change", themeHandler);

    // D. POS registers listeners
    document.getElementById("pos-search-input").addEventListener("input", (e) => {
        state.posSearch = e.target.value;
        renderPOSCatalog();
    });

    document.getElementById("btn-simulate-barcode").addEventListener("click", simulateBarcodeScan);
    document.getElementById("select-insurance-type").addEventListener("change", (e) => {
        state.selectedInsurance = e.target.value;
        renderPOSCart();
    });
    
    document.getElementById("btn-clear-cart").addEventListener("click", () => {
        state.cart = [];
        renderPOSCart();
    });

    // Dispense actions from Prescription
    document.getElementById("btn-cart-prescription").addEventListener("click", () => {
        switchTab("prescriptions");
    });

    // Open receipt modal
    document.getElementById("btn-checkout-pay").addEventListener("click", () => {
        if (state.cart.length === 0) {
            alert(state.currentLanguage === "ar" ? "سلة المشتريات فارغة!" : "Le panier est vide !");
            return;
        }
        renderReceiptInvoice();
        document.getElementById("checkout-receipt-modal").classList.add("active");
    });

    // Close receipt modals
    document.getElementById("btn-close-receipt-modal").addEventListener("click", () => {
        document.getElementById("checkout-receipt-modal").classList.remove("active");
    });
    document.getElementById("btn-modal-cancel").addEventListener("click", () => {
        document.getElementById("checkout-receipt-modal").classList.remove("active");
    });
    document.getElementById("btn-modal-print-ok").addEventListener("click", () => {
        playBeep();
        processCheckoutPayment();
    });

    // E. Stocks filters and listeners
    document.getElementById("stock-search-input").addEventListener("input", (e) => {
        state.stockSearch = e.target.value;
        renderInventoryTable();
    });
    document.getElementById("stock-filter-category").addEventListener("change", (e) => {
        state.stockCategory = e.target.value;
        renderInventoryTable();
    });
    document.getElementById("btn-filter-low-stock").addEventListener("click", (e) => {
        state.filterLowStock = !state.filterLowStock;
        e.currentTarget.className = state.filterLowStock ? "btn btn-primary" : "btn btn-secondary";
        renderInventoryTable();
    });

    // Add stock modal bindings
    document.getElementById("btn-open-add-med").addEventListener("click", () => {
        document.getElementById("add-medicine-modal").classList.add("active");
    });
    document.getElementById("btn-close-add-modal").addEventListener("click", () => {
        document.getElementById("add-medicine-modal").classList.remove("active");
    });
    document.getElementById("btn-cancel-add-med").addEventListener("click", () => {
        document.getElementById("add-medicine-modal").classList.remove("active");
    });
    document.getElementById("add-medicine-form").addEventListener("submit", saveNewMedicine);

    // F. Prescriptions queue bindings
    document.getElementById("btn-dispense-rx").addEventListener("click", loadPrescriptionToCart);
    document.getElementById("btn-cancel-rx").addEventListener("click", cancelPrescription);

    // G. Settings general bindings
    document.getElementById("checkbox-sound").addEventListener("change", (e) => {
        state.soundEnabled = e.target.checked;
    });

    // H. Refresh dashboard manual button
    document.getElementById("btn-refresh-dash").addEventListener("click", () => {
        renderDashboard();
    });

    // Set dynamic system clock in status bar
    setInterval(() => {
        const timeSpan = document.getElementById("txt-status-time");
        if (timeSpan) {
            const now = new Date();
            const dateStr = now.toLocaleDateString(state.currentLanguage === "ar" ? "ar-EG" : "fr-FR", { day: 'numeric', month: 'long', year: 'numeric' });
            const timeStr = now.toLocaleTimeString(state.currentLanguage === "ar" ? "ar-EG" : "fr-FR", { hour: '2-digit', minute: '2-digit' });
            timeSpan.textContent = `${dateStr} - ${timeStr}`;
        }
    }, 1000);

    // Initial renders
    translateUI();
}

// Kickstart application when DOM is ready
window.addEventListener("DOMContentLoaded", initializeApp);