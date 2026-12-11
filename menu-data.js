/* =====================================================================
   ATHENA 2.0 FITNESS BAR — DATI DEL SITO
   =====================================================================
   Questo è l'UNICO file da toccare per aggiornare menu, orari e contatti.
   Non serve sapere programmare: basta modificare i testi tra virgolette.

   COME AGGIORNARE
   - Valori nutrizionali: ogni piatto ha il riquadro Kcal / Proteine /
                 Carboidrati / Grassi. Dove c'è null compare un trattino "—".
                 Esempio:  kcal: "160–190", porzione: "a fetta",
                           proteine: "18 g", carboidrati: "20 g", grassi: "5 g"
                 Quando c'è almeno un valore compare la dicitura
                 "valori indicativi dichiarati dal locale".
   - Prezzo:     prezzo: "4,50 €"      (oppure null = "Chiedi al banco")
   - Foto:       foto: "img/nome-file.jpg"  (metti il file nella cartella img/)
                 Usa foto ORIZZONTALI in proporzione 3:2 (es. 1200 x 800):
                 così tutte le schede restano identiche.
                 foto: null = segnaposto nero/giallo "Foto in arrivo"
   - Descrizione: tienila breve (massimo 2-3 righe).
   - Nascondere un piatto: aggiungi  nascosto: true
   - Nuovo piatto: copia un blocco { ... } e cambia i campi. L'id deve essere unico.

   FILTRI (campo "tags"), usa uno o più di:
     "post"     -> Post-workout
     "merenda"  -> Merenda / Energia
     "pranzo"   -> Pranzo / Asporto

   REGOLA D'ORO: niente dati inventati. Se un'informazione non è confermata
   dal gestore, lascia null.
   ===================================================================== */

window.ATHENA = {

  /* ------------------------------ CONTATTI ------------------------------ */
  contatti: {
    nome: "Athena 2.0 Fitness Bar",
    telefono: "+39 045 554 2716",
    telefonoLink: "tel:+390455542716",
    indirizzo: "Via Guaina, 1 — San Martino Buon Albergo (VR)",
    instagramBar: "https://www.instagram.com/athena_fitnessbar/",
    instagramBarNome: "@athena_fitnessbar",
    instagramPalestra: "https://www.instagram.com/athena2.0new/",
    instagramPalestraNome: "@athena2.0new",
    // WhatsApp NON confermato dal gestore: lasciare vuoto finché non lo è.
    // Non ancora collegato al sito: quando il gestore conferma il numero lo aggiungiamo.
    whatsapp: "",
  },

  /* ------------------------------- ORARI -------------------------------
     Giorni: 0 = domenica, 1 = lunedì ... 6 = sabato
     apre/chiude in formato "HH:MM". null = chiuso.
     Fonte: biografia Instagram. Domenica da confermare. */
  orari: {
    1: ["08:00", "20:00"],
    2: ["08:00", "20:00"],
    3: ["08:00", "20:00"],
    4: ["08:00", "20:00"],
    5: ["08:00", "20:00"],
    6: ["08:30", "19:00"],
    0: null,
  },
  orariTesto: [
    ["Lunedì – Venerdì", "8:00 – 20:00"],
    ["Sabato", "8:30 – 19:00"],
    ["Domenica", "Chiuso (salvo aperture straordinarie) — da confermare"],
  ],

  /* ----------------------------- CATEGORIE ----------------------------- */
  categorie: [
    { id: "shake",  titolo: "Shake, Smoothie & Caffè Proteico", sotto: "Frullati, smoothie e caffè con whey isolate" },
    { id: "dolci",  titolo: "Dolci & Merende Fit",              sotto: "Spuntini energetici, anche per prima dell'allenamento" },
    { id: "pasti",  titolo: "Pasti & Bowl",                     sotto: "Pranzo completo, anche d'asporto" },
    { id: "banco",  titolo: "Integratori, Snack & Bevande",     sotto: "Prodotti a banco" },
  ],

  /* ------------------------------- MENU -------------------------------- */
  menu: [

    /* ===== SHAKE, SMOOTHIE & CAFFÈ PROTEICO ===== */
    {
      id: "caffe-proteico",
      categoria: "shake",
      nome: "Caffè proteico",
      novita: true,
      descrizione: "Con whey isolate WHY Sport gusto caffè. Pochi grassi e zuccheri, lattosio molto ridotto: ideale post-workout.",
      tags: ["post"],
      foto: "img/caffe-proteico.jpg", // FOTO PROVVISORIA
      kcal: null, porzione: null, proteine: null, carboidrati: null, grassi: null,
      prezzo: null,
    },
    {
      id: "smoothie",
      categoria: "shake",
      nome: "Smoothie ai frutti rossi",
      descrizione: "Smoothie fresco, servito in bicchiere da asporto. Ingredienti da confermare.",
      tags: ["post", "merenda"],
      foto: "img/smoothie.jpg",
      kcal: null, porzione: null, proteine: null, carboidrati: null, grassi: null,
      prezzo: null,
    },

    /* ===== DOLCI & MERENDE FIT ===== */
    {
      id: "pancake",
      categoria: "dolci",
      nome: "Pancake",
      descrizione: "Con nocciole, semi di zucca, mirtilli rossi secchi e topping dorato.",
      tags: ["merenda", "post"],
      foto: "img/pancake.jpg",
      kcal: null, porzione: null, proteine: null, carboidrati: null, grassi: null,
      prezzo: null,
    },
    {
      id: "cheesecake",
      categoria: "dolci",
      nome: "Cheesecake fit ai frutti di bosco",
      descrizione: "La cheesecake in versione fit, coperta di frutti di bosco.",
      tags: ["merenda"],
      foto: "img/cheesecake.jpg", // FOTO PROVVISORIA
      kcal: "160–190", porzione: "a fetta", proteine: null, carboidrati: null, grassi: null,
      prezzo: null,
    },
    {
      id: "yogurt-bowl",
      categoria: "dolci",
      nome: "Yogurt bowl energetica",
      descrizione: "Yogurt con banana, frutti di bosco, cereali e topping ai frutti rossi.",
      tags: ["merenda", "post"],
      foto: "img/yogurt-bowl.jpg", // FOTO PROVVISORIA
      kcal: "180–210", porzione: "a porzione", proteine: null, carboidrati: null, grassi: null,
      prezzo: null,
    },
    {
      id: "bowl-cacao-noci",
      categoria: "dolci",
      nome: "Bowl fit cacao e noci",
      descrizione: "Bowl al cacao con banana e noci.",
      tags: ["merenda"],
      foto: "img/bowl-cacao-noci.jpg", // FOTO PROVVISORIA
      kcal: "230–250", porzione: "a porzione", proteine: null, carboidrati: null, grassi: null,
      prezzo: null,
    },

    /* ===== PASTI & BOWL ===== */
    {
      id: "bowl-riso",
      categoria: "pasti",
      nome: "Bowl di riso",
      descrizione: "Riso basmati, pollo marinato, verdure di stagione e glassa di soia.",
      tags: ["pranzo", "post"],
      asporto: true,
      foto: "img/bowl-riso.jpg",
      kcal: null, porzione: null, proteine: null, carboidrati: null, grassi: null,
      prezzo: null,
    },
    {
      id: "caesar-salad",
      categoria: "pasti",
      nome: "Caesar salad",
      descrizione: "Insalata, pollo marinato, pomodorini, scaglie di grana e salsa caesar.",
      tags: ["pranzo"],
      foto: "img/caesar.jpg",
      kcal: null, porzione: null, proteine: null, carboidrati: null, grassi: null,
      prezzo: null,
    },
    {
      id: "piadina-patatosa",
      categoria: "pasti",
      nome: "Piadina patatosa",
      descrizione: "Piadina con pollo marinato, patate bollite, insalata e salsa caesar.",
      tags: ["pranzo"],
      foto: "img/piadina.jpg",
      kcal: null, porzione: null, proteine: null, carboidrati: null, grassi: null,
      prezzo: null,
    },
    {
      id: "burrito",
      categoria: "pasti",
      nome: "Burrito proteici",
      descrizione: "Ingredienti e foto in arrivo.",
      tags: ["pranzo", "post"],
      foto: null,
      kcal: null, porzione: null, proteine: null, carboidrati: null, grassi: null,
      prezzo: null,
    },

    /* ===== INTEGRATORI, SNACK & BEVANDE (a banco) =====
       "etichetta: true" = al posto dei valori compare il rimando all'etichetta. */
    {
      id: "barrette",
      categoria: "banco",
      nome: "Barrette e snack proteici",
      descrizione: "Espositore a banco con barrette e snack Pronutrition.",
      tags: ["merenda", "post"],
      foto: null, etichetta: true,
      prezzo: null,
    },
    {
      id: "integratori",
      categoria: "banco",
      nome: "Proteine e integratori",
      descrizione: "Sugli scaffali, tra i marchi: Yamamoto Nutrition e WHY Sport.",
      tags: ["post"],
      foto: null, etichetta: true,
      prezzo: null,
    },
    {
      id: "bevande",
      categoria: "banco",
      nome: "Bevande fredde",
      descrizione: "Bevande in frigo a vetrina. Elenco da confermare.",
      tags: ["merenda", "pranzo"],
      foto: null, etichetta: true,
      prezzo: null,
    },
  ],

  /* --------------------- COMBINAZIONI "CHE COSA PRENDO?" --------------------
     Compaiono nell'ordine scritto qui. Usare gli id dei piatti. */
  consigliati: [
    { titolo: "Pausa pranzo veloce", testo: "Piatto completo, anche da portare via.", voci: ["piadina-patatosa", "caesar-salad"] },
    { titolo: "Prima di allenarti", testo: "Una merenda che dà energia senza appesantire.", voci: ["yogurt-bowl", "pancake"] },
    { titolo: "Dopo l'allenamento", testo: "Proteine e carboidrati per ripartire.", voci: ["caffe-proteico", "bowl-riso"] },
  ],

  /* ------------------- GALLERIA (pagina "Il locale") ------------------- */
  galleria: [
    { src: "img/bancone.jpg", alt: "Il bancone nero del Fitness Bar con espositori e scaffali" },
    { src: "img/sala.jpg",    alt: "La sala con i tavoli e le sedie gialle e nere davanti alle vetrate" },
  ],
};
