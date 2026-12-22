/* ==========================================================================
   BASE DE DONNÉES LOCALE (100 % HORS-LIGNE)
   ========================================================================== */
const DB_KEYS = {
  EMPLOYEES: 'pp_db_employees',
  PRODUCTS: 'pp_db_products',
  DECLARATIONS: 'pp_db_declarations',
  SESSIONS: 'pp_db_sessions'
};

const CATALOG_VERSION = '2026-12-v3';

const DEFAULT_CATALOG = [
  // BOISSONS PRE-DOSEES
  ['BOISSONS PRE-DOSEES', 'TEA COOL MISS GREEN'],
  ['BOISSONS PRE-DOSEES', 'TEA EARNEST EARL'],
  ['BOISSONS PRE-DOSEES', 'TEA RADIANT ROSE'],
  ['BOISSONS PRE-DOSEES', 'THE MAX MORNING BLACK'],
  ['BOISSONS PRE-DOSEES', 'THE MINDFULL CAMILLE'],

  // ALIMENTAIRES LIQUIDES (Eaux, Jus, Smoothies & Kombuchas)
  ['ALIMENTAIRES LIQUIDES', 'CIAO KOMBUCHA 330ML (FRUITS ROUGES, PECHE)'],
  ['ALIMENTAIRES LIQUIDES', 'EVIAN (50 CL, 1L)'],
  ['ALIMENTAIRES LIQUIDES', 'JUS ANDROS 25CL (ACE ORANGE CAROTTE CITRON, ORANGE PRESSEE, POMME)'],
  ['ALIMENTAIRES LIQUIDES', 'JUS INNOCENT ENERGIE CHERIE 330ML'],
  ['ALIMENTAIRES LIQUIDES', 'SAN PELLEGRINO PET 0,5L'],
  ['ALIMENTAIRES LIQUIDES', 'SUPERSMOOTHIE INNOCENT 300ML (ANTIOXY KIWI CITRON, DEFENSE MANGUE COCO, ENERGY FRAISE CERISE)'],
  ['ALIMENTAIRES LIQUIDES', 'VOLVIC 50CL (CITRON ZEST, ZEST PECHE)'],

  // ALIMENTAIRES LIQUIDES (Boissons chaudes, Lattes, Frapinos & Thés glacés)
  ['ALIMENTAIRES LIQUIDES', 'CAFE LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'CAFE LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'CAPPUCCINO'],
  ['ALIMENTAIRES LIQUIDES', 'CARAMEL COOKIE CHOCOLAT CHAUD (S)'],
  ['ALIMENTAIRES LIQUIDES', 'CARAMEL COOKIE CHOCOLAT CHAUD (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'CARAMEL COOKIE LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'CARAMEL COOKIE LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'CARAMEL LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'CARAMEL LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'CARAMEL SALE LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'CARAMEL SALE LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'CHAI LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'CHAI LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'CHOCOLAT CHAUD (S)'],
  ['ALIMENTAIRES LIQUIDES', 'CHOCOLAT CHAUD (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'CHRISTMAS CHAI LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'CHRISTMAS CHAI LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'CHRISTMAS LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'CHRISTMAS LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'CORTADO'],
  ['ALIMENTAIRES LIQUIDES', 'DOUBLE CON PANNA'],
  ['ALIMENTAIRES LIQUIDES', 'ESPRESSO CON PANNA'],
  ['ALIMENTAIRES LIQUIDES', 'ESPRESSO MACCHIATO'],
  ['ALIMENTAIRES LIQUIDES', 'FLAT WHITE'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CAFE CARAMEL (S)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CAFE CARAMEL (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CAFE MOCHA (S)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CAFE MOCHA (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CARAMEL COOKIE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CARAMEL COOKIE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CREME CARAMEL SALE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CREME CARAMEL SALE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CREME CHOCOLAT (S)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CREME CHOCOLAT (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CREME FRAISE VANILLE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO CREME FRAISE VANILLE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO VEGAN CHOCOLAT (S)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO VEGAN CHOCOLAT (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO VEGAN FRAISE VANILLE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'FRAPINO VEGAN FRAISE VANILLE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED AMERICANO'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CARAMEL COOKIE LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CARAMEL COOKIE LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CARAMEL COOKIE MATCHA (S)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CARAMEL COOKIE MATCHA (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CARAMEL LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CARAMEL LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CARAMEL SALE LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CARAMEL SALE LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CHAI (S)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CHAI (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CHRISTMAS LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CHRISTMAS LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED CINNAMON BUN MATCHA (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED MATCHA LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED MATCHA LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED MOCHA LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED MOCHA LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED VANILLE LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'ICED VANILLE LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'LAIT CHAUD (S)'],
  ['ALIMENTAIRES LIQUIDES', 'LAIT CHAUD (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'LATTE MACCHIATO (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'MATCHA LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'MATCHA LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'MATCHA LATTE MANGUE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'MATCHA LATTE MANGUE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'MATCHA LATTE VANILLE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'MATCHA LATTE VANILLE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'MOCHA LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'MOCHA LATTE (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'THE GLACE CITRON PASSION (S)'],
  ['ALIMENTAIRES LIQUIDES', 'THE GLACE CITRON PASSION (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'THE GLACE FRAISE CITRON (S)'],
  ['ALIMENTAIRES LIQUIDES', 'THE GLACE FRAISE CITRON (STD)'],
  ['ALIMENTAIRES LIQUIDES', 'VANILLE LATTE (S)'],
  ['ALIMENTAIRES LIQUIDES', 'VANILLE LATTE (STD)'],

  // BOISSONS - POSITIONNANTES
  ['BOISSONS - POSITIONNANTES', 'JOMO 35CL (MANGUE, THE VERT MENTHE CITR GING)'],

  // BOISSONS - SODAS
  ['BOISSONS - SODAS', 'ALAIN MILLIAT 25CL (FRUITS PASSION, PETILLANT GINGEMBRE)'],
  ['BOISSONS - SODAS', 'COCA COLA 50CL (CLASSIQUE, CERISE, ZERO)'],
  ['BOISSONS - SODAS', 'JOMO GLACÉ (MATÉ PASSION CITRON VERT, THÉ BLANC PÊCHE HIBISCUS)'],
  ['BOISSONS - SODAS', 'LEAMO 33CL (CONCOMBRE, MATE, ORANGEADE)'],

  // CAFE
  ['CAFE', 'AMERICANO'],
  ['CAFE', 'CAFE ALLONGE'],
  ['CAFE', 'ESPRESSO (SINGLE, DOUBLE, LUNGO, RISTRETTO, DOUBLE RISTRETTO)'],
  ['CAFE', 'EXTRA SHOT'],
  ['CAFE', 'SIGNATURE BREW (S)'],
  ['CAFE', 'SIGNATURE BREW (STD)'],

  // BOULANGERIE
  ['BOULANGERIE', 'BRETZEL'],

  // PATISSERIES - MONO PORTION
  ['PATISSERIES - MONO PORTION', 'BROWNIE'],
  ['PATISSERIES - MONO PORTION', 'BUN (CINNAMON, NOUGAT, SAFRAN)'],
  ['PATISSERIES - MONO PORTION', 'COOKIE (CHOCO BLANC MACADAMIA, CHOCO NOISETTE, TRIPLE CHOCOLAT)'],
  ['PATISSERIES - MONO PORTION', 'MUDCAKE (MP)'],
  ['PATISSERIES - MONO PORTION', 'MUDCAKE'],
  ['PATISSERIES - MONO PORTION', 'TARTE AUX MYRTILLES VEGAN'],

  // PATISSERIES - MULTI PORTIONS
  ['PATISSERIES - MULTI PORTIONS', 'CAKE (BANANE NOIX, CAROTTE GLACAGE, CITRON PAVOT, MARBRE)'],
  ['PATISSERIES - MULTI PORTIONS', 'CHEESECAKE'],
  ['PATISSERIES - MULTI PORTIONS', 'VEGAN BLUEBBERY PIE ENTIERE (MP)'],

  // SNACK CHAUD
  ['SNACK CHAUD', 'CROISSANT (JAMBON & FROMAGE, POULET PESTO)'],

  // VIENNOISERIES
  ['VIENNOISERIES', 'CROISSANT'],
  ['VIENNOISERIES', 'PAIN CHOCOLAT GENERIQUE'],

  // DESSERT TRANSF
  ['DESSERT TRANSF', 'ANANAS EN MORCEAUX'],
  ['DESSERT TRANSF', 'MANGUE EN MORCEAUX'],
  ['DESSERT TRANSF', 'YAOURT GREC (MIEL & GRANOLA, FRUITS ROUGES, MANGUE PASSION)'],
  ['DESSERT TRANSF', 'MUFFIN (CHOCOLAT, DOUBLE CHOCOLAT, MYRTILLE)'],

  // SALADES - GRANDES
  ['SALADES - GRANDES', 'SALADE (CEASAR, FALAFEL & HOUMOUS, SPECK & CHAOURCE)'],

  // SANDWICHS - PAIN DE FROMENT
  ['SANDWICHS - PAIN DE FROMENT', 'BAGUETTE (CHAOURCE MOUTARDE, JAMBON & FROMAGE, POULET TANDOORI, THON BASILIC)'],

  // SANDWICHS - PAINS DIVERS
  ['SANDWICHS - PAINS DIVERS', 'BAGEL (POULET & AVOCAT, SAUMON & FROMAGE FRAIS)'],

  // SANDWICHS - PAVE RUSTIQUE
  ['SANDWICHS - PAVE RUSTIQUE', 'PETIT PAIN (CAMEMBERT & MIEL MOUTARDE, MORTADELLE STRACIATELLA, SAUMON CREAM CHEESE)'],

  // SNACK CHAUD TRANSF
  ['SNACK CHAUD TRANSF', 'FOCACCIA (CHEVRE/MIEL, MORTADELLE/PISTACHE, POULET/MOZZA)'],
  ['SNACK CHAUD TRANSF', 'TOAST DINDE & FROMAGE']
];

function initLocalDB() {
  if (!localStorage.getItem(DB_KEYS.EMPLOYEES)) {
    const defaultEmployees = [
      {
        IDEmploye: 'ADMIN01',
        Nom: 'Panier+',
        Prenom: 'Administrateur',
        PIN: '123456',
        Role: 'ADMIN',
        Actif: true
      }
    ];
    localStorage.setItem(DB_KEYS.EMPLOYEES, JSON.stringify(defaultEmployees));
  }

  if (!localStorage.getItem(DB_KEYS.PRODUCTS) || localStorage.getItem('pp_catalog_ver') !== CATALOG_VERSION) {
    const defaultProducts = DEFAULT_CATALOG.map(([Categorie, NomProduit], index) => ({
      IDProduit: 'PROD_' + (index + 1),
      NomProduit,
      Categorie,
      Unite: 'pièce',
      ImageURL: '',
      Description: '',
      OrdreAffichage: index + 1,
      Actif: true
    }));
    localStorage.setItem(DB_KEYS.PRODUCTS, JSON.stringify(defaultProducts));
    localStorage.setItem('pp_catalog_ver', CATALOG_VERSION);
  }

  if (!localStorage.getItem(DB_KEYS.DECLARATIONS)) {
    localStorage.setItem(DB_KEYS.DECLARATIONS, JSON.stringify([]));
  }

  if (!localStorage.getItem(DB_KEYS.SESSIONS)) {
    localStorage.setItem(DB_KEYS.SESSIONS, JSON.stringify([]));
  }
}

function getTable(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch (e) {
    return [];
  }
}

function saveTable(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function requireSession(token) {
  const sessions = getTable(DB_KEYS.SESSIONS);
  const session = sessions.find(s => s.token === token);
  if (!session) throw new Error('Session expirée. Reconnecte-toi.');

  const employees = getTable(DB_KEYS.EMPLOYEES);
  const user = employees.find(e => e.IDEmploye === session.employeeId && e.Actif);
  if (!user) throw new Error('Compte introuvable ou désactivé.');

  return user;
}

function requireAdmin(token) {
  const user = requireSession(token);
  if (user.Role !== 'ADMIN') throw new Error('Accès réservé aux administrateurs.');
  return user;
}

function getLocalTodayStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/* ==========================================================================
   API LOCALE
   ========================================================================== */
const localBackend = {
  async login(pin) {
    if (!/^\d{6}$/.test(String(pin))) {
      throw new Error('Le PIN doit faire 6 chiffres.');
    }
    const employees = getTable(DB_KEYS.EMPLOYEES);
    const user = employees.find(e => String(e.PIN) === String(pin) && e.Actif);
    if (!user) {
      throw new Error('PIN incorrect ou compte inactif.');
    }

    const token = 'tok_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
    const sessions = getTable(DB_KEYS.SESSIONS);
    sessions.push({ token, employeeId: user.IDEmploye, createdAt: new Date().toISOString() });
    saveTable(DB_KEYS.SESSIONS, sessions);

    return {
      token,
      employee: {
        id: user.IDEmploye,
        name: `${user.Prenom} ${user.Nom}`.trim(),
        role: user.Role || 'USER'
      }
    };
  },

  async logout(token) {
    const sessions = getTable(DB_KEYS.SESSIONS).filter(s => s.token !== token);
    saveTable(DB_KEYS.SESSIONS, sessions);
    return true;
  },

  async getInitialData(token) {
    const user = requireSession(token);
    const products = await this.getProducts(token);
    return {
      user: {
        id: user.IDEmploye,
        name: `${user.Prenom} ${user.Nom}`.trim(),
        role: user.Role || 'USER'
      },
      products
    };
  },

  async submitDeclaration(token, items) {
    const user = requireSession(token);
    if (!Array.isArray(items) || !items.length) {
      throw new Error('Panier vide.');
    }

    const declarations = getTable(DB_KEYS.DECLARATIONS);
    const today = getLocalTodayStr();

    const alreadyToday = declarations.some(d =>
      d.IDEmploye === user.IDEmploye &&
      d.Statut === 'VALIDEE' &&
      d.DateJour === today
    );
    if (alreadyToday) {
      throw new Error("Tu as déjà enregistré ton panier aujourd'hui.");
    }

    const products = getTable(DB_KEYS.PRODUCTS);
    const detailedItems = items.map(item => {
      const sepIdx = String(item.id).indexOf('::');
      const prodId = sepIdx !== -1 ? String(item.id).slice(0, sepIdx) : item.id;
      const variant = sepIdx !== -1 ? String(item.id).slice(sepIdx + 2) : '';
      const prod = products.find(p => p.IDProduit === prodId);
      if (!prod || !prod.Actif) throw new Error('Produit indisponible.');
      const baseName = variant
        ? String(prod.NomProduit).replace(/\s*\([^()]*\)\s*$/, '').trim()
        : prod.NomProduit;
      return {
        id: prod.IDProduit,
        name: variant ? `${baseName} — ${variant}` : prod.NomProduit,
        category: prod.Categorie,
        unit: prod.Unite,
        quantity: Number(item.quantity) || 1
      };
    });

    const newDecl = {
      IDDeclaration: 'DEC_' + Date.now(),
      DateHeure: new Date().toISOString(),
      DateJour: today,
      IDEmploye: user.IDEmploye,
      NomEmploye: `${user.Prenom} ${user.Nom}`.trim(),
      Statut: 'VALIDEE',
      items: detailedItems
    };

    declarations.push(newDecl);
    saveTable(DB_KEYS.DECLARATIONS, declarations);
    return newDecl.IDDeclaration;
  },

  async getMyHistory(token) {
    const user = requireSession(token);
    return getTable(DB_KEYS.DECLARATIONS)
      .filter(d => d.IDEmploye === user.IDEmploye && d.Statut === 'VALIDEE')
      .sort((a, b) => new Date(b.DateHeure) - new Date(a.DateHeure))
      .map(d => ({
        date: d.DateHeure,
        items: d.items
      }));
  },

  async changeMyPin(token, oldPin, newPin) {
    const user = requireAdmin(token);
    if (String(user.PIN) !== String(oldPin)) {
      throw new Error('Ancien PIN incorrect.');
    }
    if (!/^\d{6}$/.test(String(newPin))) {
      throw new Error('Le nouveau PIN doit contenir 6 chiffres.');
    }

    const employees = getTable(DB_KEYS.EMPLOYEES);
    if (employees.some(e => e.IDEmploye !== user.IDEmploye && String(e.PIN) === String(newPin))) {
      throw new Error('Ce code PIN est déjà utilisé.');
    }

    const idx = employees.findIndex(e => e.IDEmploye === user.IDEmploye);
    employees[idx].PIN = String(newPin);
    saveTable(DB_KEYS.EMPLOYEES, employees);
    return true;
  },

  async adminGetStats(token) {
    requireAdmin(token);
    const employees = getTable(DB_KEYS.EMPLOYEES);
    const products = getTable(DB_KEYS.PRODUCTS);
    const declarations = getTable(DB_KEYS.DECLARATIONS).filter(d => d.Statut === 'VALIDEE');
    const today = getLocalTodayStr();

    return {
      activeEmployees: employees.filter(e => e.Actif).length,
      activeProducts: products.filter(p => p.Actif).length,
      declarations: declarations.length,
      today: declarations.filter(d => d.DateJour === today).length
    };
  },

  async adminListEmployees(token) {
    requireAdmin(token);
    return getTable(DB_KEYS.EMPLOYEES).map(e => ({
      id: e.IDEmploye,
      nom: e.Nom,
      prenom: e.Prenom,
      nomComplet: `${e.Prenom} ${e.Nom}`.trim(),
      role: e.Role,
      actif: Boolean(e.Actif)
    }));
  },

  async adminSaveEmployee(token, data) {
    requireAdmin(token);
    const nom = String(data.nom || '').trim();
    const prenom = String(data.prenom || '').trim();
    const pin = String(data.pin || '').trim();

    if (!nom || !prenom) {
      throw new Error('Prénom et nom obligatoires.');
    }
    if (!/^\d{6}$/.test(pin)) {
      throw new Error('Le PIN doit contenir exactement 6 chiffres.');
    }

    const employees = getTable(DB_KEYS.EMPLOYEES);
    if (employees.some(e => String(e.PIN) === pin)) {
      throw new Error('Ce code PIN est déjà attribué.');
    }

    employees.push({
      IDEmploye: 'EMP_' + Date.now(),
      Nom: nom,
      Prenom: prenom,
      PIN: pin,
      Role: 'USER',
      Actif: true
    });
    saveTable(DB_KEYS.EMPLOYEES, employees);
    return true;
  },

  async adminSetEmployeeActive(token, targetId, active) {
    const admin = requireAdmin(token);
    if (admin.IDEmploye === targetId && !active) {
      throw new Error('Impossible de désactiver ton propre compte administrateur.');
    }
    const employees = getTable(DB_KEYS.EMPLOYEES);
    const idx = employees.findIndex(e => e.IDEmploye === targetId);
    if (idx === -1) throw new Error('Salarié introuvable.');
    employees[idx].Actif = Boolean(active);
    saveTable(DB_KEYS.EMPLOYEES, employees);
    return true;
  },

  async getProducts(token) {
    requireSession(token);
    return getTable(DB_KEYS.PRODUCTS)
      .filter(p => p.Actif)
      .sort((a, b) => String(a.NomProduit).localeCompare(String(b.NomProduit), 'fr', { sensitivity: 'base' }))
      .map(p => ({
        id: p.IDProduit,
        name: p.NomProduit,
        category: p.Categorie,
        unit: p.Unite || 'pièce',
        image: '',
        description: '',
        order: 0
      }));
  },

   async adminListProducts(token) {
    requireAdmin(token);
    return getTable(DB_KEYS.PRODUCTS).sort(
      (a, b) => String(a.NomProduit).localeCompare(String(b.NomProduit), 'fr', { sensitivity: 'base' })
    );
  },

  async adminSaveProduct(token, data) {
    requireAdmin(token);
    const name = String(data.name || '').trim();
    const category = String(data.category || '').trim();
    const allowedCategories = PRODUCT_FAMILIES.flatMap(f => f.cats);

    if (!name) {
      throw new Error('Le nom du produit est obligatoire.');
    }
    if (!allowedCategories.includes(category)) {
      throw new Error('Sélectionne une catégorie valide dans la liste.');
    }

    const products = getTable(DB_KEYS.PRODUCTS);
    const id = String(data.id || '').trim();

    const duplicate = products.some(
      p => String(p.IDProduit) !== id &&
           p.NomProduit.toLowerCase() === name.toLowerCase() &&
           p.Categorie === category
    );
    if (duplicate) {
      throw new Error('Ce produit existe déjà dans cette catégorie.');
    }

    if (id) {
      const idx = products.findIndex(p => String(p.IDProduit) === id);
      if (idx !== -1) {
        products[idx] = {
          ...products[idx],
          NomProduit: name,
          Categorie: category
        };
        saveTable(DB_KEYS.PRODUCTS, products);
        return true;
      }
    }

    products.push({
      IDProduit: 'PROD_' + Date.now(),
      NomProduit: name,
      Categorie: category,
      Unite: 'pièce',
      ImageURL: '',
      Description: '',
      OrdreAffichage: 0,
      Actif: true
    });
    saveTable(DB_KEYS.PRODUCTS, products);
    return true;
  },

  async adminSetProductActive(token, targetId, active) {
    requireAdmin(token);
    const products = getTable(DB_KEYS.PRODUCTS);
    const idx = products.findIndex(p => String(p.IDProduit) === String(targetId));
    if (idx === -1) throw new Error('Produit introuvable.');
    products[idx].Actif = Boolean(active);
    saveTable(DB_KEYS.PRODUCTS, products);
    return true;
  },

  async adminGetDeclarations(token, limit = 200) {
    requireAdmin(token);
    return getTable(DB_KEYS.DECLARATIONS)
      .filter(d => d.Statut === 'VALIDEE')
      .sort((a, b) => new Date(b.DateHeure) - new Date(a.DateHeure))
      .slice(0, limit)
      .map(d => ({
        employee: d.NomEmploye,
        date: d.DateHeure,
        items: d.items
      }));
  },

  async adminExportCsv(token) {
    requireAdmin(token);
    const declarations = getTable(DB_KEYS.DECLARATIONS).filter(d => d.Statut === 'VALIDEE');

    const rows = [['DateHeure', 'Produit', 'Categorie', 'Quantite', 'Unite']];
    declarations.forEach(d => {
      d.items.forEach(item => {
        rows.push([
          d.DateHeure,
          `"${String(item.name).replace(/"/g, '""')}"`,
          `"${String(item.category).replace(/"/g, '""')}"`,
          item.quantity,
          `"${String(item.unit || '').replace(/"/g, '""')}"`
        ]);
      });
    });

    const csvString = '\uFEFF' + rows.map(r => r.join(';')).join('\n');
    return btoa(unescape(encodeURIComponent(csvString)));
  },

   async adminClearDeclarations(token) {
    requireAdmin(token);
    saveTable(DB_KEYS.DECLARATIONS, []);
    return true;
  }
};

/* ==========================================================================
   INTERFACE UTILISATEUR & ROUTEUR
   ========================================================================== */
const state = {
  token: sessionStorage.getItem('pp_token') || '',
  user: null,
  products: [],
  cart: {},
  route: 'home',
  category: 'Tous',
  search: '',
  history: [],
  adminTab: 'dashboard'
};

const $ = id => document.getElementById(id);

function call(name, ...args) {
  if (!localBackend[name]) {
    return Promise.reject(new Error(`Fonction inconnue : ${name}`));
  }
  return localBackend[name](...args);
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function displayName(name) {
  return String(name ?? '').toLowerCase().replace(/(^|[\s\-'/])(\p{L})/gu, (m, sep, ch) => sep + ch.toUpperCase());
}

function initials(name) {
  const parts = String(name ?? '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'P+';
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

function sizeLabel(sz) {
  return sz === 'S' ? 'Petit' : 'Standard';
}

function moneyDate(d) {
  try {
    return new Date(d).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
  } catch (e) {
    return d;
  }
}

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function showError(el, msg) {
  el.textContent = msg;
  el.classList.remove('hidden');
}

async function boot() {
  initLocalDB();

  $('themeToggle').onclick = () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    localStorage.setItem('pp_theme', t);
  };
  document.documentElement.dataset.theme = localStorage.getItem('pp_theme') || 'light';

  if (!state.token) return renderLogin();

  try {
    const initData = await call('getInitialData', state.token);
    state.user = initData.user;
    state.products = initData.products;
    render();
  } catch (e) {
    state.token = '';
    sessionStorage.removeItem('pp_token');
    renderLogin();
  }
}

function updatePinDisplay() {
  const pinValue = $('pin').value;
  const dots = document.querySelectorAll('.pin-dot');
  dots.forEach((dot, index) => {
    if (index < pinValue.length) {
      dot.classList.add('filled');
    } else {
      dot.classList.remove('filled');
    }
  });
}

function addPin(num) {
  const input = $('pin');
  if (input.value.length < 6) {
    input.value += num;
    updatePinDisplay();

    if (input.value.length === 6) {
      $('loginError').classList.add('hidden');
      $('submitLoginBtn').click();
    }
  }
}

function delPin() {
  const input = $('pin');
  input.value = input.value.slice(0, -1);
  updatePinDisplay();
}

function clearPin() {
  $('pin').value = '';
  updatePinDisplay();
}

function renderLogin() {
  $('bottomNav').classList.add('hidden');
  $('userBadge').classList.add('hidden');
  if ($('headerLogoutBtn')) $('headerLogoutBtn').classList.add('hidden');
  $('view').innerHTML = $('loginTemplate').innerHTML;

  const firstVisitBanner = $('firstVisitBanner');
  if (firstVisitBanner && !localStorage.getItem('pp_first_visit_banner_seen')) {
    firstVisitBanner.classList.remove('hidden');
    $('firstVisitBannerClose').onclick = () => {
      localStorage.setItem('pp_first_visit_banner_seen', '1');
      firstVisitBanner.classList.add('hidden');
    };
  }

  $('loginForm').onsubmit = async ev => {
    ev.preventDefault();
    const btn = ev.submitter;
    if (btn) btn.disabled = true;

    try {
      const pin = $('pin').value;
      if (!/^\d{6}$/.test(pin)) throw new Error('Le PIN doit contenir exactement 6 chiffres.');

      $('loginError').classList.add('hidden');
      if ($('loginLoading')) $('loginLoading').classList.remove('hidden');

      const r = await call('login', pin);

      state.token = r.token;
      state.user = r.employee;
      state.route = 'home';
      sessionStorage.setItem('pp_token', state.token);
      localStorage.setItem('pp_first_visit_banner_seen', '1');
      await loadProducts();
      render();
    } catch (e) {
      if ($('loginLoading')) $('loginLoading').classList.add('hidden');
      showError($('loginError'), e.message);
      clearPin();
    } finally {
      if (btn) btn.disabled = false;
    }
  };
}

async function loadProducts() {
  state.products = await call('getProducts', state.token);
}

function nav() {
  const icon = paths => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const items = [
    ['home', icon('<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>'), 'Accueil'],
    ['catalog', icon('<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>'), 'Catalogue'],
    ['history', icon('<path d="M3 12a9 9 0 1 0 2.6-6.3L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3.5 2"/>'), 'Historique'],
    ['profile', icon('<circle cx="12" cy="8" r="4"/><path d="M4.5 21c1.4-3.6 4.2-5.5 7.5-5.5s6.1 1.9 7.5 5.5"/>'), 'Profil']
  ];
  if (state.user.role === 'ADMIN') items.push(['admin', icon('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>'), 'Admin']);

  $('bottomNav').innerHTML = items
    .map(x => `<button class="nav-item ${state.route === x[0] ? 'active' : ''}" data-route="${x[0]}"><span>${x[1]}</span><span>${x[2]}</span></button>`)
    .join('');
  $('bottomNav').classList.remove('hidden');

  document.querySelectorAll('[data-route]').forEach(b => {
    b.onclick = () => {
      state.route = b.dataset.route;
      render();
    };
  });

  $('userBadge').innerHTML = `<span class="avatar">${escapeHtml(initials(state.user.name))}</span><span class="user-badge-name">${escapeHtml(state.user.name)}</span>`;
  $('userBadge').classList.remove('hidden');

  if ($('headerLogoutBtn')) {
    $('headerLogoutBtn').classList.remove('hidden');
    $('headerLogoutBtn').onclick = async () => {
      $('headerLogoutBtn').disabled = true;
      await call('logout', state.token);
      sessionStorage.removeItem('pp_token');
      state.token = '';
      state.user = null;
      state.cart = {};
      $('headerLogoutBtn').disabled = false;
      renderLogin();
    };
  }
}

function render() {
  nav();
  if (state.route === 'home') homeView();
  if (state.route === 'catalog') catalogView();
  if (state.route === 'cart') cartView();
  if (state.route === 'history') historyView();
  if (state.route === 'profile') profileView();
  if (state.route === 'admin') adminView();
}

function homeView() {
  const count = Object.values(state.cart).reduce((a, b) => a + b, 0);
  $('view').innerHTML = `
    <section class="hero">
      <div class="eyebrow" style="color:#b9e8ca">Bienvenue</div>
      <h1>Bonjour ${escapeHtml(state.user.name.split(' ')[0])}</h1>
      <p>Enregistre ton panier repas en quelques secondes.</p>
      <button class="btn btn-light" id="startOrder">Commencer une déclaration →</button>
    </section>
    <div class="row-between"><div><h2>Ton espace</h2></div></div>
    <div class="grid stats-grid">
      <div class="card"><div class="stat">${count}</div><div class="stat-label">${count > 1 ? 'articles' : 'article'} dans ton panier</div></div>
      <div class="card"><div class="stat">${state.products.length}</div><div class="stat-label">produits disponibles</div></div>
    </div>
    ${count ? `<section class="card"><div class="row-between"><h2>Ton panier</h2><button class="btn btn-secondary" id="openCart">Voir mon panier</button></div></section>` : `<section class="card empty-state"><div class="empty-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div><h3>Ton panier est vide</h3><p class="muted">Parcours le catalogue et ajoute tes produits du jour.</p><button class="btn btn-primary" id="openCatalog">Voir le catalogue</button></section>`}
  `;
  $('startOrder').onclick = () => { state.route = 'catalog'; render(); };
  if ($('openCart')) $('openCart').onclick = () => { state.route = 'cart'; render(); };
  if ($('openCatalog')) $('openCatalog').onclick = () => { state.route = 'catalog'; render(); };
}

const COLD_LIQUID_REGEX = /^(iced |frapino |the glace |evian|san pellegrino|volvic|jus |supersmoothie|ciao kombucha)/i;

const PRODUCT_FAMILIES = [
  {
    id: 'chaudes',
    label: 'Boissons chaudes',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2"/><path d="M10 2v2"/><path d="M14 2v2"/></svg>',
    cats: ['CAFE', 'BOISSONS PRE-DOSEES', 'ALIMENTAIRES LIQUIDES'],
    subs: [
      { id: 'all', label: 'Tout' },
      { id: 'espressos', label: 'Espressos & Cafés', test: p => p.category === 'CAFE' || /cortado|con panna|flat white|espresso macchiato/i.test(p.name) },
      { id: 'lattes', label: 'Lattes & Chocolats', test: p => /latte|cappuccino|chocolat|chai|lait chaud/i.test(p.name) },
      { id: 'thes', label: 'Thés & Infusions', test: p => p.category === 'BOISSONS PRE-DOSEES' }
    ]
  },
  {
    id: 'froides',
    label: 'Boissons froides',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"/><path d="M5 8h14"/><path d="m12 8 3-6h4"/></svg>',
    cats: ['BOISSONS - SODAS', 'BOISSONS - POSITIONNANTES'],
    subs: [
      { id: 'all', label: 'Tout' },
      { id: 'iced', label: 'Iced Lattes & Frapinos', test: p => /^(iced |frapino |the glace )/i.test(p.name) },
      { id: 'eaux', label: 'Eaux', test: p => /^(evian|san pellegrino|volvic)/i.test(p.name) },
      { id: 'jus', label: 'Jus, Smoothies & Kombucha', test: p => /^(jus |supersmoothie|ciao kombucha)/i.test(p.name) },
      { id: 'sodas', label: 'Sodas & Thés glacés', test: p => p.category === 'BOISSONS - SODAS' || p.category === 'BOISSONS - POSITIONNANTES' }
    ]
  },
  {
    id: 'sandwichs',
    label: 'Sandwichs & Salades',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m2.7 9.3 8-5.3a2 2 0 0 1 2.2 0l8 5.3a1 1 0 0 1-.5 1.8H3.2a1 1 0 0 1-.5-1.8Z"/><path d="M4 15h16"/><path d="M5 19h14a2 2 0 0 0 2-2v-2H3v2a2 2 0 0 0 2 2Z"/></svg>',
    cats: ['SALADES - GRANDES', 'SANDWICHS - PAIN DE FROMENT', 'SANDWICHS - PAINS DIVERS', 'SANDWICHS - PAVE RUSTIQUE'],
    subs: [
      { id: 'all', label: 'Tout' },
      { id: 'baguettes', label: 'Baguettes', test: p => p.category === 'SANDWICHS - PAIN DE FROMENT' },
      { id: 'pains', label: 'Bagels & Petits pains', test: p => p.category === 'SANDWICHS - PAINS DIVERS' || p.category === 'SANDWICHS - PAVE RUSTIQUE' },
      { id: 'salades', label: 'Salades', test: p => p.category === 'SALADES - GRANDES' }
    ]
  },
  {
    id: 'snacking',
    label: 'Snacking chaud',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    cats: ['BOULANGERIE', 'SNACK CHAUD', 'VIENNOISERIES', 'SNACK CHAUD TRANSF'],
    subs: [
      { id: 'all', label: 'Tout' },
      { id: 'chaud', label: 'Focaccias, Toasts & Croissants salés', test: p => p.category === 'SNACK CHAUD' || p.category === 'SNACK CHAUD TRANSF' },
      { id: 'viennoiseries', label: 'Viennoiseries & Bretzel', test: p => p.category === 'VIENNOISERIES' || p.category === 'BOULANGERIE' }
    ]
  },
  {
    id: 'desserts',
    label: 'Pâtisseries & Desserts',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>',
    cats: ['PATISSERIES - MONO PORTION', 'PATISSERIES - MULTI PORTIONS', 'DESSERT TRANSF'],
    subs: [
      { id: 'all', label: 'Tout' },
      { id: 'mono', label: 'Cookies, Brownies & Buns', test: p => p.category === 'PATISSERIES - MONO PORTION' },
      { id: 'multi', label: 'Cakes & Cheesecakes', test: p => p.category === 'PATISSERIES - MULTI PORTIONS' },
      { id: 'autres', label: 'Fruits, Yaourts & Muffins', test: p => p.category === 'DESSERT TRANSF' }
    ]
  }
];

function getProductFamilyId(p) {
  if (p.category === 'ALIMENTAIRES LIQUIDES' && COLD_LIQUID_REGEX.test(p.name.trim())) {
    return 'froides';
  }
  const found = PRODUCT_FAMILIES.find(f => f.cats.includes(p.category));
  return found ? found.id : 'snacking';
}



function renderSizeControl(prod, label) {
  const q = state.cart[prod.id] || 0;
  if (q > 0) {
    return `
      <div class="compact-stepper">
        <button type="button" data-minus="${escapeHtml(prod.id)}" aria-label="Retirer ${label}">−</button>
        <span><span class="size-tag">${label}</span> <strong>${q}</strong></span>
        <button type="button" data-plus="${escapeHtml(prod.id)}" aria-label="Ajouter ${label}">+</button>
      </div>
    `;
  }
  return `<button type="button" class="btn-compact-add" data-plus="${escapeHtml(prod.id)}">+ ${label}</button>`;
}


function openVariantModal(productId) {
  const p = state.products.find(x => String(x.id) === String(productId));
  const parsed = p ? parseVariantProduct(p) : null;
  if (!p || !parsed) return;

  const existing = $('variantBackdrop');
  if (existing) existing.remove();

  const backdrop = document.createElement('div');
  backdrop.id = 'variantBackdrop';
  backdrop.className = 'variant-backdrop';
  backdrop.innerHTML = `
    <div class="variant-modal" role="dialog" aria-modal="true">
      <div class="eyebrow" style="margin-bottom:4px">${escapeHtml(p.category)}</div>
      <h2 style="margin:0">${escapeHtml(parsed.baseName)}</h2>
      <p class="muted small" style="margin:4px 0 0">Choisis le type à ajouter au panier :</p>

      <div class="variant-list">
        ${parsed.variants.map(v => {
          const key = `${p.id}::${v}`;
          const count = state.cart[key] || 0;
          return `
            <button type="button" class="variant-choice" data-pick-variant="${escapeHtml(v)}">
              <span>${escapeHtml(v)}</span>
              <span class="variant-plus">${count > 0 ? `+1 (${count} au panier)` : '+ Ajouter'}</span>
            </button>
          `;
        }).join('')}
      </div>

      <button type="button" class="btn btn-secondary btn-block" id="closeVariantModal">Fermer</button>
    </div>
  `;

  document.body.appendChild(backdrop);

  backdrop.onclick = e => {
    if (e.target === backdrop) backdrop.remove();
  };
  $('closeVariantModal').onclick = () => backdrop.remove();

  backdrop.querySelectorAll('[data-pick-variant]').forEach(btn => {
    btn.onclick = () => {
      const key = `${p.id}::${btn.dataset.pickVariant}`;
      state.cart[key] = Math.min(99, (state.cart[key] || 0) + 1);
      backdrop.remove();
      catalogView();
    };
  });
}

const VARIANT_SIZE_GROUPS = [
  {
    id: 'frapino',
    title: 'FRAPINO',
    category: 'ALIMENTAIRES LIQUIDES',
    match: name => {
      const m = name.match(/^FRAPINO\s+(.+?)\s*\((S|STD)\)$/i);
      return m ? { flavor: m[1].trim().toUpperCase(), size: m[2].toUpperCase() } : null;
    }
  },
  {
    id: 'iced-matcha',
    title: 'ICED MATCHA',
    category: 'ALIMENTAIRES LIQUIDES',
    match: name => {
      const m = name.match(/^ICED\s+(?:(.+?)\s+)?MATCHA(?:\s+LATTE)?\s*\((S|STD)\)$/i);
      return m ? { flavor: (m[1] || 'CLASSIQUE').trim().toUpperCase(), size: m[2].toUpperCase() } : null;
    }
  },
  {
    id: 'iced-latte',
    title: 'ICED LATTE',
    category: 'ALIMENTAIRES LIQUIDES',
    match: name => {
      const m = name.match(/^ICED\s+(?:(?!MOCHA\b|MATCHA\b)(.+?)\s+)?LATTE\s*\((S|STD)\)$/i);
      return m ? { flavor: (m[1] || 'CLASSIQUE').trim().toUpperCase(), size: m[2].toUpperCase() } : null;
    }
  },
  {
    id: 'the-glace',
    title: 'THE GLACE',
    category: 'ALIMENTAIRES LIQUIDES',
    match: name => {
      const m = name.match(/^THE GLACE\s+(.+?)\s*\((S|STD)\)$/i);
      return m ? { flavor: m[1].trim().toUpperCase(), size: m[2].toUpperCase() } : null;
    }
  },
  {
    id: 'matcha-latte',
    title: 'MATCHA LATTE',
    category: 'ALIMENTAIRES LIQUIDES',
    match: name => {
      const m = name.match(/^MATCHA LATTE(?:\s+(.+?))?\s*\((S|STD)\)$/i);
      return m ? { flavor: (m[1] || 'CLASSIQUE').trim().toUpperCase(), size: m[2].toUpperCase() } : null;
    }
  },
  {
    id: 'chai-latte',
    title: 'CHAI LATTE',
    category: 'ALIMENTAIRES LIQUIDES',
    match: name => {
      const m = name.match(/^(?:(.+?)\s+)?CHAI LATTE\s*\((S|STD)\)$/i);
      return m ? { flavor: (m[1] || 'CLASSIQUE').trim().toUpperCase(), size: m[2].toUpperCase() } : null;
    }
  },
  {
    id: 'chocolat-chaud',
    title: 'CHOCOLAT CHAUD',
    category: 'ALIMENTAIRES LIQUIDES',
    match: name => {
      const m = name.match(/^(?:(.+?)\s+)?CHOCOLAT CHAUD\s*\((S|STD)\)$/i);
      return m ? { flavor: (m[1] || 'CLASSIQUE').trim().toUpperCase(), size: m[2].toUpperCase() } : null;
    }
  },
  {
    id: 'latte',
    title: 'LATTE',
    category: 'ALIMENTAIRES LIQUIDES',
    match: name => {
      const m = name.match(/^(?:(?!MOCHA\b|MATCHA\b|CHAI\b)(.+?)\s+)?LATTE\s*\((S|STD)\)$/i);
      if (!m) return null;
      const raw = (m[1] || 'CLASSIQUE').trim().toUpperCase();
      return { flavor: raw === 'CAFE' ? 'CLASSIQUE' : raw, size: m[2].toUpperCase() };
    }
  }
];

function buildDisplayTiles(products) {
  const tiles = [];
  const dualGroups = new Map();
  const familyMaps = new Map();

  products.forEach(p => {
    // 1. Regroupement des gammes multi-goûts + tailles (S / STD)
    for (const def of VARIANT_SIZE_GROUPS) {
      const hit = def.match(p.name);
      if (hit) {
        if (!familyMaps.has(def.id)) {
          familyMaps.set(def.id, { def, flavors: new Map() });
        }
        const fMap = familyMaps.get(def.id).flavors;
        if (!fMap.has(hit.flavor)) {
          fMap.set(hit.flavor, { flavor: hit.flavor, variants: {} });
        }
        fMap.get(hit.flavor).variants[hit.size] = p;
        return;
      }
    }

    // 2. Regroupement des paires (S) / (STD) simples
    const sizeMatch = p.name.match(/^(.*?)\s*\((S|STD)\)$/i);
    if (sizeMatch) {
      const baseName = sizeMatch[1].trim();
      const size = sizeMatch[2].toUpperCase();
      const key = `${p.category}::${baseName.toLowerCase()}`;
      if (!dualGroups.has(key)) {
        dualGroups.set(key, { baseName, category: p.category, variants: {} });
      }
      dualGroups.get(key).variants[size] = p;
      return;
    }

    // 3. Produits à déclinaisons entre parenthèses (ex: MUFFIN (CHOCOLAT, ...))
    const parsedVar = parseVariantProduct(p);
    if (parsedVar) {
      tiles.push({
        type: 'variants',
        product: p,
        baseName: parsedVar.baseName,
        variants: parsedVar.variants
      });
      return;
    }

    tiles.push({ type: 'single', product: p });
  });

  familyMaps.forEach(({ def, flavors }) => {
    const sortedFlavors = Array.from(flavors.values()).sort((a, b) => {
      if (a.flavor === 'CLASSIQUE') return -1;
      if (b.flavor === 'CLASSIQUE') return 1;
      return a.flavor.localeCompare(b.flavor, 'fr', { sensitivity: 'base' });
    });
    tiles.push({
      type: 'group',
      groupId: def.id,
      baseName: def.title,
      category: def.category,
      flavors: sortedFlavors
    });
  });

  dualGroups.forEach(g => {
    if (g.variants.S && g.variants.STD) {
      tiles.push({ type: 'dual', baseName: g.baseName, S: g.variants.S, STD: g.variants.STD });
    } else {
      tiles.push({ type: 'single', product: g.variants.S || g.variants.STD });
    }
  });

  return tiles.sort((a, b) => {
    const nameA = a.type === 'single' ? a.product.name : a.baseName;
    const nameB = b.type === 'single' ? b.product.name : b.baseName;
    return nameA.localeCompare(nameB, 'fr', { sensitivity: 'base' });
  });
}

function openGroupModal(groupTile, initialSize = 'STD') {
  const hasS = groupTile.flavors.some(f => f.variants.S);
  const hasSTD = groupTile.flavors.some(f => f.variants.STD);
  let selectedSize = (initialSize === 'S' && hasS) || !hasSTD ? 'S' : 'STD';

  const existing = $('variantBackdrop');
  if (existing) existing.remove();

  const backdrop = document.createElement('div');
  backdrop.id = 'variantBackdrop';
  backdrop.className = 'variant-backdrop';

  const renderModal = () => {
    const availableFlavors = groupTile.flavors.filter(f => f.variants[selectedSize]);

    backdrop.innerHTML = `
      <div class="variant-modal" role="dialog" aria-modal="true">
        <div class="eyebrow" style="margin-bottom:4px">${escapeHtml(displayName(groupTile.category))}</div>
        <h2 style="margin:0">${escapeHtml(displayName(groupTile.baseName))} — ${sizeLabel(selectedSize)}</h2>

        <div class="modal-size-tabs">
          <button type="button" class="modal-size-tab ${selectedSize === 'S' ? 'active' : ''}" data-modal-size="S" ${hasS ? '' : 'disabled'}>Petit</button>
          <button type="button" class="modal-size-tab ${selectedSize === 'STD' ? 'active' : ''}" data-modal-size="STD" ${hasSTD ? '' : 'disabled'}>Standard</button>
        </div>

        <div class="variant-list" style="max-height:52vh;overflow-y:auto">
          ${availableFlavors.map(f => {
            const prod = f.variants[selectedSize];
            const count = state.cart[prod.id] || 0;
            return `
              <button type="button" class="variant-choice" data-pick-prod="${escapeHtml(prod.id)}">
                <span>${escapeHtml(displayName(f.flavor))}</span>
                <span class="variant-plus">${count > 0 ? `+1 (${count} au panier)` : `+ ${sizeLabel(selectedSize)}`}</span>
              </button>
            `;
          }).join('')}
        </div>

        <button type="button" class="btn btn-secondary btn-block" id="closeVariantModal">Fermer</button>
      </div>
    `;

    backdrop.querySelectorAll('[data-modal-size]').forEach(btn => {
      btn.onclick = () => {
        selectedSize = btn.dataset.modalSize;
        renderModal();
      };
    });

    backdrop.querySelectorAll('[data-pick-prod]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.pickProd;
        state.cart[id] = Math.min(99, (state.cart[id] || 0) + 1);
        backdrop.remove();
        catalogView();
      };
    });

    $('closeVariantModal').onclick = () => backdrop.remove();
  };

  backdrop.onclick = e => {
    if (e.target === backdrop) backdrop.remove();
  };

  document.body.appendChild(backdrop);
  renderModal();
}

function catalogView() {
  const activeFamObj = PRODUCT_FAMILIES.find(f => f.id === state.category) || PRODUCT_FAMILIES[0];
  const activeSubId = activeFamObj.subs.some(s => s.id === state.subFilter) ? state.subFilter : 'all';
  const activeSubObj = activeFamObj.subs.find(s => s.id === activeSubId) || activeFamObj.subs[0];

  const query = state.search.trim().toLowerCase();
  const filteredProducts = state.products.filter(p => {
    if (query) {
      return p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
    }
    if (getProductFamilyId(p) !== activeFamObj.id) return false;
    return activeSubObj.test ? activeSubObj.test(p) : true;
  });

  const displayTiles = buildDisplayTiles(filteredProducts);
  const items = cartItems();
  const totalCart = items.reduce((sum, x) => sum + x.quantity, 0);

  $('view').innerHTML = `
    <div class="eyebrow">Catalogue</div>
    <h1>Compose ton panier</h1>

    <div class="kiosk-layout">
      <div>
        <div class="family-grid">
          ${PRODUCT_FAMILIES.map(f => `
            <button type="button" class="family-btn ${!query && activeFamObj.id === f.id ? 'active' : ''}" data-family="${f.id}">
              <span class="family-icon">${f.icon}</span>
              <span class="family-label">${f.label}</span>
              <span class="family-count">${state.products.filter(p => getProductFamilyId(p) === f.id).length} produits</span>
            </button>
          `).join('')}
        </div>

        ${!query && activeFamObj.subs.length > 1 ? `
          <div class="subfilter-bar">
            ${activeFamObj.subs.map(s => `
              <button type="button" class="sub-chip ${activeSubObj.id === s.id ? 'active' : ''}" data-sub="${s.id}">${s.label}</button>
            `).join('')}
          </div>
        ` : ''}

        <div class="search" style="margin:0 0 12px">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          <input id="productSearch" placeholder="Rechercher parmi les ${state.products.length} produits…" value="${escapeHtml(state.search)}">
        </div>

        <div class="compact-grid">
          ${displayTiles.length ? displayTiles.map(tile => {
            if (tile.type === 'group') {
              const picked = [];
              let hasS = false;
              let hasSTD = false;

              tile.flavors.forEach(f => {
                if (f.variants.S) hasS = true;
                if (f.variants.STD) hasSTD = true;
                ['S', 'STD'].forEach(sz => {
                  const prod = f.variants[sz];
                  const q = prod ? (state.cart[prod.id] || 0) : 0;
                  if (q > 0) picked.push(`${q}× ${displayName(f.flavor)} (${sizeLabel(sz)})`);
                });
              });

              const sizeText = hasS && hasSTD ? 'Petit / Standard' : (hasS ? 'Petit' : 'Standard');

              return `
                <article class="compact-tile dual-tile ${picked.length ? 'in-cart' : ''}">
                  <div>
                    <div class="compact-name">${escapeHtml(displayName(tile.baseName))}</div>
                    ${picked.length
                      ? `<div class="variant-hint has-items">${picked.map(escapeHtml).join(' · ')}</div>`
                      : `<div class="variant-hint">${tile.flavors.length} goûts · ${sizeText}</div>`
                    }
                  </div>
                  <div class="size-row">
                    ${hasS ? `
                      <div class="size-slot">
                        <button type="button" class="btn-compact-add" data-open-group="${escapeHtml(tile.groupId)}" data-size="S">+ Petit</button>
                      </div>
                    ` : ''}
                    ${hasSTD ? `
                      <div class="size-slot">
                        <button type="button" class="btn-compact-add" data-open-group="${escapeHtml(tile.groupId)}" data-size="STD">+ Standard</button>
                      </div>
                    ` : ''}
                  </div>
                </article>
              `;
            }

            if (tile.type === 'dual') {
              const inCart = (state.cart[tile.S.id] || 0) + (state.cart[tile.STD.id] || 0) > 0;
              return `
                <article class="compact-tile dual-tile ${inCart ? 'in-cart' : ''}">
                  <div class="compact-name">${escapeHtml(displayName(tile.baseName))}</div>
                  <div class="size-row">
                    <div class="size-slot">${renderSizeControl(tile.S, 'Petit')}</div>
                    <div class="size-slot">${renderSizeControl(tile.STD, 'Standard')}</div>
                  </div>
                </article>
              `;
            }

            if (tile.type === 'variants') {
              const p = tile.product;
              const picked = tile.variants
                .map(v => ({ name: v, qty: state.cart[`${p.id}::${v}`] || 0 }))
                .filter(x => x.qty > 0);

              return `
                <article class="compact-tile ${picked.length ? 'in-cart' : ''}">
                  <div style="min-width:0">
                    <div class="compact-name">${escapeHtml(displayName(tile.baseName))}</div>
                    ${picked.length
                      ? `<div class="variant-hint has-items">${picked.map(x => `${x.qty}× ${escapeHtml(x.name)}`).join(' · ')}</div>`
                      : `<div class="variant-hint">${tile.variants.length} types disponibles</div>`
                    }
                  </div>
                  <button type="button" class="btn-compact-add" data-open-variants="${escapeHtml(p.id)}">+ Ajouter</button>
                </article>
              `;
            }

            const p = tile.product;
            const q = state.cart[p.id] || 0;
            return `
              <article class="compact-tile ${q > 0 ? 'in-cart' : ''}">
                <div class="compact-name">${escapeHtml(displayName(p.name))}</div>
                ${q > 0 ? `
                  <div class="compact-stepper">
                    <button type="button" data-minus="${escapeHtml(p.id)}" aria-label="Retirer">−</button>
                    <strong>${q}</strong>
                    <button type="button" data-plus="${escapeHtml(p.id)}" aria-label="Ajouter">+</button>
                  </div>
                ` : `
                  <button type="button" class="btn-compact-add" data-plus="${escapeHtml(p.id)}">+ Ajouter</button>
                `}
              </article>
            `;
          }).join('') : '<div class="card empty" style="grid-column:1/-1">Aucun produit trouvé.</div>'}
        </div>
      </div>

      <aside class="card kiosk-cart-sticky">
        <div class="row-between" style="margin-bottom:10px">
          <h2 style="margin:0">Mon panier</h2>
          <span class="badge">${totalCart} article${totalCart > 1 ? 's' : ''}</span>
        </div>

        ${items.length ? items.map(x => `
          <div class="cart-line">
            <div style="min-width:0">
              <strong style="display:block;font-size:13px">${escapeHtml(displayName(x.product.name))}</strong>
              <span class="muted small">${escapeHtml(displayName(x.product.category))}</span>
            </div>
            <div class="qty-control">
              <button type="button" data-minus="${escapeHtml(x.id)}">−</button>
              <strong>${x.quantity}</strong>
              <button type="button" data-plus="${escapeHtml(x.id)}">+</button>
            </div>
          </div>
        `).join('') : '<div class="empty" style="padding:20px 10px">Sélectionne tes produits à gauche.</div>'}

        <div style="margin-top:14px">
          <button type="button" class="btn btn-primary btn-block" id="confirmOrder" ${items.length ? '' : 'disabled'}>
            Confirmer ma déclaration
          </button>
        </div>
      </aside>
    </div>

    <div class="mobile-cart-bar" style="position:sticky;bottom:78px;margin-top:16px">
      <button type="button" class="btn btn-primary btn-block" id="viewCart">Voir mon panier (${totalCart}) →</button>
    </div>
  `;

  document.querySelectorAll('[data-family]').forEach(b => {
    b.onclick = () => {
      state.category = b.dataset.family;
      state.subFilter = 'all';
      state.search = '';
      catalogView();
    };
  });

  document.querySelectorAll('[data-sub]').forEach(b => {
    b.onclick = () => {
      state.subFilter = b.dataset.sub;
      catalogView();
    };
  });

  $('productSearch').oninput = e => {
    state.search = e.target.value;
    catalogView();
    const i = $('productSearch');
    i.focus();
    i.setSelectionRange(i.value.length, i.value.length);
  };

  document.querySelectorAll('[data-open-group]').forEach(b => {
    b.onclick = () => {
      const tile = displayTiles.find(t => t.type === 'group' && t.groupId === b.dataset.openGroup);
      if (tile) openGroupModal(tile, b.dataset.size);
    };
  });

  document.querySelectorAll('[data-open-variants]').forEach(b => {
    b.onclick = () => openVariantModal(b.dataset.openVariants);
  });

  document.querySelectorAll('[data-plus]').forEach(b => b.onclick = () => changeQty(b.dataset.plus, 1));
  document.querySelectorAll('[data-minus]').forEach(b => b.onclick = () => changeQty(b.dataset.minus, -1));
  if ($('confirmOrder')) $('confirmOrder').onclick = () => confirmOrder();
  if ($('viewCart')) $('viewCart').onclick = () => { state.route = 'cart'; render(); };
}

function parseVariantProduct(p) {
  const match = String(p.name || '').match(/^(.*?)\s*\(([^()]+)\)$/);
  if (!match) return null;
  const baseName = match[1].trim();
  const inside = match[2].trim();
  if (!inside.includes(',')) return null;
  const variants = inside.split(',').map(v => v.trim()).filter(Boolean);
  return variants.length > 1 ? { baseName, variants } : null;
}

function cartItems() {
  return Object.entries(state.cart)
    .filter(([, q]) => q > 0)
    .map(([cartKey, quantity]) => {
      const sepIdx = cartKey.indexOf('::');
      const prodId = sepIdx !== -1 ? cartKey.slice(0, sepIdx) : cartKey;
      const variant = sepIdx !== -1 ? cartKey.slice(sepIdx + 2) : '';
      const base = state.products.find(p => String(p.id) === String(prodId));
      if (!base) return null;

      const parsed = variant ? parseVariantProduct(base) : null;
      const shownName = variant
        ? `${parsed ? parsed.baseName : base.name} — ${variant}`
        : base.name;

      return {
        id: cartKey,
        productId: base.id,
        product: { ...base, name: displayName(shownName), category: displayName(base.category) },
        quantity
      };
    })
    .filter(Boolean);
}

function changeQty(cartKey, delta) {
  const next = (state.cart[cartKey] || 0) + delta;
  if (next <= 0) {
    delete state.cart[cartKey];
  } else {
    state.cart[cartKey] = Math.min(99, next);
  }
  render();
}


function cartView() {
  const items = cartItems();
  const total = items.reduce((a, x) => a + x.quantity, 0);
  $('view').innerHTML = `
    <div class="eyebrow">Récapitulatif</div>
    <h1>Mon panier</h1>
    <p class="muted">Vérifie les quantités avant de confirmer.</p>
    <section class="card">${items.length ? items.map(x => `
      <div class="cart-line">
        <div><strong>${escapeHtml(x.product.name)}</strong><div class="muted small">${escapeHtml(x.product.category)}</div></div>
        <div class="qty-control"><button data-minus="${x.id}">−</button><strong>${x.quantity}</strong><button data-plus="${x.id}">+</button></div>
      </div>`).join('') : '<div class="empty">Ton panier est vide.<br>Ajoute des produits depuis le catalogue.</div>'}
    </section>
    <div class="card row-between"><strong>Total des articles</strong><strong>${total}</strong></div>
    <button class="btn btn-secondary btn-block" id="backCatalog">＋ Ajouter des produits</button>
    <div style="height:10px"></div>
    <button class="btn btn-primary btn-block" id="confirmOrder" ${items.length ? '' : 'disabled'}>Confirmer ma déclaration</button>
  `;
  document.querySelectorAll('[data-plus]').forEach(b => b.onclick = () => changeQty(b.dataset.plus, 1));
  document.querySelectorAll('[data-minus]').forEach(b => b.onclick = () => changeQty(b.dataset.minus, -1));
  $('backCatalog').onclick = () => { state.route = 'catalog'; render(); };
  $('confirmOrder').onclick = () => confirmOrder();
}

async function confirmOrder() {
  const items = cartItems();
  if (!items.length) return;

  const btn = $('confirmOrder');
  if (btn) btn.disabled = true;

  try {
    await call('submitDeclaration', state.token, items.map(x => ({ id: x.id, quantity: x.quantity })));
    state.cart = {};
    toast('Déclaration enregistrée !');
    state.route = 'history';
    await historyLoad();
    render();
  } catch (err) {
    toast(err.message);
    if (btn) btn.disabled = false;
  }
}

async function historyLoad() {
  state.history = await call('getMyHistory', state.token);
}

async function historyView() {
  $('view').innerHTML = '<div class="loading"><div class="spinner"></div><p>Chargement de ton historique…</p></div>';
  try {
    await historyLoad();
    $('view').innerHTML = `
      <div class="eyebrow">Mes déclarations</div>
      <h1>Historique</h1>
      <p class="muted">Retrouve tes consommations enregistrées.</p>
      ${state.history.length ? state.history.map(d => `
        <section class="card">
          <div class="row-between"><strong>${moneyDate(d.date)}</strong><span class="badge">Validée</span></div>
          <ul>${d.items.map(i => `<li>${escapeHtml(i.name)} × ${i.quantity}</li>`).join('')}</ul>
        </section>`).join('') : `<section class="card empty-state"><div class="empty-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></div><h3>Aucune déclaration pour le moment</h3><p class="muted">Tes paniers confirmés apparaîtront ici.</p><button class="btn btn-primary" id="emptyCatalog">Déclarer un panier</button></section>`}
    `;
    if ($('emptyCatalog')) $('emptyCatalog').onclick = () => { state.route = 'catalog'; render(); };
  } catch (e) {
    toast(e.message);
  }
}

function profileView() {
  const isAdmin = state.user.role === 'ADMIN';
  $('view').innerHTML = `
    <div class="eyebrow">Mon compte</div>
    <h1>Profil</h1>
    <section class="card">
      <div class="profile-head">
        <div class="avatar big">${escapeHtml(initials(state.user.name))}</div>
        <div><h2 style="margin:0">${escapeHtml(state.user.name)}</h2><span class="role-pill">${isAdmin ? 'ADMINISTRATEUR' : 'SALARIÉ'}</span></div>
      </div>
    </section>
    ${isAdmin ? `
    <section class="card">
      <h2>Modifier mon PIN</h2>
      <div class="field"><label>Ancien PIN</label><input id="oldPin" type="password" inputmode="numeric" maxlength="6"></div>
      <div class="field"><label>Nouveau PIN (6 chiffres)</label><input id="newPin" type="password" inputmode="numeric" maxlength="6"></div>
      <p class="help">6 chiffres. Ton nouveau PIN servira à te connecter sur la borne.</p>
      <button class="btn btn-primary btn-block" id="changePin" disabled>Changer le code PIN</button>
    </section>` : ''}
    <button class="btn btn-danger btn-block" id="logout">Se déconnecter</button>
  `;
  if (isAdmin) {
    const syncPinBtn = () => { $('changePin').disabled = !($('oldPin').value.length && $('newPin').value.length === 6); };
    $('oldPin').oninput = syncPinBtn;
    $('newPin').oninput = syncPinBtn;
    $('changePin').onclick = async () => {
      try {
        await call('changeMyPin', state.token, $('oldPin').value, $('newPin').value);
        toast('PIN mis à jour.');
        $('oldPin').value = '';
        $('newPin').value = '';
        syncPinBtn();
      } catch (e) {
        toast(e.message);
      }
    };
  }
  $('logout').onclick = async () => {
    await call('logout', state.token);
    sessionStorage.removeItem('pp_token');
    state.token = '';
    state.user = null;
    state.cart = {};
    renderLogin();
  };
}
async function adminView() {
  if (state.user.role !== 'ADMIN') {
    state.route = 'home';
    return render();
  }
  $('view').innerHTML = `
    <div class="eyebrow">Espace sécurisé</div>
    <h1>Administration</h1>
    <p class="muted">Pilotage des déclarations et gestion de Panier+.</p>
    <div class="admin-tabs">${[['dashboard', 'Vue d’ensemble', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>'], ['employees', 'Salariés', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'], ['products', 'Produits', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>'], ['declarations', 'Déclarations', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h6"/></svg>']].map(x => `<button class="admin-tab ${state.adminTab === x[0] ? 'active' : ''}" data-admin="${x[0]}">${x[2]}<span>${x[1]}</span></button>`).join('')}</div>
    <div id="adminContent"><div class="loading"><div class="spinner"></div></div></div>
  `;
  document.querySelectorAll('[data-admin]').forEach(b => b.onclick = () => { state.adminTab = b.dataset.admin; adminView(); });

  try {
    if (state.adminTab === 'dashboard') {
      const s = await call('adminGetStats', state.token);
      $('adminContent').innerHTML = `
        <div class="grid stats-grid">
          <div class="card"><div class="stat">${s.activeEmployees}</div><div class="stat-label">salariés actifs</div></div>
          <div class="card"><div class="stat">${s.declarations}</div><div class="stat-label">déclarations totales</div></div>
          <div class="card"><div class="stat">${s.activeProducts}</div><div class="stat-label">produits actifs</div></div>
          <div class="card"><div class="stat">${s.today}</div><div class="stat-label">déclarations aujourd’hui</div></div>
        </div>
        <p class="muted small">L’export Excel se fait depuis l’onglet Déclarations.</p>
      `;
    }

    if (state.adminTab === 'employees') {
      const a = await call('adminListEmployees', state.token);
      $('adminContent').innerHTML = `
        <section class="card">
          <h2>Ajouter un salarié</h2>
          <div class="grid">
            <div class="field"><label for="newEmpFirst">Prénom</label><input id="newEmpFirst" placeholder="Ex. Marie"></div>
            <div class="field"><label for="newEmpLast">Nom</label><input id="newEmpLast" placeholder="Ex. Dupont"></div>
          </div>
          <div class="field"><label for="newEmpPin">Code PIN</label><input id="newEmpPin" type="password" autocomplete="new-password" placeholder="••••••" maxlength="6" inputmode="numeric"><p class="help">6 chiffres, propre à chaque salarié. Il servira à se connecter sur la borne.</p></div>
          <button class="btn btn-primary btn-block" id="addEmployee" disabled>Créer le compte</button>
        </section>
        <section class="card">
          <div class="row-between"><h2>Comptes existants</h2><span class="count-pill">${a.length} salarié${a.length > 1 ? 's' : ''}</span></div>
          <div class="search" style="margin:0 0 8px">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
            <input id="empSearch" placeholder="Rechercher un salarié…" value="${escapeHtml(state.empSearch || '')}">
          </div>
          <div id="empList"></div>
        </section>
      `;
      const syncEmpBtn = () => { $('addEmployee').disabled = !($('newEmpFirst').value.trim() && $('newEmpLast').value.trim() && $('newEmpPin').value.length === 6); };
      ['newEmpFirst', 'newEmpLast', 'newEmpPin'].forEach(id => { $(id).oninput = syncEmpBtn; });
      $('addEmployee').onclick = async () => {
        try {
          await call('adminSaveEmployee', state.token, {
            nom: $('newEmpLast').value,
            prenom: $('newEmpFirst').value,
            pin: $('newEmpPin').value
          });
          toast('Compte créé.');
          adminView();
        } catch (e) {
          toast(e.message);
        }
      };
      const renderEmpList = (q = '') => {
        const rows = a.filter(e => e.nomComplet.toLowerCase().includes(q.trim().toLowerCase()));
        $('empList').innerHTML = rows.length ? rows.map(e => `
          <div class="admin-row">
            <div class="avatar">${escapeHtml(initials(e.nomComplet))}</div>
            <div class="grow"><div class="admin-row-name">${escapeHtml(e.nomComplet)}</div><span class="tag-pill">${e.role === 'ADMIN' ? 'ADMIN' : 'SALARIÉ'}</span></div>
            <span class="small muted"><span class="status-dot ${e.actif ? '' : 'off'}"></span>${e.actif ? 'Actif' : 'Inactif'}</span>
            <button class="chip ${e.actif ? 'chip-danger' : ''}" data-toggle="${escapeHtml(e.id)}" data-active="${!e.actif}">${e.actif ? 'Désactiver' : 'Activer'}</button>
          </div>`).join('') : '<div class="empty">Aucun salarié ne correspond à la recherche.</div>';
        document.querySelectorAll('[data-toggle]').forEach(b => b.onclick = async () => {
          try {
            await call('adminSetEmployeeActive', state.token, b.dataset.toggle, b.dataset.active === 'true');
            adminView();
          } catch (e) {
            toast(e.message);
          }
        });
      };
      renderEmpList(state.empSearch || '');
      $('empSearch').oninput = e => { state.empSearch = e.target.value; renderEmpList(e.target.value); };
    }

    if (state.adminTab === 'products') {
      const a = await call('adminListProducts', state.token);
      const categoryOptions = PRODUCT_FAMILIES.map(f => `
        <optgroup label="${escapeHtml(f.label)}">
          ${f.cats.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
        </optgroup>
      `).join('');

      $('adminContent').innerHTML = `
        <section class="card">
          <div class="row-between" style="margin-bottom:14px">
            <div>
              <h2 id="prodFormTitle" style="margin:0">Ajouter un produit</h2>
              <p class="muted small" style="margin:2px 0 0">Les produits sont classés automatiquement par ordre alphabétique.</p>
            </div>
            <span id="prodEditBadge" class="badge hidden">Mode édition</span>
          </div>

          <input type="hidden" id="prodId">

          <div class="admin-prod-form">
            <div class="field">
              <label for="prodName">Nom du produit</label>
              <input id="prodName" placeholder="Ex. Cookie Caramel">
            </div>
            <div class="field">
              <label for="prodCat">Catégorie</label>
              <select id="prodCat">
                <option value="">— Choisir une catégorie —</option>
                ${categoryOptions}
              </select>
            </div>
          </div>

          <div class="admin-prod-actions">
            <button type="button" class="btn btn-primary" id="saveProduct" disabled>Enregistrer le produit</button>
            <button type="button" class="btn btn-secondary hidden" id="cancelEditProd">Annuler</button>
          </div>
        </section>

        <section class="card">
          <div class="admin-list-header">
            <h2>Catalogue (${a.length})</h2>
            <input id="adminProdSearch" class="admin-mini-search" placeholder="Filtrer un produit ou une catégorie…" value="${escapeHtml(state.adminProdSearch || '')}">
          </div>
          <div id="adminProdList"></div>
        </section>
      `;

      const renderAdminProdList = (filterText = '') => {
        const q = filterText.trim().toLowerCase();
        const filtered = q
          ? a.filter(p => p.NomProduit.toLowerCase().includes(q) || p.Categorie.toLowerCase().includes(q))
          : a;

        const groups = {};
        filtered.forEach(p => { (groups[p.Categorie] = groups[p.Categorie] || []).push(p); });
        $('adminProdList').innerHTML = filtered.length
          ? Object.keys(groups).sort((x, y) => x.localeCompare(y, 'fr')).map(cat => `
              <div class="group-head"><h3>${escapeHtml(displayName(cat))}</h3><span class="count-pill">${groups[cat].length}</span></div>
              ${groups[cat].map(p => {
              const active = boolClient(p.Actif);
              return `
                <div class="prod-admin-row ${active ? '' : 'is-inactive'}">
                  <div style="min-width:0">
                    <strong style="display:block;font-size:15px">${escapeHtml(p.NomProduit)}</strong>
                    <div class="prod-admin-meta">
                      <span class="cat-pill">${escapeHtml(p.Categorie)}</span>
                      <span class="small muted"><span class="status-dot ${active ? '' : 'off'}"></span>${active ? 'Actif' : 'Masqué'}</span>
                    </div>
                  </div>
                  <div class="prod-row-actions">
                    <button type="button" class="chip" data-editprod="${escapeHtml(p.IDProduit)}">Modifier</button>
                    <button type="button" class="chip ${active ? 'chip-danger' : ''}" data-toggleprod="${escapeHtml(p.IDProduit)}" data-active="${!active}">
                      ${active ? 'Masquer' : 'Afficher'}
                    </button>
                  </div>
                </div>
              `;
              }).join('')}`).join('')
          : '<div class="empty">Aucun produit ne correspond à la recherche.</div>';

        document.querySelectorAll('[data-editprod]').forEach(b => b.onclick = () => {
          const p = a.find(x => String(x.IDProduit) === b.dataset.editprod);
          $('prodId').value = p.IDProduit;
          $('prodName').value = p.NomProduit;
          $('prodCat').value = p.Categorie;
          $('prodFormTitle').textContent = 'Modifier le produit';
          $('prodEditBadge').classList.remove('hidden');
          $('cancelEditProd').classList.remove('hidden');
          syncProdBtn();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        document.querySelectorAll('[data-toggleprod]').forEach(b => b.onclick = async () => {
          try {
            await call('adminSetProductActive', state.token, b.dataset.toggleprod, b.dataset.active === 'true');
            await loadProducts();
            adminView();
          } catch (e) {
            toast(e.message);
          }
        });
      };

      const syncProdBtn = () => { $('saveProduct').disabled = !($('prodName').value.trim() && $('prodCat').value); };
      $('prodName').oninput = syncProdBtn;
      $('prodCat').onchange = syncProdBtn;
      renderAdminProdList();

      renderAdminProdList(state.adminProdSearch || '');
      $('adminProdSearch').oninput = e => { state.adminProdSearch = e.target.value; renderAdminProdList(e.target.value); };

      $('cancelEditProd').onclick = () => {
        $('prodId').value = '';
        $('prodName').value = '';
        $('prodCat').value = '';
        $('prodFormTitle').textContent = 'Ajouter un produit';
        $('prodEditBadge').classList.add('hidden');
        $('cancelEditProd').classList.add('hidden');
        syncProdBtn();
      };

      $('saveProduct').onclick = async () => {
        try {
          await call('adminSaveProduct', state.token, {
            id: $('prodId').value,
            name: $('prodName').value,
            category: $('prodCat').value
          });
          await loadProducts();
          toast('Produit enregistré.');
          adminView();
        } catch (e) {
          toast(e.message);
        }
      };
    }

    if (state.adminTab === 'declarations') {
      const a = await call('adminGetDeclarations', state.token, 200);
      const employees = [...new Set(a.map(d => d.employee))].sort((x, y) => x.localeCompare(y, 'fr'));
      $('adminContent').innerHTML = `
        <section class="card">
          <h2>Dernières déclarations</h2>
          <div class="decl-filters">
            <div><label class="f" for="declSearch">Rechercher</label><input class="field-input" id="declSearch" placeholder="Produit, salarié…"></div>
            <div><label class="f" for="declEmp">Salarié</label><select class="field-input" id="declEmp"><option value="">Tous les salariés</option>${employees.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('')}</select></div>
            <div><label class="f" for="declPeriod">Période</label><select class="field-input" id="declPeriod"><option value="">Tout</option><option value="today">Aujourd’hui</option><option value="week">Cette semaine</option><option value="month">Ce mois-ci</option></select></div>
          </div>
          <div id="declList"></div>
        </section>
        <button class="btn btn-secondary btn-block" id="exportCsv" ${a.length ? '' : 'disabled'}>Exporter en Excel</button>
        <section class="card" style="margin-top:14px">
          <h2>Envoyer l’export par email</h2>
          <div class="field">
            <label for="exportEmail">Adresse email du destinataire</label>
            <input id="exportEmail" type="email" inputmode="email" autocomplete="email" placeholder="Ex. prenom.nom@entreprise.fr" value="${escapeHtml(localStorage.getItem('pp_export_email') || '')}">
            <p class="help" id="exportEmailHelp">L’export (avec les filtres en cours) partira en pièce jointe via ton application mail.</p>
          </div>
          <button class="btn btn-primary btn-block" id="sendExportEmail" disabled>Envoyer l’export par email</button>
        </section>
        ${a.length ? `
          <div style="height:10px"></div>
          <button class="btn btn-danger btn-block" id="clearHistory">Supprimer tout l’historique</button>
        ` : ''}
      `;
      const declFiltered = () => {
        const q = $('declSearch').value.trim().toLowerCase();
        const emp = $('declEmp').value;
        const period = $('declPeriod').value;
        const now = new Date();
        return a.filter(d => {
          if (emp && d.employee !== emp) return false;
          if (q && !(d.employee.toLowerCase().includes(q) || d.items.some(i => i.name.toLowerCase().includes(q)))) return false;
          if (period) {
            const dt = new Date(d.date);
            if (period === 'today' && dt.toDateString() !== now.toDateString()) return false;
            if (period === 'week' && (now - dt) > 7 * 24 * 3600 * 1000) return false;
            if (period === 'month' && (dt.getMonth() !== now.getMonth() || dt.getFullYear() !== now.getFullYear())) return false;
          }
          return true;
        });
      };
      const renderDeclList = () => {
        const rows = declFiltered();
        $('declList').innerHTML = rows.length ? rows.map(d => `<div class="admin-row"><div class="avatar">${escapeHtml(initials(d.employee))}</div><div class="grow"><div class="admin-row-name">${escapeHtml(d.employee)}</div><div class="small muted">${moneyDate(d.date)} · ${d.items.map(i => `${escapeHtml(displayName(i.name))} × ${i.quantity}`).join(' · ')}</div></div><span class="count-pill">${d.items.reduce((sum, i) => sum + i.quantity, 0)} article${d.items.reduce((sum, i) => sum + i.quantity, 0) > 1 ? 's' : ''}</span></div>`).join('')
          : `<div class="empty-state"><div class="empty-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h6"/></svg></div><h3>Aucune déclaration</h3><p class="muted">${a.length ? 'Aucun résultat avec ces filtres.' : 'Les paniers confirmés par les salariés apparaîtront ici.'}</p></div>`;
        $('exportCsv').disabled = !rows.length;
        if ($('sendExportEmail')) {
          const v = $('exportEmail').value.trim();
          $('sendExportEmail').disabled = !(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && rows.length);
        }
      };
      renderDeclList();
      ['declSearch', 'declEmp', 'declPeriod'].forEach(id => { $(id).oninput = renderDeclList; $(id).onchange = renderDeclList; });
      const buildCsv = rows => {
        const lines = [['Salarié', 'Date', 'Produit', 'Quantité']];
        rows.forEach(d => d.items.forEach(i => lines.push([d.employee, moneyDate(d.date), i.name, i.quantity])));
        return '\uFEFF' + lines.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\r\n');
      };
      $('exportCsv').onclick = () => {
        const rows = declFiltered();
        const hasFilter = $('declSearch').value.trim() || $('declEmp').value || $('declPeriod').value;
        if (!hasFilter) return exportCsv();
        const link = document.createElement('a');
        link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(buildCsv(rows));
        link.download = 'panier-plus-export-filtre.csv';
        link.click();
      };
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      const syncEmailBtn = () => {
        const v = $('exportEmail').value.trim();
        const ok = emailRe.test(v);
        $('sendExportEmail').disabled = !(ok && declFiltered().length);
        $('exportEmailHelp').textContent = !v
          ? 'L’export (avec les filtres en cours) partira en pièce jointe via ton application mail.'
          : (ok ? 'Adresse valide. L’export partira en pièce jointe via ton application mail.' : 'Cette adresse email ne semble pas valide.');
        $('exportEmailHelp').style.color = v && !ok ? '#b03a2e' : '';
      };
      $('exportEmail').oninput = syncEmailBtn;
      syncEmailBtn();
      $('sendExportEmail').onclick = async () => {
        const email = $('exportEmail').value.trim();
        if (!emailRe.test(email)) { toast('Adresse email invalide.'); return; }
        const rows = declFiltered();
        if (!rows.length) { toast('Aucune déclaration à exporter.'); return; }
        localStorage.setItem('pp_export_email', email);
        const csv = buildCsv(rows);
        const file = new File([csv], 'panier-plus-export.csv', { type: 'text/csv' });
        const subject = 'Export Panier+ — déclarations';
        const body = `Bonjour,\n\nVoici l’export des déclarations Panier+ (${rows.length} déclaration${rows.length > 1 ? 's' : ''}), en pièce jointe.\n\n— Panier+`;
        try {
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: subject, text: `${body}\n\nDestinataire : ${email}` });
            toast('Export prêt à envoyer à ' + email + '.');
            return;
          }
        } catch (e) {
          if (e && e.name === 'AbortError') return;
        }
        const link = document.createElement('a');
        link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
        link.download = 'panier-plus-export.csv';
        link.click();
        window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body + '\n\nLe fichier panier-plus-export.csv vient d’être téléchargé : joins-le à ce mail avant l’envoi.')}`;
        toast('Mail ouvert pour ' + email + ' : joins le fichier téléchargé.');
      };

      if ($('clearHistory')) {
        let confirmStep = false;
        $('clearHistory').onclick = async () => {
          if (!confirmStep) {
            confirmStep = true;
            $('clearHistory').textContent = 'Cliquer à nouveau pour confirmer la suppression';
            setTimeout(() => {
              if ($('clearHistory')) {
                confirmStep = false;
                $('clearHistory').textContent = 'Supprimer tout l’historique';
              }
            }, 4000);
            return;
          }
          try {
            await call('adminClearDeclarations', state.token);
            toast('Historique supprimé.');
            adminView();
          } catch (e) {
            toast(e.message);
          }
        };
      }
    }
  } catch (e) {
    $('adminContent').innerHTML = `<div class="notice error">${escapeHtml(e.message)}</div>`;
  }
}

function boolClient(v) {
  return v === true || String(v).toLowerCase() === 'true';
}

async function exportCsv() {
  try {
    const b64 = await call('adminExportCsv', state.token);
    const a = document.createElement('a');
    a.href = 'data:text/csv;base64,' + b64;
    a.download = 'panier-plus-export.csv';
    a.click();
  } catch (e) {
    toast(e.message);
  }
}

boot();
