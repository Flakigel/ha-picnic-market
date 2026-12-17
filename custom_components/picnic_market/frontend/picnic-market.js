/*! Picnic Market for Home Assistant. (c) 2026 Flakigel, all rights reserved, see LICENSE, github.com/Flakigel/ha-picnic-market. Origin pm-95c3ba3f1ee9. */
(() => {
  // frontend/src/departments.js
  var S = (en, de, terms) => ({ label: { en, de }, terms }), DEPARTMENTS = {
    fruit: {
      label: { en: "Fruit", de: "Obst" },
      emoji: "\u{1F34E}",
      kind: "fresh",
      re: /(apfel|äpfel|appel|pomme|apple|banane|banaan|banana|birne|peer|poire|orange|sinaasappel|mandarine|clementine|zitrone|citroen|citron|lemon|limette|kiwi|traube|druif|raisin|grape|beere|bes|baie|berr|mango|ananas|melone|meloen|pfirsich|perzik|pêche|nektarine|pflaume|pruim|granatapfel|obst|fruit)/i,
      shelves: [
        S("Apples & pears", "\xC4pfel & Birnen", { de: ["\xC4pfel", "Birnen"], nl: ["Appels", "Peren"], fr: ["Pommes", "Poires"] }),
        S("Bananas & exotics", "Bananen & Exoten", { de: ["Bananen", "Mango", "Ananas", "Kiwi"], nl: ["Bananen", "Mango", "Ananas", "Kiwi"], fr: ["Bananes", "Mangue", "Ananas", "Kiwi"] }),
        S("Berries & grapes", "Beeren & Trauben", { de: ["Weintrauben", "Heidelbeeren", "Himbeeren"], nl: ["Druiven", "Blauwe bessen", "Frambozen"], fr: ["Raisin", "Myrtilles", "Framboises"] }),
        S("Citrus fruit", "Zitrusfr\xFCchte", { de: ["Orangen", "Mandarinen", "Zitronen"], nl: ["Sinaasappels", "Mandarijnen", "Citroenen"], fr: ["Oranges", "Cl\xE9mentines", "Citrons"] })
      ]
    },
    veg: {
      short: { en: "Veg", de: "Gem\xFCse" },
      label: { en: "Vegetables & salad", de: "Gem\xFCse & Salat" },
      emoji: "\u{1F966}",
      kind: "fresh",
      re: /(tomate|tomaat|tomato|gurke|komkommer|concombre|cucumber|paprika|poivron|pepper|salat|sla|salade|zwiebel|ui\b|oignon|onion|kartoffel|aardappel|pomme de terre|potato|karotte|möhre|wortel|carotte|carrot|knoblauch|knoflook|ail\b|garlic|brokkoli|broccoli|brocoli|blumenkohl|bloemkool|chou|zucchini|courgette|aubergine|champignon|pilz|mushroom|lauch|prei|poireau|kohl|kool|spinat|spinazie|épinard|avocado|avocat|ingwer|gember|gingembre|petersilie|basilikum|schnittlauch|kräuter|kruiden|herbes|radieschen|sellerie|kürbis|pompoen|potiron|rucola|gemüse|groente|légume|vegetable)/i,
      shelves: [
        S("Salad, cucumbers & tomatoes", "Salat, Gurken & Tomaten", { de: ["Salat", "Gurke", "Tomaten"], nl: ["Sla", "Komkommer", "Tomaten"], fr: ["Salade", "Concombre", "Tomates"] }),
        S("Peppers & more", "Paprika & Co.", { de: ["Paprika", "Zucchini", "Avocado"], nl: ["Paprika", "Courgette", "Avocado"], fr: ["Poivron", "Courgette", "Avocat"] }),
        S("Potatoes, onions & carrots", "Kartoffeln, Zwiebeln & M\xF6hren", { de: ["Kartoffeln", "Zwiebeln", "Karotten", "Knoblauch"], nl: ["Aardappelen", "Uien", "Wortels", "Knoflook"], fr: ["Pommes de terre", "Oignons", "Carottes", "Ail"] }),
        S("Cabbage, broccoli & mushrooms", "Kohl, Brokkoli & Pilze", { de: ["Brokkoli", "Blumenkohl", "Champignons"], nl: ["Broccoli", "Bloemkool", "Champignons"], fr: ["Brocoli", "Chou-fleur", "Champignons"] }),
        S("Fresh herbs", "Frische Kr\xE4uter", { de: ["Petersilie", "Basilikum", "Schnittlauch"], nl: ["Peterselie", "Basilicum", "Bieslook"], fr: ["Persil", "Basilic", "Ciboulette"] })
      ]
    },
    bread: {
      short: { en: "Bakery", de: "Brot" },
      label: { en: "Bread & bakery", de: "Brot & Backwaren" },
      emoji: "\u{1F956}",
      kind: "bakery",
      re: /(brot|brood|pain\b|bread|brötchen|broodje|toast|croissant|baguette|kuchen|cake|gâteau|wrap|tortilla|zwieback|beschuit|knäcke|cracker|laugen|bagel|muffin)/i,
      shelves: [
        S("Bread", "Brot", { de: ["Brot", "Vollkornbrot"], nl: ["Brood", "Volkorenbrood"], fr: ["Pain", "Pain complet"] }),
        S("Rolls & croissants", "Br\xF6tchen & Croissants", { de: ["Br\xF6tchen", "Croissant", "Laugenbrezel"], nl: ["Broodjes", "Croissant", "Pistolets"], fr: ["Petits pains", "Croissant", "Baguette"] }),
        S("Toast, wraps & crispbread", "Toast, Wraps & Kn\xE4cke", { de: ["Toast", "Wraps", "Kn\xE4ckebrot"], nl: ["Tosti brood", "Wraps", "Crackers"], fr: ["Pain de mie", "Wraps", "Biscottes"] }),
        S("Cake & pastries", "Kuchen & Geb\xE4ck", { de: ["Kuchen", "Muffins"], nl: ["Cake", "Muffins"], fr: ["G\xE2teau", "Muffins"] })
      ]
    },
    dairy: {
      short: { en: "Dairy", de: "Milch & Eier" },
      label: { en: "Milk, yoghurt & eggs", de: "Milch, Joghurt & Eier" },
      emoji: "\u{1F95B}",
      kind: "cool",
      re: /(milch|melk|lait|milk|joghurt|yoghurt|yaourt|yogurt|quark|kwark|butter|boter|beurre|sahne|room|crème|cream|eier|eieren|oeufs|eggs|skyr|kefir|pudding|vla|schmand|margarine|haferdrink|haverdrank)/i,
      shelves: [
        S("Milk & drinks", "Milch & Drinks", { de: ["Milch", "Hafermilch"], nl: ["Melk", "Havermelk"], fr: ["Lait", "Boisson \xE0 l'avoine"] }),
        S("Yoghurt & quark", "Joghurt & Quark", { de: ["Joghurt", "Quark", "Skyr"], nl: ["Yoghurt", "Kwark", "Skyr"], fr: ["Yaourt", "Fromage blanc", "Skyr"] }),
        S("Butter, cream & eggs", "Butter, Sahne & Eier", { de: ["Butter", "Sahne", "Eier"], nl: ["Boter", "Slagroom", "Eieren"], fr: ["Beurre", "Cr\xE8me", "Oeufs"] }),
        S("Desserts", "Pudding & Desserts", { de: ["Pudding", "Milchreis"], nl: ["Vla", "Pudding"], fr: ["Cr\xE8me dessert", "Riz au lait"] })
      ]
    },
    cheese: {
      label: { en: "Cheese", de: "K\xE4se" },
      emoji: "\u{1F9C0}",
      kind: "cool",
      re: /(käse|kaas|fromage|cheese|gouda|mozzarella|feta|parmesan|parmezaan|emmentaler|camembert|brie|cheddar|halloumi|grana padano|ricotta|mascarpone)/i,
      shelves: [
        S("Slices & blocks", "Scheiben & St\xFCcke", { de: ["Gouda", "K\xE4se Scheiben", "Emmentaler"], nl: ["Goudse kaas", "Plakken kaas", "Jong belegen"], fr: ["Emmental", "Fromage en tranches", "Comt\xE9"] }),
        S("Cream cheese & mozzarella", "Frischk\xE4se & Mozzarella", { de: ["Frischk\xE4se", "Mozzarella", "Feta"], nl: ["Roomkaas", "Mozzarella", "Feta"], fr: ["Fromage frais", "Mozzarella", "Feta"] }),
        S("Grated & parmesan", "Reibek\xE4se & Parmesan", { de: ["Reibek\xE4se", "Parmesan"], nl: ["Geraspte kaas", "Parmezaan"], fr: ["Fromage r\xE2p\xE9", "Parmesan"] })
      ]
    },
    meat: {
      short: { en: "Meat", de: "Fleisch" },
      label: { en: "Meat & cold cuts", de: "Fleisch & Wurst" },
      emoji: "\u{1F969}",
      kind: "cool",
      re: /(wurst|worst|saucisse|sausage|salami|schinken|ham\b|jambon|hack|gehakt|haché|mince|hähnchen|kip\b|poulet|chicken|huhn|pute|kalkoen|dinde|turkey|rind|rund|boeuf|beef|schwein|varken|porc|pork|fleisch|vlees|viande|meat|steak|schnitzel|würstchen|bacon|speck|spek|lardons|mett|frikadelle|aufschnitt|beleg)/i,
      shelves: [
        S("Cold cuts", "Aufschnitt", { de: ["Salami", "Schinken", "Aufschnitt"], nl: ["Salami", "Ham", "Vleeswaren"], fr: ["Salami", "Jambon", "Charcuterie"] }),
        S("Sausages", "W\xFCrstchen", { de: ["Wiener W\xFCrstchen", "Bratwurst"], nl: ["Knakworst", "Braadworst"], fr: ["Saucisses", "Merguez"] }),
        S("Fresh meat", "Frisches Fleisch", { de: ["Hackfleisch", "H\xE4hnchenbrust", "Schnitzel"], nl: ["Gehakt", "Kipfilet", "Schnitzel"], fr: ["Viande hach\xE9e", "Blanc de poulet", "Escalope"] })
      ]
    },
    fish: {
      short: { en: "Fish", de: "Fisch" },
      label: { en: "Fish & deli", de: "Fisch & Feinkost" },
      emoji: "\u{1F41F}",
      kind: "cool",
      re: /(lachs|zalm|saumon|salmon|fisch|vis\b|poisson|fish|hering|haring|garnele|garnalen|crevette|shrimp|hummus|houmous|antipasti|oliven|olijven|olives|feinkost|surimi)/i,
      shelves: [
        S("Fish", "Fisch", { de: ["Lachs", "R\xE4ucherlachs", "Hering"], nl: ["Zalm", "Gerookte zalm", "Haring"], fr: ["Saumon", "Saumon fum\xE9", "Hareng"] }),
        S("Deli & spreads", "Feinkost & Aufstriche", { de: ["Hummus", "Oliven", "Antipasti"], nl: ["Hummus", "Olijven", "Tapas"], fr: ["Houmous", "Olives", "Tapenade"] })
      ]
    },
    frozen: {
      label: { en: "Frozen", de: "Tiefk\xFChl" },
      emoji: "\u{1F9CA}",
      kind: "frozen",
      re: /(tiefkühl|diepvries|surgelé|frozen|\btk\b|pizza|pommes frites|patat|frites|\beis\b|ijs\b|glace|ice cream|eiscreme|fischstäbchen|vissticks|kroketten|rahmspinat)/i,
      shelves: [
        S("Pizza & snacks", "Pizza & Snacks", { de: ["Tiefk\xFChlpizza", "Pizza"], nl: ["Diepvriespizza", "Pizza"], fr: ["Pizza surgel\xE9e", "Pizza"] }),
        S("Fries & sides", "Pommes & Beilagen", { de: ["Pommes", "Kroketten"], nl: ["Friet", "Kroketten"], fr: ["Frites surgel\xE9es", "Croquettes"] }),
        S("Vegetables & fish", "Gem\xFCse & Fisch", { de: ["Tiefk\xFChlgem\xFCse", "Fischst\xE4bchen", "Rahmspinat"], nl: ["Diepvriesgroente", "Vissticks", "Spinazie diepvries"], fr: ["L\xE9gumes surgel\xE9s", "Poisson pan\xE9", "\xC9pinards surgel\xE9s"] }),
        S("Ice cream", "Eis", { de: ["Eiscreme", "Eis am Stiel"], nl: ["Roomijs", "IJsjes"], fr: ["Glace", "B\xE2tonnets glac\xE9s"] })
      ]
    },
    pasta: {
      short: { en: "Pasta", de: "Nudeln" },
      label: { en: "Pasta, rice & sauces", de: "Nudeln, Reis & So\xDFen" },
      emoji: "\u{1F35D}",
      kind: "shelf",
      re: /(nudel|spaghetti|penne|fusilli|farfalle|tortellini|lasagne|pasta|pâtes|reis|rijst|riz|rice|couscous|bulgur|quinoa|soße|saus|sauce|pesto)/i,
      shelves: [
        S("Pasta", "Nudeln", { de: ["Spaghetti", "Penne", "Fusilli"], nl: ["Spaghetti", "Penne", "Fusilli"], fr: ["Spaghetti", "Penne", "Fusilli"] }),
        S("Rice & grains", "Reis & Getreide", { de: ["Reis", "Basmati Reis", "Couscous"], nl: ["Rijst", "Basmati rijst", "Couscous"], fr: ["Riz", "Riz basmati", "Couscous"] }),
        S("Sauces & pesto", "So\xDFen & Pesto", { de: ["Tomatenso\xDFe", "Pesto", "Bolognese Sauce"], nl: ["Pastasaus", "Pesto", "Bolognesesaus"], fr: ["Sauce tomate", "Pesto", "Sauce bolognaise"] })
      ]
    },
    cans: {
      short: { en: "Tins", de: "Dosen" },
      label: { en: "Tins & soups", de: "Konserven & Suppen" },
      emoji: "\u{1F96B}",
      kind: "shelf",
      re: /(suppe|soep|soupe|soup|eintopf|konserve|blik|conserve|\bdose\b|\bmais\b|bohnen|bonen|haricot|beans|linsen|linzen|lentilles|kichererbsen|kikkererwten|pois chiches|thunfisch|tonijn|thon|tuna|ravioli|brühe|bouillon|passierte|passata|tomatenmark|tomatenpuree|sauerkraut|gewürzgurken|augurken)/i,
      shelves: [
        S("Soups & stews", "Suppen & Eint\xF6pfe", { de: ["Suppe", "Eintopf", "Gem\xFCsebr\xFChe"], nl: ["Soep", "Stoofpot", "Bouillon"], fr: ["Soupe", "Plat cuisin\xE9", "Bouillon"] }),
        S("Vegetables & pulses", "Gem\xFCse & H\xFClsenfr\xFCchte", { de: ["Mais Dose", "Kidneybohnen", "Kichererbsen"], nl: ["Mais blik", "Kidneybonen", "Kikkererwten"], fr: ["Ma\xEFs", "Haricots rouges", "Pois chiches"] }),
        S("Tinned tomatoes", "Tomaten aus der Dose", { de: ["Passierte Tomaten", "Gehackte Tomaten", "Tomatenmark"], nl: ["Passata", "Tomatenblokjes", "Tomatenpuree"], fr: ["Coulis de tomates", "Tomates concass\xE9es", "Concentr\xE9 de tomates"] }),
        S("Fish & ready meals", "Fisch & Fertiges", { de: ["Thunfisch", "Ravioli"], nl: ["Tonijn", "Ravioli"], fr: ["Thon", "Raviolis"] })
      ]
    },
    breakfast: {
      short: { en: "Cereal", de: "Fr\xFChst\xFCck" },
      label: { en: "Breakfast & coffee", de: "Fr\xFChst\xFCck & Kaffee" },
      emoji: "\u{1F963}",
      kind: "shelf",
      re: /(müsli|muesli|cornflakes|haferflocken|havermout|flocons d'avoine|nutella|marmelade|konfitüre|jam\b|confiture|honig|honing|miel|honey|kaffee|koffie|café|coffee|espresso|\btee\b|thee|thé|tea\b|kakao|cacao|aufstrich|erdnussbutter|pindakaas|granola|cerealien|hagelslag)/i,
      shelves: [
        S("Cereals & oats", "M\xFCsli & Flocken", { de: ["M\xFCsli", "Cornflakes", "Haferflocken"], nl: ["Muesli", "Cornflakes", "Havermout"], fr: ["Muesli", "Corn flakes", "Flocons d'avoine"] }),
        S("Sweet spreads", "S\xFC\xDFe Aufstriche", { de: ["Nutella", "Marmelade", "Honig"], nl: ["Hagelslag", "Jam", "Pindakaas"], fr: ["P\xE2te \xE0 tartiner", "Confiture", "Miel"] }),
        S("Coffee & tea", "Kaffee & Tee", { de: ["Kaffee", "Kaffeebohnen", "Tee"], nl: ["Koffie", "Koffiebonen", "Thee"], fr: ["Caf\xE9", "Caf\xE9 en grains", "Th\xE9"] })
      ]
    },
    baking: {
      short: { en: "Baking", de: "Backen" },
      label: { en: "Baking, oil & spices", de: "Backen, \xD6l & W\xFCrzen" },
      emoji: "\u{1F9C2}",
      kind: "shelf",
      re: /(mehl|meel|farine|flour|zucker|suiker|sucre|sugar|\böl\b|olie|huile|oil\b|essig|azijn|vinaigre|vinegar|salz|zout|\bsel\b|salt\b|pfeffer|peper|poivre|gewürz|kruiden|épice|paprikapulver|hefe|gist|levure|backpulver|bakpoeder|vanille|senf|mosterd|moutarde|mustard|ketchup|mayo)/i,
      shelves: [
        S("Baking", "Backzutaten", { de: ["Mehl", "Zucker", "Backpulver"], nl: ["Bloem", "Suiker", "Bakpoeder"], fr: ["Farine", "Sucre", "Levure chimique"] }),
        S("Oil & vinegar", "\xD6l & Essig", { de: ["Oliven\xF6l", "Sonnenblumen\xF6l", "Essig"], nl: ["Olijfolie", "Zonnebloemolie", "Azijn"], fr: ["Huile d'olive", "Huile de tournesol", "Vinaigre"] }),
        S("Spices", "Gew\xFCrze", { de: ["Salz", "Pfeffer", "Paprikapulver"], nl: ["Zout", "Peper", "Paprikapoeder"], fr: ["Sel", "Poivre", "Paprika"] }),
        S("Ketchup, mustard & mayo", "Ketchup, Senf & Mayo", { de: ["Ketchup", "Senf", "Mayonnaise"], nl: ["Ketchup", "Mosterd", "Mayonaise"], fr: ["Ketchup", "Moutarde", "Mayonnaise"] })
      ]
    },
    sweets: {
      label: { en: "Sweets", de: "S\xFC\xDFes" },
      emoji: "\u{1F36B}",
      kind: "shelf",
      re: /(schoko|chocola|chocolat|keks|koek|biscuit|cookie|gummi|snoep|bonbon|riegel|reep|haribo|praline|lakritz|drop\b|waffel|wafel|gaufre|kaugummi)/i,
      shelves: [
        S("Chocolate", "Schokolade", { de: ["Schokolade", "Pralinen"], nl: ["Chocolade", "Bonbons chocolade"], fr: ["Chocolat", "Pralines"] }),
        S("Bars", "Riegel", { de: ["Schokoriegel", "M\xFCsliriegel"], nl: ["Chocoladerepen", "Mueslirepen"], fr: ["Barres chocolat\xE9es", "Barres de c\xE9r\xE9ales"] }),
        S("Biscuits", "Kekse & Geb\xE4ck", { de: ["Kekse", "Butterkekse"], nl: ["Koekjes", "Stroopwafels"], fr: ["Biscuits", "Petit beurre"] }),
        S("Gummies & sweets", "Fruchtgummi & Bonbons", { de: ["Gummib\xE4rchen", "Bonbons"], nl: ["Snoep", "Drop"], fr: ["Bonbons", "Oursons"] })
      ]
    },
    snacks: {
      short: { en: "Snacks", de: "Chips" },
      label: { en: "Crisps & snacks", de: "Chips & Knabbern" },
      emoji: "\u{1F968}",
      kind: "shelf",
      re: /(chips|nüsse|noten|noix|nuts|nuss|pinda|cacahu|cashew|pistazie|studentenfutter|snack|popcorn|salzstangen|salzbrezel|zoutjes|bretzels|flips|nachos)/i,
      shelves: [
        S("Crisps", "Chips", { de: ["Chips", "Tortilla Chips"], nl: ["Chips", "Tortillachips"], fr: ["Chips", "Chips tortilla"] }),
        S("Nuts", "N\xFCsse", { de: ["Erdn\xFCsse", "Cashewkerne", "Studentenfutter"], nl: ["Pinda's", "Cashewnoten", "Studentenhaver"], fr: ["Cacahu\xE8tes", "Noix de cajou", "M\xE9lange de noix"] }),
        S("Pretzel sticks & flips", "Salzstangen & Flips", { de: ["Salzstangen", "Erdnussflips", "Popcorn"], nl: ["Zoutjes", "Pindarotsjes", "Popcorn"], fr: ["Bretzels", "Souffl\xE9s cacahu\xE8te", "Popcorn"] })
      ]
    },
    drinks: {
      label: { en: "Drinks", de: "Getr\xE4nke" },
      emoji: "\u{1F964}",
      kind: "drinks",
      re: /(wasser|water|eau\b|saft|sap\b|jus\b|juice|cola|limo|limonade|bier|bière|beer|wein|wijn|vin\b|wine|sprudel|spa\b|schorle|eistee|ice tea|smoothie|sekt|energy|spezi|mineral)/i,
      shelves: [
        S("Water", "Wasser", { de: ["Mineralwasser", "Wasser still", "Wasser medium"], nl: ["Mineraalwater", "Spa blauw", "Bruiswater"], fr: ["Eau min\xE9rale", "Eau gazeuse", "Eau plate"] }),
        S("Juice & spritzers", "Saft & Schorle", { de: ["Apfelsaft", "Orangensaft", "Apfelschorle", "Multivitaminsaft", "Smoothie"], nl: ["Appelsap", "Sinaasappelsap", "Smoothie", "Multivruchtensap"], fr: ["Jus de pomme", "Jus d'orange", "Smoothie", "Jus multifruits"] }),
        S("Cola & lemonade", "Cola & Limo", { de: ["Cola", "Limonade", "Fanta", "Sprite", "Spezi"], nl: ["Cola", "Frisdrank", "Sinas", "7up"], fr: ["Cola", "Limonade", "Soda orange", "Tonic"] }),
        S("Iced tea, energy & syrup", "Eistee, Energy & Sirup", { de: ["Eistee", "Energy Drink", "Sirup", "Malzbier"], nl: ["Ice tea", "Energiedrank", "Limonadesiroop"], fr: ["Th\xE9 glac\xE9", "Boisson \xE9nergisante", "Sirop"] }),
        S("Beer", "Bier", { de: ["Bier", "Pils", "Weizenbier", "Radler", "Alkoholfreies Bier"], nl: ["Bier", "Pils", "Witbier", "Radler", "Alcoholvrij bier"], fr: ["Bi\xE8re", "Bi\xE8re blonde", "Bi\xE8re blanche", "Bi\xE8re sans alcool"] }),
        S("Wine & sparkling", "Wein & Sekt", { de: ["Wei\xDFwein", "Rotwein", "Ros\xE9", "Sekt", "Prosecco"], nl: ["Witte wijn", "Rode wijn", "Ros\xE9", "Prosecco"], fr: ["Vin blanc", "Vin rouge", "Ros\xE9", "Cr\xE9mant"] })
      ]
    },
    household: {
      short: { en: "Home", de: "Haushalt" },
      label: { en: "Household & care", de: "Drogerie & Haushalt" },
      emoji: "\u{1F9F4}",
      kind: "shelf",
      re: /(toilettenpapier|toiletpapier|papier toilette|klopapier|küchenrolle|keukenrol|essuie-tout|spülmittel|afwasmiddel|liquide vaisselle|spülmaschine|vaatwas|lave-vaisselle|waschmittel|wasmiddel|lessive|weichspüler|wasverzachter|duschgel|douchegel|gel douche|shampoo|shampooing|zahnpasta|tandpasta|dentifrice|zahnbürste|seife|zeep|savon|\bdeo|taschentücher|zakdoek|mouchoir|müllbeutel|vuilniszak|sac poubelle|reiniger|schoonmaak|nettoyant|schwamm|spons|éponge|alufolie|aluminiumfolie|backpapier|bakpapier|windel|luier|couche|feuchttücher|billendoek)/i,
      shelves: [
        S("Paper", "Papier", { de: ["Toilettenpapier", "K\xFCchenrolle", "Taschent\xFCcher"], nl: ["Toiletpapier", "Keukenrol", "Zakdoekjes"], fr: ["Papier toilette", "Essuie-tout", "Mouchoirs"] }),
        S("Dishes & laundry", "Sp\xFClen & Waschen", { de: ["Sp\xFClmittel", "Sp\xFClmaschinentabs", "Waschmittel"], nl: ["Afwasmiddel", "Vaatwastabletten", "Wasmiddel"], fr: ["Liquide vaisselle", "Tablettes lave-vaisselle", "Lessive"] }),
        S("Personal care", "K\xF6rperpflege", { de: ["Duschgel", "Shampoo", "Zahnpasta"], nl: ["Douchegel", "Shampoo", "Tandpasta"], fr: ["Gel douche", "Shampooing", "Dentifrice"] }),
        S("Household", "Haushalt", { de: ["M\xFCllbeutel", "Backpapier", "Alufolie"], nl: ["Vuilniszakken", "Bakpapier", "Aluminiumfolie"], fr: ["Sacs poubelle", "Papier cuisson", "Papier aluminium"] })
      ]
    },
    pets: {
      short: { en: "Pets", de: "Tiere" },
      label: { en: "Pets", de: "Tierbedarf" },
      emoji: "\u{1F43E}",
      kind: "shelf",
      re: /(katze|kat\b|chat\b|cat\b|hund|hond|chien|dog\b|tierfutter|dierenvoer|streu|kattenbak|litière|whiskas|felix|sheba|leckerli|snoepjes)/i,
      shelves: [
        S("Cat food", "Katzenfutter", { de: ["Katzenfutter nass", "Katzenfutter trocken"], nl: ["Kattenvoer nat", "Kattenbrokken"], fr: ["P\xE2t\xE9e chat", "Croquettes chat"] }),
        S("Cat litter & treats", "Katzenstreu & Snacks", { de: ["Katzenstreu", "Katzensnacks"], nl: ["Kattenbakvulling", "Kattensnoepjes"], fr: ["Liti\xE8re", "Friandises chat"] }),
        S("Dog", "Hund", { de: ["Hundefutter", "Hundesnacks"], nl: ["Hondenvoer", "Hondensnacks"], fr: ["Croquettes chien", "Friandises chien"] })
      ]
    }
  }, MATCH_ORDER = [
    "household",
    "pets",
    "drinks",
    "breakfast",
    "sweets",
    "snacks",
    "cans",
    "pasta",
    "baking",
    "frozen",
    "cheese",
    "meat",
    "fish",
    "dairy",
    "bread",
    "veg",
    "fruit"
  ], departmentOf = (name, hidden = []) => MATCH_ORDER.find((id) => !hidden.includes(id) && DEPARTMENTS[id].re.test(String(name || ""))) || null, P = (id, box5, look = "", aisle = 0) => ({ id, box: box5, look, aisle }), FLOOR = {
    wide: {
      items: [
        P("bread", [1, 2, 14, 19]),
        P("meat", [17, 1, 22, 16], "back"),
        P("fish", [39, 1, 22, 16], "back"),
        P("cheese", [61, 1, 22, 16], "back"),
        P("dairy", [85, 2, 14, 35], "side", 5),
        P("drinks", [85, 39, 14, 31], "", 5),
        P("veg", [1, 23, 14, 22], "", 1),
        P("fruit", [1, 47, 14, 23], "", 1),
        P("breakfast", [20.5, 21, 11.5, 21], "top", 2),
        P("baking", [19, 47, 12.5, 22], "end", 2),
        P("pasta", [36.5, 21, 11.5, 21], "top", 3),
        P("cans", [35.5, 47, 12.5, 22], "end", 3),
        P("sweets", [52, 21, 11.5, 21], "top", 4),
        P("snacks", [52, 47, 12.5, 22], "end", 4),
        P("household", [68, 21, 11.5, 21], "top", 5),
        P("pets", [68.5, 47, 12.5, 22], "end", 5),
        P("frozen", [19, 73, 62, 11]),
        P("promo", [1, 74, 14, 18]),
        P("checkout", [31, 86.5, 49, 12.5]),
        P("wishes", [17, 87, 12, 12]),
        P("recipes", [85, 74, 14, 12])
      ],
      aisles: [[17, 44.5], [33.8, 44.5], [50, 44.5], [66.2, 44.5], [83, 44.5]],
      walk: [19, 44.5, 71],
      start: [17, 80],
      route: ["fruit", "veg", "bread", "meat", "fish", "cheese", "breakfast", "baking", "cans", "pasta", "sweets", "snacks", "pets", "household", "dairy", "drinks", "frozen"],
      doors: { entrance: [3, 12], exit: [85, 12] }
    },
    narrow: {
      items: [
        P("meat", [2, 0.6, 32, 12], "back"),
        P("fish", [34, 0.6, 32, 12], "back"),
        P("cheese", [66, 0.6, 32, 12], "back"),
        P("bread", [2, 15, 21.5, 14.5], "", 1),
        P("veg", [1, 31, 22, 16], "", 1),
        P("fruit", [0.4, 49, 22, 16], "", 1),
        P("dairy", [77, 15, 21, 24.5], "side", 3),
        P("drinks", [77.6, 41, 22, 24], "", 3),
        P("breakfast", [29, 16, 19, 10.5], "top", 2),
        P("baking", [28, 28, 20, 10.5], "end", 2),
        P("pasta", [27.5, 42, 20, 10.5], "top", 2),
        P("cans", [26.5, 54, 21, 11], "end", 2),
        P("sweets", [52, 16, 19, 10.5], "top", 3),
        P("snacks", [52, 28, 20, 10.5], "end", 3),
        P("household", [52.5, 42, 20, 10.5], "top", 3),
        P("pets", [52.5, 54, 21, 11], "end", 3),
        P("frozen", [6, 68, 88, 9.5]),
        P("promo", [2, 80, 24, 15]),
        P("checkout", [44, 81, 54.5, 15]),
        P("recipes", [29, 79.5, 12, 8.5]),
        P("wishes", [29, 89.5, 12, 8.5])
      ],
      aisles: [[25.25, 40], [50, 40], [74.75, 40]],
      walk: [14, 40, 66.5],
      start: [3, 77],
      route: ["fruit", "veg", "bread", "meat", "fish", "cheese", "breakfast", "baking", "pasta", "cans", "pets", "household", "snacks", "sweets", "dairy", "drinks", "frozen"],
      doors: { entrance: [8, 24], exit: [70, 24] }
    }
  }, floorPlan = (narrow, hidden = []) => {
    let plan = narrow ? FLOOR.narrow : FLOOR.wide;
    return hidden.length ? { ...plan, items: plan.items.filter((it) => !hidden.includes(it.id)) } : plan;
  }, aisleOf = (id, narrow) => ((narrow ? FLOOR.narrow : FLOOR.wide).items.find((it) => it.id === id) || {}).aisle || 0, EMOJI = [
    [/milch|melk|lait|milk/i, "\u{1F95B}"],
    [/joghurt|yoghurt|yaourt|quark|skyr|pudding|vla/i, "\u{1F963}"],
    [/butter|boter|beurre/i, "\u{1F9C8}"],
    [/käse|kaas|fromage|cheese|gouda|mozzarella|feta/i, "\u{1F9C0}"],
    [/\beier?\b|eggs|oeufs/i, "\u{1F95A}"],
    [/brot|brood|pain|bread|toast/i, "\u{1F35E}"],
    [/banane|banaan|banana/i, "\u{1F34C}"],
    [/apfel|äpfel|appel|pomme|apple/i, "\u{1F34E}"],
    [/birne|peer|poire|pear/i, "\u{1F350}"],
    [/traube|druif|raisin|grape/i, "\u{1F347}"],
    [/erdbeer|aardbei|fraise|strawberr/i, "\u{1F353}"],
    [/orange|mandarin|clementine/i, "\u{1F34A}"],
    [/zitrone|citroen|citron|lemon|limette/i, "\u{1F34B}"],
    [/tomate|tomaat|tomato/i, "\u{1F345}"],
    [/gurke|komkommer|concombre|cucumber/i, "\u{1F952}"],
    [/paprika|poivron|pepper/i, "\u{1FAD1}"],
    [/karotte|möhre|wortel|carotte|carrot/i, "\u{1F955}"],
    [/kartoffel|aardappel|potato/i, "\u{1F954}"],
    [/zwiebel|\bui\b|oignon|onion/i, "\u{1F9C5}"],
    [/knoblauch|knoflook|garlic|\bail\b/i, "\u{1F9C4}"],
    [/salat|sla\b|salade|lettuce/i, "\u{1F96C}"],
    [/brokkoli|broccoli|brocoli/i, "\u{1F966}"],
    [/pilz|champignon|mushroom/i, "\u{1F344}"],
    [/avocado|avocat/i, "\u{1F951}"],
    [/wurst|worst|salami|saucisse|sausage/i, "\u{1F32D}"],
    [/schinken|ham\b|jambon|bacon|speck/i, "\u{1F953}"],
    [/hähnchen|kip\b|poulet|chicken/i, "\u{1F357}"],
    [/fleisch|vlees|viande|meat|hack|steak|schnitzel/i, "\u{1F969}"],
    [/fisch|vis\b|poisson|fish|lachs|zalm|saumon|thunfisch|tonijn|thon/i, "\u{1F41F}"],
    [/pizza/i, "\u{1F355}"],
    [/nudel|pasta|spaghetti|penne/i, "\u{1F35D}"],
    [/reis|rijst|\briz\b|rice/i, "\u{1F35A}"],
    [/suppe|soep|soupe|soup/i, "\u{1F963}"],
    [/saft|sap\b|jus\b|juice|smoothie/i, "\u{1F9C3}"],
    [/wasser|water|\beau\b/i, "\u{1F4A7}"],
    [/bier|bière|beer/i, "\u{1F37A}"],
    [/wein|wijn|\bvin\b|wine/i, "\u{1F377}"],
    [/cola|limo|soda/i, "\u{1F964}"],
    [/kaffee|koffie|café|coffee/i, "\u2615"],
    [/\btee\b|thee|thé|\btea\b/i, "\u{1F375}"],
    [/schoko|chocola|chocolat/i, "\u{1F36B}"],
    [/keks|koek|biscuit|cookie/i, "\u{1F36A}"],
    [/eis\b|ijs\b|glace|ice cream/i, "\u{1F368}"],
    [/honig|honing|miel|honey/i, "\u{1F36F}"],
    [/ketchup|senf|mayo|sauce|soße|saus/i, "\u{1FAD9}"],
    [/marmelade|jam\b|confiture|nutella/i, "\u{1FAD9}"]
  ], emojiFor = (name) => (EMOJI.find(([re]) => re.test(String(name || ""))) || [null, "\u{1F6CD}\uFE0F"])[1];

  // frontend/src/i18n.js
  var STRINGS = {
    en: {
      market: "Our market",
      market_search: "Search products",
      search_placeholder: "What are you looking for?",
      back: "Market",
      close: "Close",
      ed_3d: "Open in the 3D tour",
      explore: "3D tour",
      map: "Map",
      previous_aisle: "Previous aisle",
      next_aisle: "Next aisle",
      fresh_market: "Fresh market",
      pantry_market: "Pantry",
      more_market: "Frozen & more",
      entrance: "Entrance",
      exit: "Exit",
      aisle: "Aisle {n}",
      missing_n: "{n} missing",
      for_you: "For you",
      offers_n: "{n} offers",
      checkout: "Checkout \xB7 tap to see the cart",
      market_hint: "Tap a department \u2013 yellow: something from your pantry is running out there.",
      shelf_hint: "Tap = into the cart \xB7 or hold and drag it into the cart",
      wish_hint: "Tap a product to add it to the wish list.",
      wish_cart_hint: "In wish mode you can view the cart. Tap a product on the shelf to make a wish.",
      always_here: "\u2605 You always buy here",
      offers_for_you: "% Offers that match you",
      your_staples: "\u2605 Your staples",
      nothing_yet: "Nothing here yet",
      results_for: "Results for \u201C{q}\u201D",
      lies_in: "In the market at {dept} \u203A",
      lies_in_aisle: "Aisle {n}, at {dept} \u203A",
      route_start: "Shopping route \xB7 {n} stops",
      next_stop: "Next: {dept} \u203A",
      to_checkout: "To the checkout \u203A",
      route_done: "Route done \u2013 that was everything that is missing.",
      missing_here: "\u{1F7E1} Missing in your pantry",
      order_by: "order by {time} \xB7 {left} left",
      delivery: "Delivery {time}",
      no_slot: "No delivery slot chosen yet",
      budget_of: "of {budget}",
      min_left: "{amount} to the minimum order",
      wishes: "Wishes",
      recipes: "Recipes",
      wished: "\u{1F49D} Wish noted: {name}",
      wish_by: "from {name}",
      wish_accept: "Into the cart",
      wish_decline: "Remove",
      wishes_empty: "No wishes right now.",
      wish_new: "I wish for \u2026",
      wish_send: "Wish",
      wish_all: "All into the cart",
      recipe_title: "What do you want to cook?",
      recipe_dish: "Dish",
      recipe_persons: "People",
      recipe_go: "Ingredients",
      recipe_thinking: "The AI is looking up the ingredients",
      recipe_missing: "{n} of {all} missing",
      recipe_have: "in the pantry",
      recipe_need: "missing",
      recipe_add: "{n} ingredients into the cart",
      recipe_done: "\u{1F6D2} {n} ingredients are in the cart",
      recipe_partly: "\u{1F6D2} {n} in the cart \xB7 not found: {failed}",
      favourites_here: "\u2764\uFE0F Our favourites here",
      favourites: "\u2764\uFE0F Favourites",
      favourites_empty: "Tap the heart on a product and it waits for you here.",
      favourite: "Favourite",
      favourite_added: "{name} is a favourite now",
      favourite_removed: "{name} is no favourite any more",
      all_offers: "All offers at Picnic",
      offers_loading: "Collecting the offers of all departments \u2013 this takes a few minutes the first time \u2026",
      offers_count: "{n} offers",
      offers_none: "No offers found right now.",
      all_loading: "Home Assistant is fetching the whole assortment from Picnic \u2013 until then you see a selection.",
      all_count: "{n} products",
      all_refreshing: "being refreshed",
      personal_offers_stale: "Some offers could not be checked. Please confirm prices in the Picnic app.",
      catalog_stale: "Showing the last available prices. They may have changed.",
      catalog_empty: "No products in this department right now.",
      catalog_failed: "Unable to load the assortment. Reopen this department in a few minutes.",
      offers_incomplete: "Some departments could not be updated. Offers may be incomplete or out of date.",
      shelf_empty: "Nothing on this shelf right now.",
      picnic_silent: "Picnic is not answering \u2013 try again later.",
      cart: "In the cart",
      cart_empty: "The cart is empty.",
      checkout_hint: "Choose a delivery slot and order in the Picnic app.",
      added: "\u{1F6D2} {name} is in the cart",
      failed: "Did not work: {error}",
      less: "One less",
      more: "One more",
      setup_missing: "Picnic Market is not set up yet: Settings \u2192 Devices & services \u2192 Add integration \u2192 Picnic Market.",
      loading: "Loading \u2026",
      tab_search: "Search",
      tab_offers: "Offers",
      tab_staples: "Staples",
      hide: "Hide",
      pin: "Pin as staple",
      hidden: "{name} hidden",
      pinned: "{name} is a staple now",
      undo: "Undo",
      no_offers: "No matching offers right now.",
      no_staples: "No staples yet \u2013 they appear after your first deliveries.",
      type_to_search: "Type a product and press enter.",
      best_before: "Best before (optional)",
      due_today: "Today",
      due_tomorrow: "Tomorrow",
      due_n: "Check dates \xB7 {n}",
      stock_n: "{n} items",
      how_to: "How to use",
      bin_hint: "Drag an item here to remove it. You can undo removal.",
      no_places: "No matching storage location. Check the card settings.",
      pantry_changed: "This item changed. Close the details and open it again.",
      pantry_wish_hint: "Swipe left or drag an item to the cart to send a wish. Swipe right to use one.",
      date_hint: "Green means more than three days left. Yellow means today or the next three days. Red marks a past date. A date never changes your stock.",
      pantry: "Pantry",
      bin: "Sort out",
      reorder: "Reorder",
      add_item: "Add",
      unsorted: "No compartment",
      moved: "{name} \u2192 {place}",
      removed: "{name} sorted out",
      low_n: "Low or empty \xB7 {n}",
      all: "All",
      status_ok: "There",
      status_low: "Low",
      status_empty: "Empty",
      status_ordered: "Ordered",
      qty: "Amount",
      place: "Place",
      compartment: "Compartment",
      remove: "Sort out",
      save: "Save",
      name: "Name",
      add_title: "Add to the pantry",
      from_picnic: "From Picnic",
      just_name: "Just the name",
      photo: "Photo",
      scan_title: "Photo inventory",
      scan_hint: "Select the shelf in the photo. The AI may miss products. Leave the box unchecked for partial photos.",
      scan_replace: "Mark unrecognised items in the selected area as empty",
      scanning: "Looking at the photo \u2026",
      scan_done: "{n} products recognised",
      drag_hint: "Hold and drag to move or remove an item. Swipe right to use one. Swipe left to mark it empty and put one in your cart.",
      pantry_empty: "Empty \u2013 add something with + or a photo.",
      one_less: "{name}: {n} left",
      used_up: "{name} is used up",
      ed_locations: "Places (empty = all)",
      // editor
      ed_title: "Title",
      ed_height: "Height (CSS, e.g. 80vh)",
      ed_hidden: "Hidden departments",
      ed_per_shelf: "Products per shelf",
      ed_animations: "Animations (switch off on slow displays)",
      ed_budget: "Weekly budget (number or helper, e.g. input_number.grocery_budget)",
      ed_wish_mode: "Wish mode: a tap is a wish instead of a purchase (for children)",
      ed_location: "Place (empty = all)",
      ed_tabs: "Show tabs",
      ed_entry: "Picnic Market entry (only with several accounts)"
    },
    de: {
      personal_offers_stale: "Einige Angebote konnten nicht gepr\xFCft werden. Pr\xFCfe die Preise in der Picnic-App.",
      market: "Unser Markt",
      market_search: "Produktsuche",
      search_placeholder: "Was suchst du?",
      back: "Markt",
      close: "Schlie\xDFen",
      ed_3d: "Direkt im 3D-Rundgang starten",
      explore: "3D-Rundgang",
      map: "Marktplan",
      previous_aisle: "Voriger Gang",
      next_aisle: "N\xE4chster Gang",
      fresh_market: "Frischemarkt",
      pantry_market: "Vorratsregale",
      more_market: "Tiefk\xFChl & mehr",
      entrance: "Eingang",
      exit: "Ausgang",
      aisle: "Gang {n}",
      missing_n: "fehlt {n}",
      for_you: "F\xFCr euch",
      offers_n: "{n} Angebote",
      checkout: "Kasse \xB7 antippen zeigt den Wagen",
      market_hint: "Abteilung antippen \u2013 gelb markiert: da geht etwas aus eurem Vorrat zur Neige.",
      shelf_hint: "Antippen = in den Wagen \xB7 oder festhalten und in den Wagen ziehen",
      wish_hint: "Tippe auf einen Artikel, um ihn auf die Wunschliste zu setzen.",
      wish_cart_hint: "Im Wunschmodus kannst du den Wagen ansehen. Tippe im Regal auf einen Artikel, um ihn dir zu w\xFCnschen.",
      always_here: "\u2605 Das kauft ihr hier immer",
      offers_for_you: "% Angebote passend zu euch",
      your_staples: "\u2605 Eure Stammartikel",
      nothing_yet: "Noch nichts da",
      results_for: "Treffer f\xFCr \u201E{q}\u201C",
      lies_in: "Liegt im Markt bei {dept} \u203A",
      lies_in_aisle: "Liegt in Gang {n} bei {dept} \u203A",
      route_start: "Einkaufsroute \xB7 {n} Stopps",
      next_stop: "Weiter: {dept} \u203A",
      to_checkout: "Zur Kasse \u203A",
      route_done: "Route geschafft \u2013 das war alles, was fehlt.",
      missing_here: "\u{1F7E1} Fehlt in eurem Vorrat",
      order_by: "bestellen bis {time} \xB7 noch {left}",
      delivery: "Lieferung {time}",
      no_slot: "Noch kein Liefertermin gew\xE4hlt",
      budget_of: "von {budget}",
      min_left: "noch {amount} bis Mindestbestellwert",
      wishes: "W\xFCnsche",
      recipes: "Rezepte",
      wished: "\u{1F49D} Wunsch gemerkt: {name}",
      wish_by: "von {name}",
      wish_accept: "In den Wagen",
      wish_decline: "Entfernen",
      wishes_empty: "Gerade keine W\xFCnsche.",
      wish_new: "Ich w\xFCnsche mir \u2026",
      wish_send: "W\xFCnschen",
      wish_all: "Alle in den Wagen",
      recipe_title: "Was wollt ihr kochen?",
      recipe_dish: "Gericht",
      recipe_persons: "Personen",
      recipe_go: "Zutaten",
      recipe_thinking: "Die KI sucht die Zutaten",
      recipe_missing: "{n} von {all} fehlen",
      recipe_have: "im Vorrat",
      recipe_need: "fehlt",
      recipe_add: "{n} Zutaten in den Wagen",
      recipe_done: "\u{1F6D2} {n} Zutaten sind im Wagen",
      recipe_partly: "\u{1F6D2} {n} im Wagen \xB7 nicht gefunden: {failed}",
      favourites_here: "\u2764\uFE0F Unsere Favoriten",
      favourites: "\u2764\uFE0F Favoriten",
      favourites_empty: "Tippt bei einem Artikel aufs Herz, dann wartet er hier auf euch.",
      favourite: "Favorit",
      favourite_added: "{name} ist jetzt Favorit",
      favourite_removed: "{name} ist kein Favorit mehr",
      all_offers: "Alle Angebote von Picnic",
      offers_loading: "Die Angebote aller Abteilungen werden gesammelt \u2013 beim ersten Mal dauert das ein paar Minuten \u2026",
      offers_count: "{n} Angebote",
      offers_none: "Gerade keine Angebote gefunden.",
      all_loading: "Home Assistant holt gerade das ganze Sortiment von Picnic \u2013 bis dahin seht ihr eine Auswahl.",
      all_count: "{n} Artikel",
      all_refreshing: "wird gerade aufgefrischt",
      catalog_stale: "Die Preise stammen vom letzten erfolgreichen Abruf und k\xF6nnen sich ge\xE4ndert haben.",
      catalog_empty: "In dieser Abteilung gibt es gerade keine Artikel.",
      catalog_failed: "Das Sortiment konnte nicht geladen werden. \xD6ffne die Abteilung in ein paar Minuten erneut.",
      offers_incomplete: "Einige Abteilungen konnten nicht aktualisiert werden. Die Angebote k\xF6nnen unvollst\xE4ndig oder veraltet sein.",
      shelf_empty: "Hier ist gerade nichts im Regal.",
      picnic_silent: "Picnic antwortet gerade nicht \u2013 sp\xE4ter nochmal versuchen.",
      cart: "Im Wagen",
      cart_empty: "Der Wagen ist leer.",
      checkout_hint: "Liefertermin w\xE4hlen und bestellen in der Picnic-App.",
      added: "\u{1F6D2} {name} ist im Wagen",
      failed: "Ging nicht: {error}",
      less: "Eins weniger",
      more: "Eins mehr",
      setup_missing: "Picnic Markt ist noch nicht eingerichtet: Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Integration hinzuf\xFCgen \u2192 Picnic Market.",
      loading: "Lade \u2026",
      tab_search: "Suche",
      tab_offers: "Angebote",
      tab_staples: "Stammartikel",
      hide: "Ausblenden",
      pin: "Als Stammartikel merken",
      hidden: "{name} ausgeblendet",
      pinned: "{name} ist jetzt Stammartikel",
      undo: "R\xFCckg\xE4ngig",
      no_offers: "Gerade keine passenden Angebote.",
      no_staples: "Noch keine Stammartikel \u2013 sie erscheinen nach den ersten Lieferungen.",
      type_to_search: "Produkt eintippen und Enter dr\xFCcken.",
      best_before: "Mindestens haltbar bis (optional)",
      due_today: "Heute",
      due_tomorrow: "Morgen",
      due_n: "MHD pr\xFCfen \xB7 {n}",
      stock_n: "{n} Artikel",
      how_to: "Bedienung",
      bin_hint: "Zum Aussortieren einen Artikel hierher ziehen. Das l\xE4sst sich r\xFCckg\xE4ngig machen.",
      no_places: "Kein passender Lagerort. Pr\xFCfe die Karteneinstellungen.",
      pantry_changed: "Der Artikel wurde ge\xE4ndert. Bitte schlie\xDFe die Details und \xF6ffne ihn erneut.",
      pantry_wish_hint: "Nach links wischen oder in den Wagen ziehen sendet einen Wunsch. Nach rechts wischen zieht ein St\xFCck ab.",
      date_hint: "Gr\xFCn bedeutet mehr als drei Tage bis zum Mindesthaltbarkeitsdatum. Gelb steht f\xFCr heute oder die n\xE4chsten drei Tage. Rot markiert ein \xFCberschrittenes Datum. Der Bestand bleibt unver\xE4ndert.",
      pantry: "Vorrat",
      bin: "Aussortieren",
      reorder: "Nachbestellen",
      add_item: "Dazu",
      unsorted: "Ohne Fach",
      moved: "{name} \u2192 {place}",
      removed: "{name} aussortiert",
      low_n: "Knapp oder leer \xB7 {n}",
      all: "Alle",
      status_ok: "Da",
      status_low: "Knapp",
      status_empty: "Leer",
      status_ordered: "Bestellt",
      qty: "Anzahl",
      place: "Ort",
      compartment: "Fach",
      remove: "Aussortieren",
      save: "Speichern",
      name: "Name",
      add_title: "In den Vorrat",
      from_picnic: "Von Picnic",
      just_name: "Nur den Namen",
      photo: "Foto",
      scan_title: "Foto-Inventur",
      scan_hint: "W\xE4hle das Fach auf dem Foto. Die KI kann Produkte \xFCbersehen. Lass das H\xE4kchen bei Teilaufnahmen weg.",
      scan_replace: "Im gew\xE4hlten Bereich alles als leer markieren, was die KI nicht erkennt",
      scanning: "Sehe mir das Foto an \u2026",
      scan_done: "{n} Produkte erkannt",
      drag_hint: "Zum Umr\xE4umen oder Aussortieren einen Artikel festhalten und ziehen. Nach rechts wischen zieht ein St\xFCck ab. Nach links wischen setzt den Bestand auf null und legt ein St\xFCck in den Wagen.",
      pantry_empty: "Leer \u2013 mit + oder per Foto etwas eintragen.",
      one_less: "{name}: noch {n}",
      used_up: "{name} ist aufgebraucht",
      ed_locations: "Orte (leer = alle)",
      ed_title: "Titel",
      ed_height: "H\xF6he (CSS, z. B. 80vh)",
      ed_hidden: "Ausgeblendete Abteilungen",
      ed_per_shelf: "Produkte pro Regalboden",
      ed_animations: "Animationen (auf langsamen Displays abschalten)",
      ed_budget: "Wochenbudget (Zahl oder Helfer, z. B. input_number.einkauf_budget)",
      ed_wish_mode: "Wunsch-Modus: Antippen ist ein Wunsch statt ein Kauf (f\xFCr Kinder)",
      ed_location: "Ort (leer = alle)",
      ed_tabs: "Reiter zeigen",
      ed_entry: "Picnic-Markt-Eintrag (nur bei mehreren Konten)"
    }
  };

  // frontend/src/version.js
  var VERSION = "0.11.0", ORIGIN = "pm-95c3ba3f1ee9", COPYRIGHT = "\xA9 2026 Flakigel, alle Rechte vorbehalten \xB7 Picnic Market for Home Assistant \xB7 github.com/Flakigel/ha-picnic-market";

  // frontend/src/shared.js
  var DOMAIN = "picnic_market", esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c2) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c2]), lang = (hass) => {
    let l2 = String(hass && (hass.locale?.language || hass.language) || "en").slice(0, 2);
    return STRINGS[l2] ? l2 : "en";
  }, t = (hass, key, vars = {}) => ((STRINGS[lang(hass)] || STRINGS.en)[key] ?? STRINGS.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? ""), money = (hass, value) => {
    if (value == null || value === "" || isNaN(value)) return "";
    try {
      return new Intl.NumberFormat(hass?.locale?.language || "de", { style: "currency", currency: "EUR" }).format(Number(value));
    } catch {
      return Number(value).toFixed(2).replace(".", ",") + " \u20AC";
    }
  }, vibrate = (pattern) => {
    try {
      navigator.vibrate && navigator.vibrate(pattern);
    } catch {
    }
  }, readJSON = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch {
      return null;
    }
  }, writeJSON = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }, applyPatch = (items, patch) => {
    let byUid = new Map(items.map((i) => [i.uid, i]));
    (patch.remove || []).forEach((uid) => byUid.delete(uid));
    let added = [];
    return (patch.upsert || []).forEach((i) => {
      byUid.has(i.uid) || added.push(i.uid), byUid.set(i.uid, i);
    }), (patch.order || [...items.map((i) => i.uid).filter((uid) => byUid.has(uid)), ...added]).map((uid) => byUid.get(uid)).filter(Boolean);
  }, SIGN_SECONDS = 7 * 86400, SIGN_REUSE_MS = 5 * 864e5, SIGNED_KEY = "picnic-market:signed", signed = null, signing = /* @__PURE__ */ new Map(), signedPath = (hass, path6, onReady) => {
    if (!signed) {
      signed = readJSON(SIGNED_KEY) || {};
      let now = Date.now();
      Object.keys(signed).forEach((p2) => {
        now - signed[p2].t < SIGN_REUSE_MS || delete signed[p2];
      });
    }
    let hit = signed[path6];
    return hit ? hit.url : (signing.has(path6) || signing.set(path6, hass.callWS({ type: "auth/sign_path", path: path6, expires: SIGN_SECONDS }).then((r2) => (signed[path6] = { url: r2.path, t: Date.now() }, writeJSON(SIGNED_KEY, signed), r2.path)).finally(() => signing.delete(path6))), signing.get(path6).then(() => onReady && onReady(), () => {
    }), "");
  }, shrinkPhoto = async (file, max = 1600) => {
    try {
      let bmp = await createImageBitmap(file), scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
      if (scale === 1 && file.size < 15e5) return file;
      let canvas = document.createElement("canvas");
      canvas.width = Math.round(bmp.width * scale), canvas.height = Math.round(bmp.height * scale), canvas.getContext("2d").drawImage(bmp, 0, 0, canvas.width, canvas.height);
      let blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
      return blob && blob.size < file.size ? blob : file;
    } catch {
      return file;
    }
  }, hubs = /* @__PURE__ */ new Map(), Hub = class {
    constructor(entryId) {
      this.entryId = entryId, this.cards = /* @__PURE__ */ new Set(), this.searchCache = /* @__PURE__ */ new Map(), this._unsub = null, this._detachTimer = null, this._delta = !0, this._storeKey = `picnic-market:state:${entryId || ""}`;
      let saved = readJSON(this._storeKey);
      this.state = saved && saved.state && saved.hashes ? saved.state : null, this._hashes = this.state ? saved.hashes : null;
    }
    attach(card, hass) {
      clearTimeout(this._detachTimer), this._detachTimer = null, this.hass = hass, this.cards.add(card), this.state && card.picnicState(this.state), this._connect();
    }
    detach(card) {
      this.cards.delete(card), !this.cards.size && this._unsub && this._detachTimer === null && (this._detachTimer = setTimeout(() => {
        if (this._detachTimer = null, this.cards.size || !this._unsub) return;
        let unsub = this._unsub;
        this._unsub = null, unsub.then((stop) => stop()).catch(() => {
        });
      }, 5e3));
    }
    _connect() {
      if (!this.cards.size || this._unsub || !this.hass?.connection) return;
      let msg = { type: `${DOMAIN}/subscribe` };
      this.entryId && (msg.entry_id = this.entryId), this._delta && (msg.delta = !0, this._hashes && (msg.known = this._hashes));
      let unsub = this.hass.connection.subscribeMessage((update) => this._receive(update), msg);
      this._unsub = unsub, unsub.catch((err) => {
        if (this._unsub === unsub) {
          if (this._unsub = null, this._delta && /invalid_format|extra keys/i.test(`${err?.code} ${err?.message}`)) {
            this._delta = !1, this._connect();
            return;
          }
          this.cards.forEach((c2) => c2.picnicError && c2.picnicError(err));
        }
      });
    }
    /** Full snapshot (older integration) or an update with only the changed parts. */
    _receive(update) {
      let state;
      if (!update.hashes)
        state = update;
      else {
        let { hashes, pantry_patch: patch, ...parts } = update;
        state = { ...this.state || {}, ...parts }, patch && (state.pantry = applyPatch(this.state?.pantry || [], patch)), this._hashes = hashes;
      }
      this.state = state, this.cards.forEach((c2) => c2.picnicState(state)), update.hashes && this._save();
    }
    _save() {
      clearTimeout(this._saveTimer), this._saveTimer = setTimeout(() => writeJSON(this._storeKey, { state: this.state, hashes: this._hashes }), 1e3);
    }
    call(type, data = {}) {
      let msg = { type: `${DOMAIN}/${type}`, ...data };
      return this.entryId && (msg.entry_id = this.entryId), this.hass.callWS(msg);
    }
    /** Search with a short-lived cache (memory + localStorage, 6 h) so shelves fill instantly. */
    async search(term, limit = 12) {
      let key = `${term.toLowerCase()}|${limit}`, mem = this.searchCache.get(key);
      if (mem && Date.now() - mem.t < 6 * 36e5) return mem.p;
      try {
        let stored = JSON.parse(localStorage.getItem(`picnic-market:${key}`) || "null");
        if (stored && Date.now() - stored.t < 6 * 36e5)
          return this.searchCache.set(key, stored), stored.p;
      } catch {
      }
      let result = await queue(() => this.call("search", { term, limit })), entry = { t: Date.now(), p: result.products || [] };
      this.searchCache.set(key, entry);
      try {
        localStorage.setItem(`picnic-market:${key}`, JSON.stringify(entry));
      } catch {
      }
      return entry.p;
    }
  }, hub = (entryId) => {
    let key = entryId || "";
    return hubs.has(key) || hubs.set(key, new Hub(entryId)), hubs.get(key);
  }, waiting = [], running = 0, queue = (fn) => new Promise((resolve, reject) => {
    waiting.push({ fn, resolve, reject }), pump();
  }), pump = () => {
    for (; running < 2 && waiting.length; ) {
      let job = waiting.shift();
      running++, Promise.resolve().then(job.fn).then(job.resolve, job.reject).finally(() => {
        running--, pump();
      });
    }
  }, reported = /* @__PURE__ */ new Map(), reports = 0, fingerprint = (text) => {
    let h = 5381;
    for (let i = 0; i < text.length; i++) h = (h << 5) + h + text.charCodeAt(i) >>> 0;
    return h.toString(16).padStart(8, "0");
  }, randomId = () => {
    try {
      return crypto.randomUUID();
    } catch {
      return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    }
  }, device = () => {
    let ua = navigator.userAgent || "";
    return `${/iPhone|iPad|iPod/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS/.test(ua) ? "Mac" : /Linux/.test(ua) ? "Linux" : "?"}${/Home ?Assistant/i.test(ua) ? " HA-App" : ""} ${window.innerWidth}x${window.innerHeight}@${window.devicePixelRatio || 1}`;
  }, clean = (value) => JSON.parse(JSON.stringify(value ?? {}, (k, v) => /token|passw|secret|auth|cookie/i.test(k) ? "***" : typeof v == "string" ? v.replace(/(access_token|authSig|token|password)=[^&\s"']+/gi, "$1=***").replace(/eyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]+/g, "***") : v)), report = (quelle, stufe, text, details = {}, art2 = "fehler") => {
    try {
      text = clean({ t: String(text || "").slice(0, 300) }).t;
      let muster = fingerprint(`${quelle}|${text.replace(/\d+/g, "#")}`), now = Date.now();
      if (now - (reported.get(muster) || 0) < 6e4 || reports >= 30) return;
      reported.set(muster, now), reports++;
      let target = [...hubs.values()].find((h) => h.hass);
      if (!target) return;
      let more = clean({ ...details, muster, ua: (navigator.userAgent || "").slice(0, 160), mem: navigator.deviceMemory || null });
      JSON.stringify(more).length > 8e3 && (more = { muster, cut: JSON.stringify(more).slice(0, 7e3) }), target.call("client/log", { info: {
        vertrag: "p1",
        kennung: randomId(),
        art: art2,
        stufe,
        quelle: `picnic_market/${quelle}`,
        text,
        version: VERSION,
        zeit: (/* @__PURE__ */ new Date()).toISOString(),
        geraet: device(),
        details: more
      } }).catch(() => {
      });
    } catch {
    }
  }, OURS = /picnic-market/;
  window.__picnicMarketReports || (window.__picnicMarketReports = !0, window.addEventListener("error", (e2) => {
    let stack = String(e2.error?.stack || "");
    !OURS.test(e2.filename || "") && !OURS.test(stack) || report("karte", "fehler", e2.message || String(e2.error), { where: `${(e2.filename || "").split("/").pop().split("?")[0]}:${e2.lineno}:${e2.colno}`, stack: stack.slice(0, 600) });
  }), window.addEventListener("unhandledrejection", (e2) => {
    let stack = String(e2.reason?.stack || "");
    OURS.test(stack) && report("karte", "fehler", e2.reason?.message || String(e2.reason), { promise: !0, stack: stack.slice(0, 600) });
  }));
  var PicnicBaseCard = class extends HTMLElement {
    setConfig(config) {
      this._config = { ...this.constructor.defaults(), ...config || {} }, this.shadowRoot && this._render();
    }
    set hass(hass) {
      let first = !this._hass;
      this._hass = hass, this.shadowRoot || (this.attachShadow({ mode: "open" }), this._build()), this._box && !this._box.dataset.origin && (this._box.dataset.origin = ORIGIN, this._box.style.setProperty("--pm-origin", `'${ORIGIN}'`)), this._box.classList.toggle("dark", !!hass.themes?.darkMode), first || !this._hub ? (this._hub = hub(this._config.entry_id), this.isConnected && this._hub.attach(this, hass)) : this._hub.hass = hass, first && this._render();
    }
    get hass() {
      return this._hass;
    }
    connectedCallback() {
      this._hub && this._hass && this._hub.attach(this, this._hass);
    }
    disconnectedCallback() {
      this._hub && this._hub.detach(this);
    }
    picnicState(state) {
      let previous = this._state;
      this._state = state, this._stateChanged(previous, state);
    }
    picnicError(err) {
      /unknown command|not_loaded/i.test(err?.code || err?.message || "") ? this._missing = !0 : report(this.localName.replace(/^picnic-|-card$/g, ""), "warnung", `Verbindung: ${err?.code || ""} ${err?.message || err}`.trim()), this._render();
    }
    t(key, vars) {
      return t(this._hass, key, vars);
    }
    money(v) {
      return money(this._hass, v);
    }
    toast(text, { error = !1, action = null, actionLabel = "" } = {}) {
      let el = this.shadowRoot.getElementById("toast");
      el.innerHTML = `<span>${esc(text)}</span>${action ? `<button>${esc(actionLabel)}</button>` : ""}`, el.classList.toggle("error", error), el.hidden = !1, el.classList.remove("in"), el.offsetWidth, el.classList.add("in"), action && (el.querySelector("button").onclick = () => {
        el.hidden = !0, action();
      }), clearTimeout(this._toastTimer), this._toastTimer = setTimeout(() => {
        el.hidden = !0;
      }, action ? 6e3 : 2600);
    }
    sheet(html, onReady) {
      let el = this.shadowRoot.getElementById("sheet");
      el.innerHTML = `<div class="sheet-in" role="dialog"><button class="sheet-x" aria-label="${esc(this.t("close"))}">\u2715</button>${html}</div>`, el.hidden = !1, el.onclick = (e2) => {
        (e2.target === el || e2.target.closest(".sheet-x")) && this.closeSheet();
      }, onReady && onReady(el.querySelector(".sheet-in"));
    }
    closeSheet() {
      let el = this.shadowRoot.getElementById("sheet");
      el.hidden = !0, el.innerHTML = "";
    }
    async run(promise, okText) {
      try {
        let result = await promise;
        return okText && this.toast(okText), vibrate([10, 40, 10]), result;
      } catch (err) {
        throw this.toast(this.t("failed", { error: err?.message || err }), { error: !0 }), err;
      }
    }
    /** Wish dashboards show quantities without controls that edit the shared cart. */
    showCart() {
      let draw = () => {
        let cart = this._state?.cart || { lines: [] }, rows2 = (cart.lines || []).map((l2) => `
        <div class="cart-row">
          ${l2.image ? `<img src="${esc(l2.image)}" alt="" loading="lazy">` : '<span class="cart-ph">\u{1F6CD}\uFE0F</span>'}
          <div class="cart-name">${esc(l2.name)}<small>${esc(l2.unit || "")}</small></div>
          ${this._config?.wish_mode ? `<b>\xD7 ${esc(l2.count)}</b>` : `<div class="stepper"><button data-minus="${esc(l2.id)}" aria-label="${esc(this.t("less"))}">\u2212</button><b>${esc(l2.count)}</b><button data-plus="${esc(l2.id)}" aria-label="${esc(this.t("more"))}">+</button></div>`}
          <span class="cart-price">${this.money(l2.price)}</span>
        </div>`).join("");
        return `<h3>${esc(this.t("cart"))} <span class="muted">${cart.count ?? "\u2013"} \xB7 ${this.money(cart.total)}</span></h3>
        <div class="cart-list">${rows2 || `<p class="muted">${esc(this.t("cart_empty"))}</p>`}</div>
        <p class="muted small">${esc(this.t(this._config?.wish_mode ? "wish_cart_hint" : "checkout_hint"))}</p>`;
      };
      this.sheet(draw(), (root) => {
        this._config?.wish_mode || root.addEventListener("click", async (e2) => {
          if (this._config?.wish_mode) return;
          let minus = e2.target.closest("[data-minus]"), plus = e2.target.closest("[data-plus]");
          if (!minus && !plus) return;
          e2.stopPropagation();
          let id = (minus || plus).dataset.minus || (minus || plus).dataset.plus;
          if (await this.run(minus ? this._hub.call("cart/remove", { product_id: id }) : this._hub.call("cart/add", { product_id: id })).catch(() => {
          }), !root.isConnected) return;
          let key = minus ? "minus" : "plus", keepFocus = root.contains(this.shadowRoot.activeElement);
          root.innerHTML = `<button class="sheet-x" aria-label="${esc(this.t("close"))}">\u2715</button>${draw()}`, keepFocus && ([...root.querySelectorAll(`[data-${key}]`)].find((button) => button.dataset[key] === id) || root.querySelector(".sheet-x")).focus({ preventScroll: !0 });
        });
      });
    }
    addToCart(product, el) {
      return el && el.classList.add("busy"), this.run(
        this._hub.call("cart/add", {
          ...product.product_id || product.id && !String(product.id).startsWith("name:") ? { product_id: product.product_id || product.id } : { name: product.name },
          image: product.image || null,
          remember_as: product.remember_as || void 0
        }),
        this.t("added", { name: product.name })
      ).finally(() => {
        el && (el.classList.remove("busy"), el.classList.remove("ok"), el.offsetWidth, el.classList.add("ok"), setTimeout(() => el.classList.remove("ok"), 1400));
      });
    }
    // Hooks for subclasses
    static defaults() {
      return {};
    }
    _build() {
    }
    _render() {
    }
    _stateChanged() {
      this._render();
    }
  }, memoryStore = /* @__PURE__ */ new Map(), dbPromise = null, openDb = () => (dbPromise || (dbPromise = new Promise((resolve) => {
    try {
      let req = indexedDB.open("picnic-market", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("kv"), req.onsuccess = () => resolve(req.result), req.onerror = () => resolve(null), req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  })), dbPromise), deviceGet = async (key) => {
    let db = await openDb();
    return db ? new Promise((resolve) => {
      try {
        let req = db.transaction("kv").objectStore("kv").get(key);
        req.onsuccess = () => resolve(req.result), req.onerror = () => resolve(void 0);
      } catch {
        resolve(void 0);
      }
    }) : memoryStore.get(key);
  }, deviceSet = async (key, value) => {
    let db = await openDb();
    if (!db) {
      memoryStore.set(key, value);
      return;
    }
    await new Promise((resolve) => {
      try {
        let tx = db.transaction("kv", "readwrite");
        tx.objectStore("kv").put(value, key), tx.oncomplete = resolve, tx.onerror = resolve, tx.onabort = resolve;
      } catch {
        resolve();
      }
    });
  };

  // frontend/src/editors.js
  var BaseEditor = class extends HTMLElement {
    setConfig(config) {
      this._config = { ...config }, this._draw();
    }
    set hass(hass) {
      this._hass = hass, this._draw();
    }
    _schema() {
      return [];
    }
    _draw() {
      !this._hass || !this._config || (this._form || (this._form = document.createElement("ha-form"), this._form.computeLabel = (s) => t(this._hass, s.label_key || s.name), this._form.addEventListener("value-changed", (e2) => {
        let config = { ...e2.detail.value };
        Object.keys(config).forEach((k) => {
          (config[k] === "" || Array.isArray(config[k]) && !config[k].length) && delete config[k];
        }), this._config = config, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: !0, composed: !0 }));
      }), this.appendChild(this._form)), this._form.hass = this._hass, this._form.schema = this._schema(), this._form.data = this._config);
    }
  }, ENTRY = { name: "entry_id", label_key: "ed_entry", selector: { config_entry: { integration: "picnic_market" } } }, MarketEditor = class extends BaseEditor {
    setConfig(config) {
      super.setConfig({ start_in_3d: !0, ...config });
    }
    _schema() {
      let l2 = lang(this._hass);
      return [
        { name: "title", label_key: "ed_title", selector: { text: {} } },
        { name: "height", label_key: "ed_height", selector: { text: {} } },
        { name: "per_shelf", label_key: "ed_per_shelf", selector: { number: { min: 2, max: 20, mode: "box" } } },
        { name: "start_in_3d", label_key: "ed_3d", selector: { boolean: {} } },
        { name: "animations", label_key: "ed_animations", selector: { boolean: {} } },
        { name: "budget", label_key: "ed_budget", selector: { text: {} } },
        { name: "wish_mode", label_key: "ed_wish_mode", selector: { boolean: {} } },
        { name: "hidden", label_key: "ed_hidden", selector: { select: {
          multiple: !0,
          mode: "list",
          options: Object.entries(DEPARTMENTS).map(([value, d]) => ({ value, label: `${d.emoji} ${d.label[l2] || d.label.en}` }))
        } } },
        ENTRY
      ];
    }
  }, SearchEditor = class extends BaseEditor {
    _schema() {
      return [
        { name: "title", label_key: "ed_title", selector: { text: {} } },
        { name: "height", label_key: "ed_height", selector: { text: {} } },
        { name: "tabs", label_key: "ed_tabs", selector: { select: { multiple: !0, mode: "list", options: ["search", "offers", "staples"].map((value) => ({ value, label: t(this._hass, `tab_${value}`) })) } } },
        ENTRY
      ];
    }
  }, PantryEditor = class extends BaseEditor {
    _schema() {
      let locations = (hub(this._config?.entry_id).state?.locations || []).map((l2) => l2.name);
      return [
        { name: "title", label_key: "ed_title", selector: { text: {} } },
        { name: "locations", label_key: "ed_locations", selector: locations.length ? { select: { options: locations, multiple: !0, custom_value: !0, mode: "list" } } : { text: { multiple: !0 } } },
        { name: "height", label_key: "ed_height", selector: { text: {} } },
        { name: "wish_mode", label_key: "ed_wish_mode", selector: { boolean: {} } },
        ENTRY
      ];
    }
  }, registerEditors = () => {
    [["picnic-market-card-editor", MarketEditor], ["picnic-search-card-editor", SearchEditor], ["picnic-pantry-card-editor", PantryEditor]].forEach(([name, cls]) => {
      customElements.get(name) || customElements.define(name, cls);
    });
  };

  // frontend/src/drag.js
  var HOLD_MS = 280, TAP_MS = 600, SLOP_TOUCH = 10, SLOP_MOUSE = 6, MARGIN = 28, SWIPE_MIN = 70, DragController = class {
    /**
     * @param {HTMLElement} root   positioned container (ghost lives here)
     * @param {object} opts        { items, item(el), visual(item), targets(), onTap(item, el), onDrop(item, el, target),
     *                               onStart(item), onSwipe(item, el, 'left'|'right') – touch only }
     */
    constructor(root, opts) {
      this.root = root, this.o = opts, this.down = null, this.drag = null, root.addEventListener("pointerdown", (e2) => this._down(e2)), root.addEventListener("pointermove", (e2) => this._move(e2)), root.addEventListener("pointerup", (e2) => this._up(e2)), root.addEventListener("pointercancel", () => this.cancel()), root.addEventListener("touchmove", (e2) => {
        (this.drag || this.swipe) && e2.preventDefault();
      }, { passive: !1 }), root.addEventListener("contextmenu", (e2) => {
        e2.target.closest(this.o.items) && e2.preventDefault();
      });
    }
    get active() {
      return !!this.drag;
    }
    _down(e2) {
      let el = e2.target.closest(this.o.items);
      if (!el || el.classList.contains("placeholder") || e2.button && e2.button > 0 || e2.target.closest("button:not([data-drag])")) return;
      this.cancel();
      let mouse = e2.pointerType === "mouse";
      this.down = { el, x: e2.clientX, y: e2.clientY, id: e2.pointerId, t: Date.now(), mouse }, mouse || (this.down.timer = setTimeout(() => this._pick(), HOLD_MS)), el.classList.add("pressed");
    }
    _move(e2) {
      let d = this.down;
      if (!(!d || e2.pointerId !== d.id)) {
        if (this.swipe) {
          this._swipeMove(e2.clientX - d.x);
          return;
        }
        if (!this.drag) {
          let dx = e2.clientX - d.x, dy = e2.clientY - d.y, dist = Math.hypot(dx, dy);
          if (d.mouse && dist > SLOP_MOUSE) this._pick();
          else if (!d.mouse && this.o.onSwipe && Math.abs(dx) > SLOP_TOUCH && Math.abs(dx) > Math.abs(dy) * 1.5) {
            clearTimeout(d.timer), this.swipe = { dx: 0 }, d.el.classList.add("swiping"), this._swipeMove(dx);
            return;
          } else if (!d.mouse && dist > SLOP_TOUCH) {
            this.cancel();
            return;
          } else return;
          if (!this.drag) return;
        }
        this._place(e2.clientX, e2.clientY), this._hover(this._targetAt(e2.clientX, e2.clientY));
      }
    }
    _swipeMove(dx) {
      let el = this.down.el;
      this.swipe.dx = dx, el.style.transform = `translateX(${Math.max(-140, Math.min(140, dx))}px)`, el.classList.toggle("to-right", dx > 0), el.classList.toggle("to-left", dx < 0), el.classList.toggle("sw-right", dx > SWIPE_MIN), el.classList.toggle("sw-left", dx < -SWIPE_MIN);
    }
    _endSwipe() {
      let el = this.down.el;
      el.classList.remove("swiping", "to-left", "to-right", "sw-left", "sw-right", "pressed"), el.style.transform = "";
      let dx = this.swipe.dx;
      return this.swipe = null, dx;
    }
    _pick() {
      let d = this.down;
      if (!d || this.drag) return;
      let item = this.o.item(d.el);
      if (!item) return;
      this.drag = { item, el: d.el, target: null };
      try {
        d.el.setPointerCapture(d.id);
      } catch {
      }
      d.el.classList.add("lifted"), this.root.classList.add("dragging");
      let ghost = document.createElement("div");
      ghost.className = "ghost";
      let v = this.o.visual ? this.o.visual(item) : { image: item.image, emoji: "\u{1F6CD}\uFE0F" };
      ghost.innerHTML = v.image ? `<img src="${esc(v.image)}" alt="">` : `<span>${esc(v.emoji || "\u{1F6CD}\uFE0F")}</span>`, this.root.appendChild(ghost), this.ghost = ghost, this._place(d.x, d.y), this.o.onStart && this.o.onStart(item), vibrate(15);
    }
    _place(x, y) {
      if (!this.ghost) return;
      let r2 = this.root.getBoundingClientRect();
      this.ghost.style.transform = `translate(${x - r2.left - 40}px, ${y - r2.top - 40}px)`;
    }
    _targetAt(x, y) {
      let best = null;
      for (let target of this.o.targets()) {
        if (!target.el || target.el.offsetParent === null) continue;
        let r2 = target.el.getBoundingClientRect(), m = target.margin ?? MARGIN;
        x > r2.left - m && x < r2.right + m && y > r2.top - m && y < r2.bottom + m && (!best || r2.width * r2.height < best.area) && (best = { ...target, area: r2.width * r2.height });
      }
      return best;
    }
    _hover(target) {
      let prev = this.drag.target;
      prev && (!target || prev.el !== target.el) && prev.el.classList.remove("drop-hover"), target && target.el.classList.add("drop-hover"), this.drag.target = target;
    }
    _up(e2) {
      let d = this.down;
      if (!d || e2.pointerId !== d.id) return;
      if (clearTimeout(d.timer), d.el.classList.remove("pressed"), this.swipe) {
        let dx = this._endSwipe();
        if (this.down = null, Math.abs(dx) > SWIPE_MIN) {
          let item = this.o.item(d.el);
          item && this.o.onSwipe(item, d.el, dx > 0 ? "right" : "left");
        }
        return;
      }
      if (this.drag) {
        let { item, el } = this.drag, target = this._targetAt(e2.clientX, e2.clientY);
        this._finish(target), target && this.o.onDrop(item, el, target);
        return;
      }
      if (this.down = null, Date.now() - d.t < TAP_MS && Math.hypot(e2.clientX - d.x, e2.clientY - d.y) < SLOP_TOUCH && this.o.onTap) {
        let item = this.o.item(d.el);
        item && this.o.onTap(item, d.el);
      }
    }
    _finish(target) {
      let { el } = this.drag;
      this.drag.target && this.drag.target.el.classList.remove("drop-hover");
      let ghost = this.ghost;
      if (this.ghost = null, ghost)
        if (target) {
          let r2 = this.root.getBoundingClientRect(), t2 = target.el.getBoundingClientRect();
          ghost.classList.add("fly"), ghost.style.transform = `translate(${t2.left - r2.left + t2.width / 2 - 40}px, ${t2.top - r2.top + t2.height / 2 - 40}px) scale(.25)`, ghost.style.opacity = "0", setTimeout(() => ghost.remove(), 450);
        } else ghost.remove();
      el.classList.remove("lifted"), this.root.classList.remove("dragging"), this.drag = null, this.down = null;
    }
    cancel() {
      let d = this.down;
      d && (clearTimeout(d.timer), d.el.classList.remove("pressed"), this.swipe && this._endSwipe(), this.drag && this._finish(null), this.down = null);
    }
  }, flyTo = (root, fromEl, toEl, image, emoji = "\u{1F6CD}\uFE0F") => {
    if (!toEl || toEl.offsetParent === null) return;
    let r2 = root.getBoundingClientRect(), a = fromEl.getBoundingClientRect(), z = toEl.getBoundingClientRect(), g2 = document.createElement("div");
    g2.className = "ghost", g2.innerHTML = image ? `<img src="${esc(image)}" alt="">` : `<span>${esc(emoji)}</span>`, g2.style.transform = `translate(${a.left - r2.left + a.width / 2 - 40}px, ${a.top - r2.top + 10}px)`, root.appendChild(g2), requestAnimationFrame(() => requestAnimationFrame(() => {
      g2.classList.add("fly"), g2.style.transform = `translate(${z.left - r2.left + z.width / 2 - 40}px, ${z.top - r2.top + z.height / 2 - 40}px) scale(.2)`, g2.style.opacity = "0";
    })), setTimeout(() => g2.remove(), 500);
  };

  // frontend/src/market-catalog.js
  var ANCHORS = !!(window.CSS && window.CSS.supports && window.CSS.supports("overflow-anchor", "auto")), MarketCatalog = class {
    // One category (or the offers of one department): everything at once, drawn shelf by shelf
    // in small steps so a slow display stays responsive.
    // The old look: one shelf per category, shelf below shelf. A shelf is filled when it scrolls into reach.
    _allShelves() {
      let a = this._all, token = this._token, sc = this.shadowRoot.getElementById("body"), body = this.shadowRoot.getElementById("allbody");
      a.data = {}, a.shown = /* @__PURE__ */ new Set(), a.wait = {};
      let per = Math.max(2, Math.floor(((sc.clientWidth || 360) - 30) / 122)), tall = (x) => 34 + Math.max(1, Math.ceil(x.count / per)) * 206, empty = (x) => `<div class="rail"><span>${esc(x.label || "")}</span></div><div class="shelfrow w ghost"></div>`;
      body.innerHTML = a.sections.map((x) => `<section class="board" data-board="${100 + x.i}" data-sec-i="${x.i}" style="min-height:${tall(x)}px">${empty(x)}</section>`).join(""), this._io && this._io.disconnect();
      let boards = [...body.querySelectorAll("[data-sec-i]")];
      if (typeof IntersectionObserver > "u") {
        boards.slice(0, 4).forEach((el) => this._allFill(a, +el.dataset.secI, el, token));
        return;
      }
      this._io = new IntersectionObserver((entries) => entries.forEach((e2) => {
        let el = e2.target, i = +el.dataset.secI;
        clearTimeout(a.wait[i]), e2.isIntersecting ? a.shown.has(i) || (a.wait[i] = setTimeout(() => {
          token === this._token && this._all === a && this._allFill(a, i, el, token);
        }, 120)) : a.shown.has(i) && (a.wait[i] = setTimeout(() => {
          token !== this._token || this._all !== a || !a.shown.has(i) || (a.shown.delete(i), el.style.minHeight = `${el.offsetHeight}px`, this._rowIo && el.querySelectorAll("[data-vrow]").forEach((r2) => this._rowIo.unobserve(r2)), el.innerHTML = empty(a.sections.find((x) => x.i === i)));
        }, 1500));
      }), { root: sc, rootMargin: "600px 0px" }), boards.forEach((el) => this._io.observe(el)), this._trail("shelves", { sections: a.sections.length, total: a.total });
    }
    // A whole department: read from the device if the copy there is the one Home Assistant has now,
    // otherwise downloaded once in one piece and stored on the device. After that nothing is loaded while you browse.
    _bundle(id, updated) {
      this._bundles = this._bundles || /* @__PURE__ */ new Map();
      let have = this._bundles.get(id);
      if (have && have.updated === updated) return have.promise;
      let promise = (async () => {
        let key = `dept:${this._config.entry_id || ""}:${id}`, copy = null;
        try {
          copy = await deviceGet(key);
        } catch {
        }
        if (copy && copy.updated === updated && Array.isArray(copy.sections)) return copy;
        let fresh = await this._hub.call("catalog/all", { dept: id });
        return !fresh || !Array.isArray(fresh.sections) || !fresh.sections.length ? null : (deviceSet(key, fresh), fresh);
      })().catch(() => null);
      this._bundles.set(id, { updated, promise });
      for (let k of [...this._bundles.keys()].slice(0, -2)) this._bundles.delete(k);
      return promise;
    }
    // The products of one shelf.
    _allData(a, i) {
      if (!a.data[i]) {
        let meta = a.sections.find((x) => x.i === i), hidden = new Set(this._state?.excluded || []), single = () => this._hub.call("catalog/page", { ...a.offers ? { dept: meta.key, promo: !0 } : { dept: a.id, section: i }, offset: 0, limit: 2e3 }).then((page) => page.products.filter((p2) => !p2.excluded), () => (delete a.data[i], null));
        a.data[i] = a.offers ? single() : this._bundle(a.id, a.updated).then((b) => b && b.sections[i] ? b.sections[i].products.filter((p2) => !hidden.has(p2.id)) : single());
      }
      return a.data[i];
    }
    async _allFill(a, i, el, token) {
      if (a.shown.has(i)) return;
      a.shown.add(i);
      let meta = a.sections.find((x) => x.i === i), items = await this._allData(a, i);
      if (token !== this._token || this._all !== a || !a.shown.has(i)) return;
      let board = items ? { label: meta.label || "", items, wrap: !0 } : { label: meta.label || "", items: [], error: !0 }, sc = this.shadowRoot.getElementById("body"), before = el.offsetHeight, above = el.getBoundingClientRect().bottom < sc.getBoundingClientRect().top;
      el.innerHTML = this._boardHtml(board, 100 + i), el.style.minHeight = "", above && !ANCHORS && (sc.scrollTop += el.offsetHeight - before), this._trail("filled", { n: a.shown.size });
    }
    // A sign above the shelves leads straight to its shelf.
    _allSection(i) {
      this.shadowRoot.querySelector(`#allbody [data-board="${100 + i}"]`)?.scrollIntoView({ block: "start" });
    }
    _backLabel(text) {
      this.shadowRoot.getElementById("back").textContent = `\u2039 ${text}`, this.shadowRoot.getElementById("back2").setAttribute("aria-label", text);
    }
    // A note on the device about where in the market you are. It is removed when you come back to the market.
    // If the page dies in a department (a phone that runs out of memory closes it without a word), the note
    // is still there at the next start and is handed to Home Assistant, so the cause can be found.
    _trail(step, extra) {
      try {
        let key = "picnic-market:trail";
        if (step === null) {
          localStorage.removeItem(key), this._trailNow = null;
          return;
        }
        this._trailNow = { ...this._trailNow || {}, ...extra || {}, step, t: Date.now() }, localStorage.setItem(key, JSON.stringify(this._trailNow));
      } catch {
      }
    }
    _trailReport() {
      try {
        if (!this._trailRead) {
          this._trailRead = !0;
          let key = "picnic-market:trail", left2 = JSON.parse(localStorage.getItem(key) || "null");
          localStorage.removeItem(key), left2 && Date.now() - left2.t < 3 * 24 * 36e5 && (this._left = left2);
        }
        if (!this._left || !this._hub || !this._state) return;
        let left = this._left;
        this._left = null, report(
          "market",
          "fehler",
          `Seite beendet in Abteilung ${left.dept || "?"} (Schritt ${left.step})`,
          { ...left, lost: !0, ago_s: Math.round((Date.now() - left.t) / 1e3) }
        );
      } catch {
      }
    }
    // Once a day the card asks the integration to keep every department's catalogue fresh.
    _prepareCatalog(now = !1) {
      if (this._prepared && !now || !this._state || !this._hub) return;
      this._prepared = !0;
      let key = "picnic-market:catalog-prepared";
      try {
        if (!now && Date.now() - +(localStorage.getItem(key) || 0) < 20 * 36e5) return;
        localStorage.setItem(key, String(Date.now()));
      } catch {
      }
      setTimeout(async () => {
        for (let id of Object.keys(DEPARTMENTS)) {
          let d = this._dept(id);
          if (!d || this._hidden.includes(id)) continue;
          let st;
          try {
            st = await this._hub.call("catalog/status", { dept: id, shelves: this._shelves(d), prepare: !0 });
          } catch {
            return;
          }
          if (st && st.state === "ready" && st.updated && !navigator.connection?.saveData && this._view === "market")
            try {
              let key2 = `dept:${this._config.entry_id || ""}:${id}`, copy = await deviceGet(key2);
              if (!copy || copy.updated !== st.updated) {
                let fresh = await this._hub.call("catalog/all", { dept: id });
                fresh && fresh.sections && fresh.sections.length && await deviceSet(key2, fresh), await new Promise((r2) => setTimeout(r2, 400));
              }
            } catch {
            }
        }
      }, now ? 0 : 6e3);
    }
  };

  // frontend/src/styles.js
  var BASE_CSS = `
  :host { display:block; }
  ha-card { display:block; overflow:hidden; }
  .box { position:relative; display:flex; flex-direction:column; overflow:hidden;
    --floor:#e7e3db; --line:rgba(0,0,0,.06); --ink:#2b2b2b; --tile:#fff; --accent:#2e7d32;
    background:var(--floor); color:var(--ink); font-family:var(--ha-font-family-body, var(--paper-font-body1_-_font-family, system-ui, sans-serif));
    -webkit-tap-highlight-color:transparent; }
  .box.dark { --floor:#2a2c2f; --line:rgba(255,255,255,.06); --ink:#ececec; --tile:#f7f7f7; }
  [hidden] { display:none !important; }
  button { font:inherit; color:inherit; }
  .head { display:flex; align-items:center; gap:10px; padding:10px 12px; background:rgba(0,0,0,.04); border-bottom:1px solid var(--line); flex:0 0 auto; min-height:44px; }
  .box.dark .head { background:rgba(255,255,255,.04); }
  .title { font-weight:700; font-size:17px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; flex:1; min-width:0; }
  .pill { border:none; border-radius:12px; padding:9px 14px; background:var(--primary-color,#03a9f4); color:#fff; cursor:pointer; font-weight:600; flex:0 0 auto; }
  .search { flex:0 1 240px; min-width:110px; }
  .search input { -webkit-appearance:none; appearance:none; width:100%; box-sizing:border-box; font:inherit; font-size:15px; padding:9px 12px;
    border-radius:12px; border:1px solid var(--line); background:rgba(255,255,255,.75); color:#222; outline:none; }
  .box.dark .search input { background:rgba(255,255,255,.1); color:#eee; }
  .body { flex:1 1 auto; overflow:auto; position:relative; overscroll-behavior:contain; }
  .hint { font-size:12px; opacity:.7; text-align:center; padding:6px 10px 10px; }
  .muted { opacity:.65; font-weight:400; }
  .small { font-size:12px; }
  .empty { padding:18px 8px 22px; font-size:13px; opacity:.7; }

  /* product tile (front view of a shelf) */
  .p { position:relative; flex:0 0 112px; width:112px; display:flex; flex-direction:column; cursor:grab; scroll-snap-align:start;
    -webkit-user-select:none; user-select:none; -webkit-touch-callout:none; touch-action:pan-x pan-y; transition:transform .15s ease, opacity .15s ease; }
  .p .img { height:104px; background:var(--tile); border-radius:10px 10px 4px 4px; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 4px rgba(0,0,0,.15); }
  .p .img img { max-width:92%; max-height:92%; object-fit:contain; pointer-events:none; -webkit-user-drag:none; }
  .p .img .emo { font-size:44px; }
  .p .name { font-size:12px; line-height:1.2; margin:5px 2px 3px; height:2.4em; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
  .p .tag { background:#fff; color:#111; border-radius:4px 4px 0 0; padding:3px 6px 4px; height:40px; box-sizing:border-box; display:flex; flex-direction:column;
    align-items:flex-start; border:1px solid rgba(0,0,0,.15); border-bottom:none; }
  .p .tag .z { display:flex; gap:5px; align-items:baseline; white-space:nowrap; }
  .p .tag b { font-size:15px; line-height:1.1; }
  .p .tag s { font-size:11px; opacity:.65; }
  .p .tag small { font-size:10px; opacity:.7; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; }
  .p .tag.promo { background:#ffe14d; }
  .p .tag.promo b { color:#d0021b; }
  .p .flag { position:absolute; top:6px; left:-4px; background:#e2231a; color:#fff; font-size:10px; font-weight:800; padding:2px 7px; border-radius:0 6px 6px 0;
    max-width:100px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; box-shadow:0 1px 3px rgba(0,0,0,.3); }
  .p .fav { position:absolute; top:2px; right:2px; width:36px; height:36px; border:none; border-radius:50%; background:rgba(255,255,255,.85); color:#b9b9b9; font-size:19px; line-height:1;
    cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 1px 3px rgba(0,0,0,.25); padding:0; }
  .p .fav.on { color:#e2231a; }
  .p .fav.pop { animation:bounce .35s; }
  .p .star { position:absolute; top:6px; right:6px; background:rgba(0,0,0,.55); color:#ffd54a; font-size:12px; width:22px; height:22px; border-radius:50%;
    display:flex; align-items:center; justify-content:center; }
  .p .x { position:absolute; top:4px; right:4px; width:26px; height:26px; border-radius:50%; border:none; background:rgba(0,0,0,.5); color:#fff; font-size:13px; cursor:pointer; }
  .p.pressed { transform:translateY(-4px) scale(1.03); }
  .p.lifted { opacity:.25; }
  .p.busy { opacity:.55; }
  .p.ok .img { box-shadow:0 0 0 3px #2e9d5b, 0 2px 4px rgba(0,0,0,.15); }
  .p.ok::after { content:'\u2713'; position:absolute; top:36px; left:50%; transform:translateX(-50%); width:36px; height:36px; border-radius:50%; background:#2e9d5b;
    color:#fff; font-size:22px; font-weight:800; display:flex; align-items:center; justify-content:center; animation:pop .45s ease; }
  .p.placeholder .img { background:rgba(0,0,0,.08); box-shadow:none; animation:pulse 1.2s ease-in-out infinite; }
  .p.placeholder .tag { opacity:.3; }

  /* cart button, ghost, toast, sheet */
  .cartbtn { position:absolute; right:14px; bottom:calc(14px + var(--lift, 0px)); z-index:5; width:88px; height:88px; border-radius:50%; border:none; cursor:pointer;
    background:radial-gradient(circle at 35% 30%, #4caf50, #2e7d32); color:#fff; display:flex; flex-direction:column; align-items:center; justify-content:center;
    box-shadow:0 6px 18px rgba(0,0,0,.35); transition:transform .15s ease, box-shadow .15s ease; }
  .cartbtn .ico { font-size:28px; line-height:1; }
  .cartbtn b { font-size:16px; line-height:1.1; }
  .cartbtn small { font-size:11px; opacity:.95; }
  .box.dragging .cartbtn { transform:scale(1.1); box-shadow:0 0 0 6px rgba(76,175,80,.35), 0 6px 18px rgba(0,0,0,.35); }
  .drop-hover { transform:scale(1.15) !important; box-shadow:0 0 0 8px rgba(76,175,80,.5), 0 8px 22px rgba(0,0,0,.35) !important; }
  .bounce { animation:bounce .5s ease; }
  .ghost { position:absolute; left:0; top:0; z-index:20; width:80px; height:80px; border-radius:14px; background:#fff; display:flex; align-items:center; justify-content:center;
    pointer-events:none; box-shadow:0 10px 24px rgba(0,0,0,.35); font-size:40px; will-change:transform; }
  .ghost img { max-width:88%; max-height:88%; object-fit:contain; }
  .ghost.fly { transition:transform .42s cubic-bezier(.4,0,.2,1), opacity .42s ease; }
  .toast { position:absolute; left:50%; bottom:calc(116px + var(--lift, 0px)); transform:translateX(-50%); z-index:30; background:rgba(30,30,30,.94); color:#fff; padding:9px 10px 9px 16px;
    border-radius:999px; font-size:14px; max-width:86%; display:flex; align-items:center; gap:10px; box-shadow:0 4px 14px rgba(0,0,0,.3); }
  .toast span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .toast button { border:none; background:#ffd54a; color:#222; font-weight:700; border-radius:999px; padding:5px 12px; cursor:pointer; flex:0 0 auto; }
  .toast.error { background:#c62828; }
  .toast.in { animation:slidein .25s ease; }
  .sheet { position:absolute; inset:0; bottom:var(--lift, 0px); z-index:40; background:rgba(0,0,0,.35); display:flex; align-items:flex-end; }
  .sheet-in { position:relative; width:100%; max-height:80%; overflow:auto; box-sizing:border-box; padding:16px 16px 20px; background:var(--card-background-color,#fff);
    color:var(--primary-text-color,#222); border-radius:18px 18px 0 0; box-shadow:0 -6px 20px rgba(0,0,0,.25); }
  .sheet-in h3 { margin:0 40px 10px 0; font-size:17px; }
  .sheet-x { position:sticky; float:right; top:0; margin:-6px -6px 0 8px; z-index:2; width:44px; height:44px; border:none; border-radius:50%; background:rgba(0,0,0,.08); color:inherit; font-size:20px; cursor:pointer; }
  .cart-row { display:flex; align-items:center; gap:10px; padding:7px 0; border-bottom:1px solid var(--divider-color, rgba(0,0,0,.1)); font-size:14px; }
  .cart-row img, .cart-ph { width:40px; height:40px; object-fit:contain; flex:0 0 40px; display:flex; align-items:center; justify-content:center; font-size:24px; }
  .cart-name { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; }
  .cart-name small { display:block; opacity:.6; font-size:12px; }
  .cart-price { font-variant-numeric:tabular-nums; white-space:nowrap; }
  .stepper { display:flex; align-items:center; gap:6px; }
  .stepper button { width:32px; height:32px; border-radius:50%; border:1px solid var(--divider-color, rgba(0,0,0,.2)); background:none; font-size:18px; cursor:pointer; }
  .stepper b { min-width:22px; text-align:center; }
  .chips { display:flex; gap:6px; flex-wrap:wrap; }
  .chip { border:1px solid var(--divider-color, rgba(0,0,0,.2)); background:none; border-radius:999px; padding:6px 12px; cursor:pointer; font-size:14px; }
  .chip.on { background:var(--primary-color,#03a9f4); color:#fff; border-color:transparent; }
  .field { display:flex; flex-direction:column; gap:4px; margin:10px 0; font-size:13px; }
  .field select, .field input { font:inherit; font-size:15px; padding:9px 10px; border-radius:10px; border:1px solid var(--divider-color, rgba(0,0,0,.2));
    background:var(--card-background-color,#fff); color:inherit; }
  .row { display:flex; gap:8px; flex-wrap:wrap; margin-top:14px; }
  .btn { border:none; border-radius:12px; padding:10px 14px; cursor:pointer; font-weight:600; background:rgba(0,0,0,.08); }
  .btn.primary { background:var(--primary-color,#03a9f4); color:#fff; }
  .btn.danger { background:#c62828; color:#fff; }
  .notice { margin:16px; padding:14px; border-radius:12px; background:rgba(0,0,0,.06); font-size:14px; }
  @keyframes pop { 0%{transform:translateX(-50%) scale(.4)} 60%{transform:translateX(-50%) scale(1.15)} 100%{transform:translateX(-50%) scale(1)} }
  @keyframes bounce { 0%{transform:scale(1)} 35%{transform:scale(1.18)} 100%{transform:scale(1)} }
  @keyframes pulse { 0%,100%{opacity:.55} 50%{opacity:1} }
  @keyframes slidein { from{opacity:0; transform:translate(-50%, 8px)} to{opacity:1; transform:translate(-50%, 0)} }
  @media (prefers-reduced-motion: reduce) { .bounce, .p.ok::after, .p.placeholder .img, .toast.in { animation:none; } .ghost.fly { transition:none; } }
`, smallOk = !0, noSmallPictures = () => {
    smallOk = !1;
  }, small = (url) => smallOk ? String(url).replace(/\/medium\.png$/, "/small.png") : url, tileHtml = ({ p: p2, i, list, money: money2, removable = !1, staple = !1, hideLabel = "", fav, favLabel = "" }) => {
    let promo = !!p2.promo, price = promo && p2.promo_price != null ? `<span class="z"><b>${money2(p2.promo_price)}</b><s>${money2(p2.regular_price)}</s></span>` : `<span class="z"><b>${money2(p2.price) || "&nbsp;"}</b></span>`, e2 = (s) => String(s ?? "").replace(/[&<>"']/g, (c2) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c2]);
    return `<div class="p${promo ? " promo" : ""}" data-list="${e2(list)}" data-i="${i}" title="${e2(p2.name)}">
    <div class="img">${p2.image ? `<img draggable="false" loading="lazy" decoding="async" width="104" height="104" src="${e2(small(p2.image))}" data-full="${e2(p2.image)}" alt="">` : '<span class="emo">\u{1F6CD}\uFE0F</span>'}</div>
    ${promo ? `<span class="flag">${e2((p2.promo_label || "%").slice(0, 18))}</span>` : ""}
    ${removable ? `<button class="x" data-hide="${i}" aria-label="${e2(hideLabel)}">\u2715</button>` : fav !== void 0 ? `<button class="fav${fav ? " on" : ""}" data-fav="${i}" aria-label="${e2(favLabel)}" aria-pressed="${fav ? "true" : "false"}">\u2665</button>` : staple ? '<span class="star">\u2605</span>' : ""}
    <div class="name">${e2(p2.name)}</div>
    <div class="tag${promo ? " promo" : ""}">${price}<small>${e2(p2.unit || "")}</small></div></div>`;
  }, placeholderTiles = (n = 5) => Array.from({ length: n }, () => '<div class="p placeholder"><div class="img"></div><div class="name">&nbsp;</div><div class="tag"><b>&nbsp;</b></div></div>').join("");

  // frontend/src/market-rows.js
  var ROW_MAX = 14, ROWS_AT_ONCE = 3, MarketRows = class {
    _boardHtml(b, i) {
      return this._rowsHtml(b, i).join("");
    }
    // A board as its parts: the rail with the name, then one piece of HTML per shelf.
    _rowsHtml(b, i) {
      let rail2 = `<div class="rail"><span>${esc(b.label)}</span></div>`;
      if (!b.items) return [`${rail2}<div class="shelfrow">${placeholderTiles()}</div>`];
      if (!b.items.length) return [`${rail2}<div class="shelfrow"><div class="empty">${esc(b.error ? this.t("picnic_silent") : b.hint || this.t("shelf_empty"))}</div></div>`];
      let key = `b${i}`;
      this._lists[key] = b.items;
      let staples = new Set((this._state?.staples || []).flatMap((s) => [s.id, s.product_id]).filter(Boolean)), favs = this._favs(), hearts = !this._config.wish_mode && !b.plain, tiles2 = (from, to) => b.items.slice(from, to).map((p2, k) => tileHtml({
        p: p2,
        i: from + k,
        list: key,
        money: (v) => this.money(v),
        staple: b.staple || staples.has(p2.id),
        fav: hearts ? !!(p2.pinned || favs.has(p2.id)) : void 0,
        favLabel: this.t("favourite")
      })).join("");
      if (!b.wrap && b.items.length <= ROW_MAX) return [`${rail2}<div class="shelfrow">${tiles2(0, b.items.length)}</div>`];
      let width = (this.shadowRoot.getElementById("body").clientWidth || 360) - 20, per = Math.max(2, Math.floor((width - 10) / 122)), count = Math.ceil(b.items.length / per), rows2 = [rail2];
      if (count <= ROWS_AT_ONCE) {
        for (let s = 0; s < b.items.length; s += per) rows2.push(`<div class="shelfrow w${s ? " next" : ""}">${tiles2(s, s + per)}</div>`);
        return rows2;
      }
      this._rowMake = this._rowMake || {}, this._rowMake[key] = (k) => tiles2(k * per, k * per + per);
      for (let k = 0; k < count; k++) rows2.push(`<div class="shelfrow w vrow${k ? " next" : ""}" data-vrow="${key}:${k}"></div>`);
      return rows2;
    }
    // Watches the empty boards of long shelves (see above) and fills or clears them as they come and go.
    _watchRows() {
      let root = this.shadowRoot.getElementById("body"), fresh = root.querySelectorAll("[data-vrow]:not([data-w])");
      if (!fresh.length) return;
      let fill = (el) => {
        let [key, k] = el.dataset.vrow.split(":"), make = this._rowMake?.[key];
        make && !el.firstChild && (el.innerHTML = make(+k), el.style.minHeight = "");
      };
      if (typeof IntersectionObserver > "u") {
        fresh.forEach((el) => {
          el.dataset.w = "1", fill(el);
        });
        return;
      }
      this._rowIo || (this._rowWait = /* @__PURE__ */ new WeakMap(), this._rowIo = new IntersectionObserver((entries) => entries.forEach((e2) => {
        let el = e2.target;
        clearTimeout(this._rowWait.get(el)), e2.isIntersecting ? fill(el) : el.firstChild && this._rowWait.set(el, setTimeout(() => {
          el.isConnected && (el.style.minHeight = `${el.offsetHeight}px`, el.innerHTML = "");
        }, 1200));
      }), { root, rootMargin: "500px 0px" })), fresh.forEach((el) => {
        el.dataset.w = "1", this._rowIo.observe(el);
      });
    }
    async _fill(b, i, token) {
      let limit = b.limit || this._config.per_shelf, results = await Promise.all(b.terms.map((term) => this._hub.search(term, limit).catch(() => null)));
      if (token !== this._token) return;
      let seen = /* @__PURE__ */ new Set(), items = [];
      results.forEach((r2) => (r2 || []).forEach((p2) => {
        !seen.has(p2.id) && !p2.excluded && (seen.add(p2.id), items.push(p2));
      })), b.items = items.slice(0, b.limit || 16), b.error = results.every((r2) => r2 === null);
      let section = this.shadowRoot.querySelector(`.board[data-board="${i}"]`);
      section && (section.innerHTML = this._boardHtml(b, i));
    }
  };

  // frontend/src/market-counter.js
  var path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`, stroke = (d, color, width = 1) => path(d, "none", `stroke="${color}" stroke-width="${width}"`), oval = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`, rect = (x, y, w, h, fill, r2 = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r2}" fill="${fill}"/>`, group = (transform, contents) => `<g transform="${transform}">${contents}</g>`, vertical = (id, stops) => `<linearGradient id="${id}" x2="0" y2="1">${stops.map(([offset, color]) => `<stop offset="${offset}%" stop-color="${color}"/>`).join("")}</linearGradient>`, herb = path("M0 0Q-10 1-10-6Q-3-7 0 0M0 0Q-6-9 0-12Q4-8 0 0M0 0Q6-10 11-7Q10 1 0 0", "#238143") + path("M0 0Q-6-1-8-5Q-4-6 0 0M0 0Q-4-9 0-12Q1-6 0 0M0 0Q6-10 11-7Q4-5 0 0", "#9dce32"), lemon = oval(0, 0, 8, 7, "#c37815") + oval(0, -1.5, 8, 6.5, "#ffbe09") + oval(0, -1.5, 6.6, 5.3, "#fffddd") + oval(0, -1.5, 5.6, 4.5, "#ffdc33") + stroke("M-6-1.5H6M0-6V3M-4-5L4 2M4-5L-4 2", "#ffffe4", 0.85);
  function butcher(put, define) {
    let steak = "M-17 1C-18-8-10-12-2-9C3-7 20-10 18-1C16 9 2 11-8 10Q-16 9-17 1Z";
    return define("steak", group("translate(0 3)", path(steak, "#90222a")) + path(steak, "#ffcfad", 'stroke="#aa2b2e"') + path("M-15 0Q-14-10-4-8Q3-5 0 1Q-5 11-12 6Q-15 4-15 0M5-5Q20-7 15 1Q13 7 0 8Q-4 7 3 2Q5 1 5-5", "#ce303a") + path("M-11-3Q-9-8-3-6L-7-3ZM8-4L13-3L6 0Z", "#ff6b5d") + stroke("M-9-7L-10-2L-6 2L-8 6M10-5L6 2L10 5", "#ffad9a", 1.15)), define("link", path("M-17 1Q-12-5 2-4Q19-5 18 2Q17 5 13 5Q-4 1-13 6Q-17 6-17 1", "#902518") + path("M-16 0Q-7-7 14-4Q19-3 17 1Q16 3 10 2Q2-1-13 4Q-17 4-16 0", "#ed7238") + stroke("M-12 0Q-5-4 11-3", "#ffb165", 1.7) + path("M-16 2L-19 1L-18 5ZM17-1L20-2L20 2Z", "#af4025")), define("slice", oval(0, 1, 10, 7, "#aa3730") + oval(0, -1, 10, 7, "#ffe2bd") + oval(0, -1, 8.6, 5.9, "#cd3745") + path("M-6-2l3-1 1 2-3 1ZM0 2l2-2 2 2-3 1ZM1-5l4 1-1 2-3-1ZM-6 1l2 1-1 1Z", "#ffbd9c")), put("herb", 14, 22, -24) + put("steak", 29, 21, -6, 0.95) + put("steak", 26, 34, -12, 1.12) + put("herb", 47, 42, -18, 0.8) + put("herb", 95, 23, 45, 0.85) + put("link", 77, 18, -4) + put("link", 80, 25, -5) + put("link", 82, 32, -4) + put("link", 78, 40, -7, 1.1) + put("herb", 61, 43, -30, 0.65) + put("slice", 119, 20) + put("slice", 132, 18) + put("slice", 143, 21) + put("slice", 119, 29) + put("slice", 132, 27) + put("slice", 143, 30) + put("slice", 119, 38) + put("slice", 132, 36) + put("slice", 143, 39) + put("herb", 150, 43, 42, 0.75);
  }
  function fishmonger(put, define) {
    return define("salmon", path("M-18 2L-11-5L18-3L16 4L-16 7Z", "#a84231") + path("M-18-1L-11-7L16-6Q21-4 16 1L-17 5Z", "#ff734d", 'stroke="#ffb377" stroke-width="1"') + stroke("M-10-6Q-4-4-10 4M-4-6Q2-3-4 3M2-6Q8-3 2 3M8-6Q14-3 8 2", "#ffc49e", 1.5) + stroke("M-17 6L16 3", "#364a5a", 1.4)), define("trout", path("M-21 2L-26-5L-16-2Q-8-7 7-5Q18-4 21 3Q18 7 5 8Q-7 8-16 3L-25 9Z", "#3378a1") + path("M-14-4L-3-11L4-6L-4-3M-10 5L-5 10L0 6Z", "#145373") + path("M-18 0Q5-15 21 1Q6 16-18 0", "#e4fbff", 'stroke="#23516d" stroke-width="1"') + path("M-17 0Q2-12 17-3Q11-4 9 1Q-5-2-17 0", "#118dba") + stroke("M-11-2Q0-8 10-5M10-4Q6 0 11 5", "#1d5775", 1.5) + path("M5 0L-3 4L0 0M19 1L16 1L18 2", "#2c7394") + oval(14, -1.5, 2.45, 2.4, "#fff") + oval(14, -1.5, 1.6, 1.65, "#122a35")), define("prawn", path("M5 4Q-1 8-5 3Q-8-1-4-5Q4-11 10-1L9 5L11 9L5 8L6 5Q9-2 2-3Q-3-3-1 0Q0 2 5 0Z", "#c84334") + path("M4 3Q-5 6-6 0Q-6-9 3-8Q12-7 9 4L7 4Q7-6 0-3Q-5 1 4 0Z", "#ff9361") + stroke("M-5-4L-2-2M0-7L1-4M7-5L5-3", "#fff2bd", 1.7)), put("salmon", 27, 18, -6, 0.96) + put("salmon", 28, 27, -6, 1.04) + put("salmon", 28, 37, -6, 1.13) + put("herb", 15, 42, -38, 0.82) + put("lemon", 19, 38, 20, 0.87) + put("trout", 82, 21, -11, 0.96) + put("trout", 81, 35, -13) + put("herb", 92, 45, 30, 0.85) + put("lemon", 96, 38, -20) + put("prawn", 118, 20, -40, 1.15) + put("prawn", 131, 18, 30) + put("prawn", 142, 22, 98, 1.13) + put("prawn", 118, 35, -62) + put("prawn", 134, 35, 18, 1.28) + put("lemon", 149, 37, 26, 0.83);
  }
  function dairy(put, define) {
    return define("wedge", path("M-17 0L-12-11L17-2V8L-17 11Z", "#ca6814") + path("M-17 0L-12-11L17-2L-17 2Z", "#ffec85") + path("M-15 2L17-2V8L-15 11Z", "#ffbe2d") + stroke("M-15 2L16-2", "#fff9b7", 1.2) + oval(-7, 5, 3.1, 2.5, "#de7617") + oval(8, 3, 2.1, 2, "#d67619") + oval(-6, -4, 3, 1.5, "#ffad0c") + oval(-6, -4, 2.2, 0.8, "#da8d10")), define("brie", path("M-15 0H15V6C14 14-15 14-15 6Z", "#ce984b") + path("M-14-1H14V5C13 12-14 12-14 5Z", "#eed997") + oval(0, -1, 15, 6.5, "#fffbea") + oval(0, -1, 12, 4.9, "#fff3ce") + stroke("M-11 4L-11 7M-8 6V9M-4 6V9M1 7V10M6 6V9M10 5V8", "#fffae8", 1)), define("grapes", oval(-3, -5, 4, 4, "#6d2855") + oval(3, -4, 4.2, 4.1, "#91417b") + oval(-4, 0, 4, 4, "#90356a") + oval(1, 2, 3.7, 4, "#592456") + path("M-6-7l3-1-1 2ZM1-6l3-1-1 2ZM-6-1l3-2-1 3Z", "#ff9bcf")), put("wedge", 28, 23, 6) + put("wedge", 26, 34, -3, 1.15) + put("herb", 44, 43, 46, 0.78) + put("wedge", 71, 22, -19, 0.8) + path("M59 23H101V33C101 48 59 48 59 33Z", "#b62a1b") + path("M60 22H100V31C100 44 60 44 60 31Z", "#ef4026") + oval(80, 22, 21, 10, "#f97932") + oval(80, 22, 19, 8.8, "#ffe366") + path("M81 22L101 26L101 35L81 33L68 42V31Z", "#e7821a") + path("M81 22L100 26V34L81 32Z", "#ffc225") + path("M69 32L81 22V32L69 41Z", "#ffda54") + stroke("M68 31L81 22L100 26", "#fff9c3", 1.4) + oval(74, 19, 3.8, 1.9, "#eab01b") + oval(87, 16, 2.9, 1.6, "#f2ac09") + put("grapes", 96, 39, 14, 0.92) + put("grapes", 88, 42, 12, 0.76) + put("brie", 138, 30, -4, 1.13) + put("brie", 138, 20, 6) + put("brie", 121, 34, 3, 0.92) + put("herb", 118, 26, -32) + put("grapes", 116, 22, -26, 1.15);
  }
  function trays(ice2) {
    return [28, 80, 132].map((x) => group(
      `translate(${x} 0)`,
      path("M-21 11H21L26 48H-26Z", "#eefcfe") + path("M-19 12H19L24 45H-24Z", ice2 ? "#94cade" : "#3f4b51") + path("M-19 12H19L20 16H-20Z", ice2 ? "#68a4bd" : "#26343c") + (ice2 ? path("M-22 38L-14 28L-20 21L-10 12L2 17L11 12L19 17L17 25L22 34L14 44L5 40L-5 44L-15 41L-23 45Z", "#e0fbff") + path("M-20 40L-17 30L-11 36ZM12 14L18 17L10 23ZM-5 44L-8 40L2 38ZM21 36L12 32L21 30Z", "#fff") : "") + oval(0, 37, 21.5, 7.5, "#11203745") + path("M-26 48H26L24 51H-24Z", "#8eabb6")
    )).join("");
  }
  function priceCards() {
    return [28, 80, 132].map((x) => group(
      `translate(${x} 42)`,
      path("M-2 0H2V7H-2Z", "#485056") + rect(-9, -3, 18, 8, "#374449", 1.4) + rect(-8, -3, 16, 6.7, "#fffef0", 0.8) + rect(-8, -3, 16, 1.8, "#ef553b") + rect(-6, 0, 6, 1.7, "#485056", 0.6) + rect(4, -0.4, 2.8, 2.5, "#485056", 0.4)
    )).join("");
  }
  var departments = { meat: butcher, fish: fishmonger, cheese: dairy };
  function counterArt(id) {
    if (!Object.prototype.hasOwnProperty.call(departments, id)) return "";
    let prefix = `pm-${id}-`, definitions = [], define = (name, art2) => definitions.push(`<g id="${prefix}${name}">${art2}</g>`), put = (name, x, y, a = 0, scale = 1) => `<use href="#${prefix}${name}" transform="translate(${x} ${y}) rotate(${a}) scale(${scale})"/>`, paint = (name) => `url(#${prefix}${name})`;
    define("herb", herb), id === "fish" && define("lemon", lemon);
    let products2 = departments[id](put, define);
    return `<svg class="counter-art" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 160 72" preserveAspectRatio="none" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      ${definitions.join("")}
      ${vertical(prefix + "steel", [[0, "#f6ffff"], [19, "#c0d8dd"], [62, "#738e9a"], [83, "#aac2c6"], [100, "#627b87"]])}
      ${vertical(prefix + "back", [[0, "#153948"], [20, "#689baa"], [48, "#c8e8ee"], [100, "#567986"]])}
      ${vertical(prefix + "glass", [[0, "#deffff68"], [12, "#aaf1ff20"], [32, "#fbffff00"], [75, "#b7f4ff06"], [93, "#cefaff54"], [100, "#70bbda88"]])}
    </defs>
    ${rect(0, 0, 160, 72, "#162d38")}
    ${rect(0, 0, 160, 5, paint("steel"))}
    ${rect(0, 5, 160, 47, paint("back"))}
    ${rect(0, 6, 160, 3.5, "#86daed")}
    ${rect(0, 6, 160, 2, "#faffff")}
    ${trays(id === "fish")}${products2}${priceCards()}
    ${rect(0, 5, 160, 45, paint("glass"))}
    <g class="counter-glint">
      ${path("M28 6H49Q27 29 18 50H3Q12 25 28 6M55 6H60Q40 28 31 50H26Q34 28 55 6M128 6H140Q119 28 113 50H102Q110 25 128 6", "#ffffff36")}
    </g>
    ${stroke("M0 19Q80 13 160 19M0 47H160", "#f4ffff66", 1.3)}
    ${path("M0 5H3Q0 26 3 50H0ZM160 5H157Q160 26 157 50H160Z", "#d2f6ff99")}
    ${rect(0, 50, 160, 6, paint("steel"))}
    ${rect(0, 57, 160, 12, paint("steel"))}
    ${rect(5, 59, 150, 8, "#354b55", 1.6)}
    ${stroke("M7 61H153M7 64H153", "#132734", 1.5)}
    ${stroke("M7 62H153M7 65H153", "#76929c", 0.7)}
    ${path("M29 59H32V67H29ZM79 59H82V67H79ZM129 59H132V67H129Z", "#6b858b")}
  </svg>`;
  }

  // frontend/src/market-displays.js
  var box = (x, y, w, h, radius, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}"/>`, oval2 = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`, path2 = (d, fill) => `<path d="${d}" fill="${fill}"/>`, stroke2 = (d, color, w = 1.5) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`, row = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join(""), white = "#fffdf1", brass = "#ffc767", oak = "#9b5128", shade = "#301e2359";
  function cabinet(id, size, draw) {
    let prefix = "pm-display-" + id + "-", defs = [], body = draw({ paint: (key, stops, horizontal = !1) => {
      let name = prefix + key;
      return defs.push(`<linearGradient id="${name}" ${horizontal ? "" : 'x2="0" y2="1"'}>` + stops.map((s, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${s}"/>`).join("") + "</linearGradient>"), `url(#${name})`;
    }, stock: (key, svg) => {
      let name = prefix + key;
      return defs.push(`<g id="${name}">${svg}</g>`), (x, y, angle = 0, scale = 1) => `<use href="#${name}" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"/>`;
    } });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ${size}" preserveAspectRatio="none" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round"><defs>${defs.join("")}</defs>${body}</svg>`;
  }
  function woodenStand({ paint, stock }, goods) {
    let wood = paint("pine", ["#fff0ab", "#e6a054", "#ca7736", "#9d4c25"]), post = paint("post", ["#9a552b", "#f4b863", "#d0803d", "#864425"], !0), pin = stock("pin", oval2(0, 0, 1.4, 1.5, "#713c22") + oval2(-0.4, -0.5, 0.8, 0.8, "#d6a071"));
    return [
      box(6, 90, 108, 22, 4, "#63371f"),
      box(12, 93, 96, 15, 2, "#41281f"),
      path2("M1 88 11 8Q12 4 17 4H103Q108 4 109 8L119 88Z", oak),
      path2("M3 86 13 8H107L117 86Z", "#543220"),
      box(12, 4, 96, 8, 3, wood),
      goods(wood),
      path2("M0 86 11 8 16 8 8 86ZM120 86 109 8 104 8 112 86Z", post),
      stroke2("M2 85 12 9M113 85 105 9", "#ffdb8d", 2),
      box(0, 84, 120, 23, 3, oak),
      box(0, 84, 120, 11, 2, wood),
      box(1, 96, 118, 10, 2, wood),
      stroke2("M1 85H119", "#ffe8a6", 2),
      stroke2("M18 90Q42 88 58 91M83 100H107M25 102H64", "#94451b55", 1),
      ...[1, 110].map((x) => box(x, 84, 9, 24, 2, post) + pin(x + 4, 89) + pin(x + 4, 102)),
      box(46, 91, 28, 8, 4, "#ffdc85"),
      box(46, 90, 28, 8, 4, "#64351e")
    ].join("");
  }
  function produce(brush, vegetables) {
    let { paint, stock } = brush, round2 = (name, light, base, dark, crown) => stock(
      name,
      oval2(0, 3, 10, 10, shade) + oval2(0, 0, 9.7, 9.5, paint(name + "-skin", [light, base, dark])) + stroke2("M-6-2Q-5-5-3-5", "#fff9ddaa", 2.3) + crown
    ), leaf2 = path2("M0-7Q-9-6-9-13Q-2-14 0-7", "#427c2e") + stroke2("M0-7 2-12", "#654028", 1.8), red2 = round2("red", "#ff8560", "#f52c24", "#a61227", vegetables ? path2("M0-6 4-11 3-7 8-6 2-5 0-1-2-5-7-6-3-7-4-11Z", "#255e31") : leaf2), pile = (art2, cx, cy) => [[-13, -9], [2, -11], [14, -7], [-8, 0], [8, 1], [-17, 12], [15, 10], [0, 12]].map(([x, y], i) => art2(cx + x, cy + y, i % 2 ? 18 : -13, cy < 50 ? 0.89 : 1)).join(""), back, front;
    if (vegetables) {
      let broccoli = stock("broccoli", path2("M-4 12-6 2H6L3 13Z", "#a8d457") + [[-6, -1], [6, -1], [0, 2], [0, -6]].map(([x, y]) => oval2(x, y, 5.8, 6, "#17603d") + oval2(x - 0.5, y - 2, 5.4, 4.5, "#4d9d36") + oval2(x - 2, y - 4, 2.6, 1.5, "#a3d842")).join("")), cucumber = stock("cucumber", box(
        -6,
        -20,
        12,
        41,
        6,
        paint("peel", ["#336f2b", "#96cd4c", "#348c39", "#0d5638"], !0)
      ) + stroke2("M-2-16V8", "#c4e47c") + stroke2("M2 3V16", "#71b143")), carrot = stock("carrot", path2("M-2-8-12-19-4-16-3-23 1-16 7-22 4-10Z", "#79b942") + path2("M-6-9Q-6-14 5-12Q10-11 3 19Q1 27-1 20Z", paint("root", ["#ffb620", "#f67e0f", "#d94816"], !0)) + stroke2("M-3-8-1 4", "#ffde5b", 2) + stroke2("M4-4H1M4 4H2M-2 10H0", "#cd4717"));
      back = pile(broccoli, 36, 27) + row(5, (i) => cucumber(69 + i * 8, 26 + i % 2 * 4, 13, 0.86)), front = row(5, (i) => carrot(15 + i * 9, 65 + i % 2 * 4, -15 + 3 * i)) + pile(red2, 85, 66);
    } else {
      let orange2 = round2("orange", "#ffe161", "#ff9d14", "#df5c0b", oval2(0, -7, 2, 1.2, "#9a7719")), green2 = round2("apple", "#ebf978", "#9dce32", "#538122", leaf2), banana = stock("banana", path2("M-17-10Q-4 9 15-7Q12 9-4 8Q-15 7-17-10", "#d68811") + path2("M-17-10Q-4 6 15-7Q10 5-3 5Q-14 5-17-10", "#ffdc2f") + stroke2("M-15-6Q-5 6 11-3", "#fff994", 2) + stroke2("M-17-11-16-8M15-8 14-7", "#806128", 2.4));
      back = pile(orange2, 35, 27) + pile(green2, 84, 27), front = pile(red2, 34, 66) + row(5, (i) => banana(84 + (i % 2 ? 6 : -4), 55 + i * 6, 28 - 14 * i, 1.2));
    }
    return woodenStand(brush, (wood) => back + box(8, 43, 104, 7, 1, wood) + front + box(58, 8, 4, 77, 1, "#eab467"));
  }
  function bakery(brush) {
    let { stock, paint } = brush, crust = paint("crust", ["#ad4e18", "#ffcd69", "#e18a28", "#ab471b"], !0), baked = paint("baked", ["#ffda78", "#ef932f", "#9c3619"]), baguette = stock("baguette", box(-7, 0, 15, 51, 7.5, crust) + row(4, (i) => stroke2(`M-4 ${10 + 9 * i}l7-4`, "#aa521c", 3.8) + stroke2(`M-4 ${9 + 9 * i}l7-4`, "#ffeba6", 2.7))), loaf = stock("loaf", oval2(0, 2, 17, 12, "#7b3218") + oval2(0, 0, 17, 12, baked) + row(3, (i) => stroke2(`M${-10 + i * 8} -3q5-8 10-5`, "#fff3b7", 2.8))), roll = stock("roll", oval2(0, 1, 11, 10, "#904422") + oval2(0, 0, 11, 10, baked) + stroke2("M-6-4Q0 3 6-5M-4 4Q0-3 3-7", "#fff2b5", 2.3));
    return woodenStand(brush, (wood) => row(4, (i) => baguette(16 + i * 14, 3 + i % 2 * 5, -12 + i * 6)) + loaf(82, 16, -14) + loaf(91, 32, -19) + loaf(72, 39, 9, 0.88) + box(8, 43, 104, 8, 1, wood) + box(58, 11, 5, 33, 1, wood) + path2("M11 52H109L113 85H7Z", "#f8dbac") + row(5, (i) => roll(19 + i * 20, 60, 16 * i, 0.95)) + row(4, (i) => roll(24 + i * 24, 76, -24 * i, 1.15)));
  }
  function steel({ paint }) {
    return paint("steel", ["#62848f", "#c4e3e5", "#fcfff9", "#accad0", "#567e90"], !0);
  }
  function milkCase({ stock, paint }) {
    let carton = (key, color) => stock(key, box(-9, -31, 18, 31, 1, white) + path2("M-9-31-5-38H7L9-31Z", color) + path2("M5-31 7-38 9-31V0H5Z", "#6190a8") + path2("M-9-6Q-3-10 5-6V0H-9Z", color) + box(-5, -40, 12, 2, 1, white) + path2("M-2-26Q-11-14-2-13Q7-14-2-26Z", color) + oval2(-3, -17, 1, 1.5, "#fff8")), blue3 = carton("milk", "#288cc9"), green2 = carton("organic", "#42a06a"), yoghurt = (key, color) => stock(
      key,
      path2("M-11-18H11L8 0H-8Z", "#c5d9de") + path2("M-11-18H7L5 0H-8Z", white) + oval2(0, -18, 12, 3, color) + box(-12, -18, 24, 3, 1, color) + oval2(-1, -8, 4, 4, color) + path2("M-1-11Q-1-16 5-14Q4-10-1-11Z", "#539338")
    ), berry = yoghurt("berry", "#eb4264"), mango = yoghurt("mango", "#ffad1b"), egg3 = stock("egg", path2("M0-15C-9-15-12 5 0 5S9-15 0-15Z", paint("shell", ["#fff3d4", "#edaa59", "#bf6832"], !0))), tray = stock("tray", box(-21, -22, 42, 18, 4, "#a79c76") + row(3, (i) => egg3(-14 + 14 * i, -14, 0, 0.9)) + row(3, (i) => egg3(-14 + 14 * i, -5)) + path2("M-22-9H22L19 0H-19Z", "#d2c49b") + stroke2("M-21-9H21", "#fff0c7", 2) + stroke2("M-9-6-8-2M9-6 8-2", "#918769", 3));
    return [
      ...[21, 42, 74, 95].map((x, i) => (i < 2 ? blue3 : green2)(x, 59)),
      row(4, (i) => (i % 2 ? berry : mango)(23 + i * 24, 84)),
      row(4, (i) => (i % 2 ? mango : berry)(23 + i * 24, 101)),
      tray(34, 143),
      tray(86, 143)
    ].join("");
  }
  function bottles({ stock, paint }) {
    let bottle = (name, liquid, label, cap2) => stock(
      name,
      path2(
        "M-4-36H4V-28Q4-26 8-22V-3Q8 0 5 0H-5Q-8 0-8-3V-22Q-4-26-4-28Z",
        paint(name + "-glass", liquid, !0)
      ) + box(-4.5, -38, 9, 4, 1, cap2) + box(-8, -20, 16, 13, 1, label) + path2("M3-20H8V-7H4Z", "#102f4638") + oval2(-1, -14, 4, 4, cap2) + stroke2("M-2-32V-28L-5-23M-5-18V-9M-5-5V-3", "#ffffff96", 2)
    ), juice = bottle("juice", ["#c86a10", "#ffcb35", "#f28212", "#b34715"], "#fff7b2", "#58a43c"), cola = bottle("cola", ["#2f1e25", "#86442d", "#432123", "#201920"], "#e63023", "#ffe8c7"), water = bottle("water", ["#408d9d", "#b9fdfe", "#52b9da", "#2d6898"], "#ecfeff", "#146aaa"), lime3 = bottle("lime", ["#176441", "#93cb44", "#349345", "#15683a"], "#f9da55", "#15766b"), pop = bottle("pop", ["#9d2533", "#ff7541", "#e32f32", "#b6172a"], "#fffaf0", "#ef4633");
    return [[juice, juice, juice, pop, pop], [lime3, lime3, cola, cola, cola], [water, water, water, lime3, lime3]].map((shelf, j) => shelf.map((make, i) => make(22 + i * 19, 59 + 42 * j, 0, i < 2 && j === 1 ? 0.9 : 1)).join("")).join("");
  }
  function upright(brush, chilled) {
    let { paint } = brush, trim = steel(brush), led = paint("led", ["#ffffff", "#c5f8ff", "#6fa6c3"]), inside = paint("well", chilled ? ["#6cabbf", "#164664"] : ["#638085", "#233b42"]), rail2 = paint("rail", ["#f9ffff", "#8caab2", "#527689"]), reflection = '<g class="display-glint">' + path2("M11 45 32 19H48L11 83ZM11 96 53 24 11 109ZM68 140 109 71V96L81 140Z", "#ffffff26") + "</g>";
    return [
      box(3, 10, 114, 164, 5, "#243e49"),
      path2("M0 13 9 2Q10 0 14 0H106Q110 0 111 2L120 13Z", "#cbe0dc"),
      stroke2("M9 4H110M12 1H108", "#fff", 1.8),
      box(0, 9, 120, 159, 4, trim),
      box(6, 14, 108, 136, 2, "#183a49"),
      ...[17, 64, 106].map((y, i) => box(10, y, 100, i ? 40 : 45, 1, inside) + box(11, y, 98, 4, 1, led)),
      ...[59, 101, 143].map((y) => path2(`M9 ${y}l7-7h88l7 7Z`, "#65909d")),
      chilled ? milkCase(brush) : bottles(brush),
      ...[59, 101, 143].map((y) => box(8, y, 104, 6, 1, rail2) + box(22, y, 12, 5, 1, brass) + box(77, y, 14, 5, 1, white)),
      chilled ? reflection + box(56, 16, 7, 133, 1, trim) + box(51, 65, 4, 36, 2, "#365362") + box(65, 65, 4, 36, 2, "#365362") + stroke2("M52 67V96M66 67V96", "#d9f9ff") : "",
      box(2, 9, 116, 9, 3, rail2),
      box(7, 12, 106, 5, 2, led),
      box(7, 153, 106, 10, 3, "#415f69"),
      row(22, (i) => box(10 + i * 4.6, 154, 2, 8, 1, "#1e3342"))
    ].join("");
  }
  function chest(brush) {
    let { paint, stock } = brush, trim = steel(brush), face = paint("face", ["#e9ffff", "#9fdcde", "#5397ae"]), glass2 = paint("glass", ["#17576c", "#9ddfe5", "#528a9e"]), packet = (id, fill, art2) => stock(
      id,
      box(-17, -11, 34, 24, 2, "#163e54") + box(-17, -13, 34, 23, 2, fill) + path2("M-16-12H16V-9H-16Z", "#fff6") + art2 + box(6, 4, 8, 4, 1, white)
    ), pizza = packet("pizza", "#c84337", oval2(0, -1, 12, 8, "#ffd967") + stroke2("M-4-5h1M5-1h1M-5 2h1", "#d64b38", 4)), peas = packet("peas", "#409d63", oval2(-3, 0, 9, 6, "#daed69") + oval2(3, -3, 5, 4, "#abdb27")), fish = packet("fish", "#267bbd", path2("M-13-6-6-3Q3-10 12-1Q4 7-6 1L-13 5Z", "#e8ffff")), ice2 = packet("ice", "#cc6193", oval2(-6, -2, 7, 6, "#ffe2bc") + oval2(3, -1, 6, 7, "#fff")), snow = stock("crystal", row(3, (i) => `<g transform="rotate(${i * 60})">` + stroke2("M0-7V7M-2-5 0-3 2-5M-2 5 0 3 2 5", white, 1.4) + "</g>")), door2 = (x, goods) => [
      box(x, 6, 144, 36, 3, glass2),
      ...goods.map((item, i) => item(x + 21 + i * 34, 21, i % 2 ? -7 : 6)),
      box(x, 7, 144, 34, 3, "#c6f7ff47"),
      `<g class="display-glint" transform="translate(${x} 7)">`,
      path2("M7 32 27 0H52L32 32ZM39 32 59 0H64L44 32ZM99 32 119 0H131L111 32Z", "#fff6"),
      "</g>",
      box(x + 1, 6, 142, 3, 1, "#efffff"),
      box(x + 52, 33, 40, 6, 3, "#537285"),
      box(x + 53, 32, 38, 4, 2, white)
    ].join("");
    return [
      box(7, 42, 466, 30, 5, "#2b4d60"),
      path2("M0 44 11 4Q12 0 17 0H463Q468 0 469 4L480 44Z", trim),
      path2("M5 44 16 3H464L475 44Z", "#c3e6ee"),
      door2(16, [pizza, pizza, pizza, peas]),
      door2(168, [peas, peas, fish, fish]),
      door2(320, [fish, ice2, ice2, ice2]),
      box(0, 41, 480, 26, 4, face),
      box(0, 42, 480, 5, 2, "#f4ffff"),
      row(2, (i) => box(153 + 157 * i, 48, 4, 19, 1, trim)),
      ...[30, 240, 450].map((x) => snow(x, 56)),
      ...[48, 371].map((x) => box(x, 51, 61, 11, 2, "#447487") + row(11, (i) => box(x + 4 + 5.2 * i, 53, 2, 7, 1, "#204a61")))
    ].join("");
  }
  function displayArt(id) {
    switch (id) {
      case "fruit":
      case "veg":
        return cabinet(id, "120 112", (brush) => produce(brush, id === "veg"));
      case "bread":
        return cabinet(id, "120 112", bakery);
      case "dairy":
      case "drinks":
        return cabinet(id, "120 174", (brush) => upright(brush, id === "dairy"));
      case "frozen":
        return cabinet(id, "480 72", chest);
      default:
        return "";
    }
  }

  // frontend/src/market-gondola.js
  var path3 = (d, fill = "currentColor") => `<path d="${d}" fill="${fill}"/>`, cream = "#fff8dd", sheen = "#ffffff73", shade2 = "#2c122c4d", box2 = path3("M1 0H18V24H1Z") + path3("M1 0H18V2H3V22H1Z", sheen) + path3("M15 0H18V24H15Z", shade2), bag = path3("M0 0H18L17 4Q20 11 17 20L18 24H0L1 20Q-1 10 1 4Z") + path3("M0 1H18V3H0ZM2 5H4V18L2 20Z", sheen) + path3("M16 3L17 4Q20 11 17 20L18 23H0V21H14Z", shade2), wrap = path3("M0 8H18V19H0Z", cream), glass = path3("M2 5H5V21H2Z", sheen) + path3("M13 4H17V23H12Z", shade2), jar = path3("M1 22V10L4 6H14L17 10V22Q17 24 15 24H3Q1 24 1 22") + path3("M2 4H16V8H2Z", cream) + path3("M1 12H17V20H1Z", "#ffedb9") + glass, tin = path3("M1 2H17V23H1Z") + wrap + glass + path3("M0 1Q9-1 18 1V4H0ZM0 21H18V24H0Z", "#cedadd") + path3("M2 1H14V2H2ZM1 21H7V23H1Z", "#fff"), tomato = path3("M4 13a5 5 0 1 0 10 0a5 5 0 1 0-10 0", "#f53526") + path3("M4 9H8L10 6V9H14L8 12Z", "#20712b"), rows = /* @__PURE__ */ new Map([
    ["breakfast", [
      [box2 + path3("M3 5L13 3V7L3 9ZM3 14H14Q9 26 3 14", cream) + path3("M4 14Q8 7 13 14Z", "#ffda42"), "#ef6430", "#178aae"],
      [jar + path3("M5 15Q9 11 13 15Q9 24 5 15"), "#bb1746", "#83422b"]
    ]],
    ["baking", [
      [bag + path3("M1 7Q9 4 17 7V20H1Z", cream) + path3("M9 19L4 14L8 15L5 10L8 11L9 7L11 11L14 10L11 15L15 14Z", "#d48520"), "#cb5d3c", "#52afbd"],
      [path3("M6 3H12V8L16 12V24H2V12L6 8Z") + path3("M5 0H13V4H5ZM2 14H16V21H2Z", cream) + path3("M5 20Q6 14 12 15Q11 20 5 20", "#50841e") + glass, "#e99d15", "#6c952a"]
    ]],
    ["sweets", [
      [box2 + path3("M3 1H15V12H3Z", "#713726") + path3("M3 1H8V5H3ZM10 1H15V5H10ZM3 7H8V11H3Z", "#b66943") + path3("M1 10L16 14L7 18Z", cream), "#f64382", "#9d4ccd"],
      [bag + path3("M1 8L5 10Q9 3 13 10L17 8V16L13 14Q9 21 5 14L1 16Z", cream), "#ef3384", "#269bd0"]
    ]],
    ["snacks", [
      [bag + path3("M2 9L16 6V10L2 13Z", cream) + path3("M4 19Q3 12 11 13Q10 19 4 19M9 19Q15 12 16 17Q15 21 9 19", "#ffdc51"), "#e3381a", "#f78b14"],
      [bag + path3("M2 12Q9-1 16 12Q9 25 2 12", "#ffd825") + path3("M1 11L17 9V13L1 15Z", cream), "#e33521", "#34853d"]
    ]],
    ["household", [
      [path3("M6 3H12V8Q20 15 16 24H2Q0 14 6 8Z") + path3("M5 0H13V5H5Z", "#ff7553") + path3("M9 10Q-2 22 9 22Q20 22 9 10", cream), "#37cacc", "#3799ef"],
      [path3("M3 4H10V7Q18 7 18 13V24H1V11L3 9ZM12 10V16H15Q16 10 12 10") + path3("M2 0H11V5H2Z", "#ffd453") + path3("M1 15Q7 6 13 15Q7 28 1 15", cream), "#179a87", "#3879de"]
    ]],
    ["pets", [
      [bag + path3("M4 18Q9 5 14 18Q9 20 4 18M2 9H6V13H2ZM7 6H11V11H7ZM12 9H16V13H12Z", cream), "#9236b6", "#db9141"],
      [box2 + path3("M5 12L11 9Q12 4 15 8L16 12L13 13L7 16Q6 21 3 17L2 13Z", cream), "#dd5d34", "#813dac"]
    ]],
    ["pasta", [
      [box2 + path3("M4 0H13V22H4Z", "#ffc64a") + path3("M6 0H7V22H6ZM9 0H10V22H9Z", cream) + path3("M1 11H15V17H1Z") + path3("M4 13H12V15H4Z", "#ef3426"), "#1554a4", "#19815d"],
      [jar + tomato, "#bf3421", "#639638"]
    ]],
    ["cans", [
      [tin + tomato, "#ea382d", "#189978"],
      [tin + path3("M4 11H8V15H4ZM9 13H13V17H9ZM10 9H14V12H10Z"), "#80a323", "#db8e16"]
    ]]
  ]), rail = path3("M0 0H104V7H0Z", "#94a1a0") + path3("M0 0H104V2H0Z", "#fffae5") + path3("M0 6H104V8H0Z", "#443331") + path3("M9 1H24V7H9ZM70 1H85V7H70Z", "#ffcf45") + path3("M42 1H57V7H42Z", "#fff") + path3("M12 3H19V5H12ZM45 3H52V5H45ZM73 3H80V5H73Z", "#6d4930");
  function gondolaArt(id, right = !1) {
    let stock = rows.get(id);
    if (!stock) return "";
    let prefix = "pm-gondola-" + id, shelves = stock.map(([pack, a, b], level) => {
      let key = prefix + level, items = (level ? [b, b, a, a, a] : [a, a, a, b, b]).map((color, i) => `<use href="#${key}" x="${5 + i * 19}" color="${color}"/>`).join("");
      return `<g transform="translate(0 ${13 + 32 * level})"><defs><g id="${key}">${pack}</g></defs>${items}` + path3("M4 0H100V24H4Z", `url(#${prefix}-light)`) + `<g transform="translate(0 24)">${rail}</g></g>`;
    }).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" class="gondola-art" aria-hidden="true" focusable="false" width="100%" height="100%" viewBox="0 0 120 80" preserveAspectRatio="none"><defs><linearGradient id="${prefix}-light" x2="0" y2="1"><stop stop-color="#36112055"/><stop offset=".23" stop-color="#fff5c820"/><stop offset=".73" stop-color="#fff5c800"/><stop offset="1" stop-color="#35102766"/></linearGradient></defs><g transform="${right ? "translate(120 0) scale(-1 1)" : "translate(0 0)"}">` + path3("M0 9L16 0H120V68L102 80H2V77H0Z", "#3b302b") + path3("M0 9L16 0H120L104 9Z", "#efbd7c") + path3("M5 8L16 2H113L103 8Z", "#ffd997") + path3("M104 9L120 0V64L104 77Z", "#9b5b36") + path3("M107 13L117 7V62L107 70Z", "#703c2c") + path3("M104 37L120 26V32L104 44ZM104 69L120 57V63L104 76Z", "#bd8157") + path3("M0 9H104V14H0ZM0 14H4V74H0ZM100 14H104V74H100Z", "#ce873f") + path3("M0 9H104V11H0ZM1 13H3V72H1ZM101 13H103V72H101Z", "#ffe6ad") + shelves + "</g></svg>";
  }

  // frontend/src/market-architecture.js
  var path4 = (d, fill) => `<path d="${d}" fill="${fill}"/>`, line = (d, stroke3, w = 1) => `<path d="${d}" fill="none" stroke="${stroke3}" stroke-width="${w}"/>`, box3 = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`, oval3 = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`, pair = (art2) => art2 + `<g transform="translate(400 0) scale(-1 1)">${art2}</g>`, round = (n) => Math.round(n * 10) / 10;
  function tiles() {
    let joints = "", highlights = "", previous = 45;
    for (let row2 = 1; row2 <= 13; row2++) {
      let depth = Math.min(360, 45 / (1 - row2 * 0.068)), a = round(240 + previous), b = round(240 + depth), x = (n, d) => round(200 + (n - 0.5) * 0.39 * d);
      joints += `M0 ${a}H400`;
      for (let n = -11; n <= 12; n++)
        (n + row2) % 2 !== 0 || x(n + 1, previous) < 0 || x(n, previous) > 400 || (highlights += `M${x(n, previous)} ${a}H${x(n + 1, previous)}L${x(n + 1, depth)} ${b}H${x(n, depth)}Z`);
      previous = depth;
    }
    for (let n = -11.5; n <= 11.5; n++)
      joints += `M${round(200 + 17.55 * n)} 285L${round(200 + 140.4 * n)} 600`;
    return path4(highlights, "#fff8e816") + line(joints, "#162c3538", 1.15) + `<g transform="translate(0 1)">${line(joints, "#fffdf043", 0.7)}</g>`;
  }
  var ceramic = tiles();
  function interior() {
    let prefix = "pm-room-", paint = (key) => `url(#${prefix}${key})`, use = (key, x, y, scale = 1) => `<use href="#${prefix}${key}" transform="translate(${x} ${y}) scale(${scale})"/>`, gradient = (name, colors, direction = "vertical") => {
      let tag = direction === "radial" ? "radialGradient" : "linearGradient";
      return `<${tag} id="${prefix}${name}" ${direction === "vertical" ? 'x2="0" y2="1"' : ""}>` + colors.map((color, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`).join("") + `</${tag}>`;
    }, beam = "var(--pm-beam, #606863)", rim = "var(--pm-rim, #d5d4bd)", black = "var(--pm-black, #293c3d)", lights = `
    <g id="${prefix}lamp">
      ${oval3(0, 9, 54, 51, paint("aura"))}
      ${path4("M-16 0L-37 74H37L16 0Z", paint("cone"))}
      ${box3(-4, -26, 8, 12, paint("enamel"))}
      ${box3(-4, -23, 8, 2, "#c18b43")}
      ${path4("M-20 1Q-20-4-15-6Q-10-10-8-17Q-5-20 7-18Q10-10 15-6Q20-4 20 1Z", paint("enamel"))}
      ${path4("M-16-5Q-10-8-8-16L-4-17Q-5-11-8-7Z", "#d2f3dd48")}
      ${oval3(0, 1, 21, 4.7, "#132c2c")}
      ${oval3(0, 1.8, 20, 4.2, "#edb255")}
      ${oval3(0, 2, 17.5, 3.25, "#fffce9")}
      ${oval3(0, 2.5, 19, 8, paint("aura"))}
    </g>`, plants = `
    <g id="${prefix}sprig">
      ${line("M0 0Q-5 12 0 21T-1 48", "#335529", 1.7)}
      ${path4("M-2 14Q-16 17-17 1Q-6 1-2 14M-2 17Q0 3 12 5Q9 18-2 17M1 29Q-10 33-14 19Q-3 17 1 29M0 37Q-1 25 11 23Q12 33 0 37M0 41Q6 48-1 56Q-9 49 0 41", "#255936")}
      ${path4("M-2 14Q-6 2-17 1L-2 14M-2 17Q1 3 12 5L-2 17M1 29Q-2 17-14 19ZM0 37Q1 24 11 23ZM0 41Q-9 49-1 56Z", "#71a23e")}
    </g>
    <g id="${prefix}pot">
      ${line("M-12 0L0-39L12 0", black, 1.4)}
      ${path4("M-15 0H15L11 17Q0 21-11 17Z", paint("enamel"))}
      ${box3(-15, 0, 30, 2, "#bb914e")}
      ${use("sprig", -9, -6, 0.82)}${use("sprig", 10, -5, 0.61)}${use("sprig", 1, -8, 0.47)}
      ${path4("M0-2Q-8-19-19-14Q-15-5 0-2M-2-2Q4-20 17-14Q11-4-2-2M-1-2Q-11-14-1-23Q9-13-1-2", "#498534")}
      ${path4("M-1-2Q-11-14-1-23ZM-2-2Q4-20 17-14ZM0-2Q-8-19-19-14Z", "#9ac748")}
    </g>`, defs = [
      gradient("roof", ["var(--roof0, #686d68)", "var(--roof1, #a6a99b)", "var(--roof2, #d4cbb6)"]),
      gradient("oak", ["var(--oak0, #d79246)", "var(--oak1, #edb874)", "var(--oak2, #c98443)", "var(--oak3, #975332)"]),
      gradient("tile", ["var(--tile0, #c5b396)", "var(--tile1, #e3dace)", "var(--tile2, #b6b7ab)"]),
      gradient("enamel", ["#143731", "#387663", "#225046", "#113332", "#0b2627"], "horizontal"),
      gradient("aura", ["#fff8cfd9", "#ffda841f", "#ffdb9800"], "radial"),
      gradient("cone", ["#fff7c247", "#ffe1a014", "#ffd77d00"]),
      gradient("strip", ["#fffed2", "#ffdf9588", "#ffd88700"]),
      gradient("pool", ["#fffcec9c", "#fff9d04d", "#ffecd500"], "radial"),
      gradient("reflection", ["#ffffed00", "#fdfbf249", "#fff6db95", "#fffbe120", "#f9fefc00"]),
      gradient("side", ["var(--side0, #40323992)", "var(--side1, #654b422e)", "var(--side2, #76433500)"], "horizontal"),
      `<pattern id="${prefix}slats" width="21" height="160" patternUnits="userSpaceOnUse">
      ${path4("M1 0H10V160H1Z", "#ffeca31b")}
      ${line("M1 0V160M11 0V160", "#492816ad", 1.7)}
      ${line("M2.5 0V160M12.5 0V160", "#ffdf8a7a", 1)}
      ${line("M8 0Q6 72 8 160M17 0Q16 90 18 160", "#7c441e45", 0.6)}
    </pattern>`,
      lights,
      plants
    ].join(""), rails = pair(
      path4("M60 0H76L143 128H135Z", black) + path4("M62 0H72L141 128H136Z", rim) + path4("M105 0H118L162 128H156Z", beam) + path4("M9 0H13L113 128H111Z", black) + path4("M151 0H156L180 128H177Z", black)
    ), crossing = [[18, 8], [62, 6], [91, 4], [113, 3]].map(
      ([y, h]) => box3(0, y, 400, h, beam) + box3(0, y, 400, h / 4, rim) + box3(0, y + h, 400, h * 0.62, black)
    ).join(""), lamps = pair(
      path4("M107 0H131L168 121H154Z", "#fff5c225") + path4("M111 0H126L164 119H156Z", black) + path4("M114 0H124L163 119H158Z", "#ffedb9") + path4("M115 0H122L162 119H159Z", "#fffff4") + path4("M5 0H16L115 121H108Z", "#fffedbce") + line("M49 0V54M88 28V100", black, 1.5) + box3(43, 0, 12, 4, black) + box3(84, 28, 8, 3, black) + use("lamp", 88, 106, 0.63) + use("lamp", 49, 67, 1.14)
    ), wallFace = "M0 100H400V297L360 285H40L0 297Z", walls = path4(wallFace, paint("oak")) + path4(wallFace, paint("slats")) + pair(path4("M0 100L40 128V285L0 297Z", "#47251963") + path4("M0 101L40 128V137L0 113Z", black) + path4("M0 113L40 137V139L0 116Z", "#ffefbc") + path4("M0 115L40 139V187L0 176Z", paint("cone")) + box3(38, 128, 4, 157, "#5231228f")) + box3(40, 128, 320, 9, black) + box3(40, 131, 320, 1, beam) + box3(40, 137, 320, 2, "#fffaee") + box3(40, 139, 320, 19, paint("strip")) + [65, 155, 245, 335].map((x) => oval3(x, 146, 54, 44, paint("aura"))).join("") + box3(40, 274, 320, 11, black) + pair(path4("M0 284L40 274V285L0 297Z", black)), ceiling = path4("M0 0H400V100L360 128H40L0 100Z", paint("roof")) + `<clipPath id="${prefix}ceiling"><path d="M0 0H400V100L360 128H40L0 100Z"/></clipPath><g clip-path="${paint("ceiling")}">${rails}${crossing}</g>` + lamps + pair(line("M20 68V119", black, 1.5) + use("pot", 20, 157, 1)), floor = box3(0, 285, 400, 315, paint("tile")) + oval3(200, 356, 161, 122, paint("pool")) + pair(path4("M0 285H123L43 600H0Z", paint("side")) + path4("M177 300H184L101 600H52Z", paint("reflection")) + path4("M164 308H171L104 481H79Z", paint("reflection")) + path4("M190 312H193L166 597H146Z", "#fffde21a") + oval3(163, 382, 21, 5, paint("pool")) + oval3(146, 448, 32, 7, paint("pool"))) + box3(0, 287, 400, 30, paint("cone")) + ceramic;
    return `<svg class="interior" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"
      viewBox="0 0 400 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>${defs}</defs>${floor}${walls}${ceiling}
  </svg>`;
  }

  // frontend/src/market-art.js
  var path5 = (d, fill, stroke3 = "none", w = 1.5) => `<path d="${d}" fill="${fill}" stroke="${stroke3}" stroke-width="${w}"/>`, line2 = (d, stroke3, w = 2) => path5(d, "none", stroke3, w), oval4 = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`, dot = (x, y, r2, color) => oval4(x, y, r2, r2, color), box4 = (x, y, w, h, r2, color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r2}" fill="${color}"/>`, group2 = (transform, art2) => `<g transform="${transform}">${art2}</g>`, white2 = "#fffdf1", cream2 = "#ffefc0", pine = "#12523f", leaf = "#389748", lime = "#90cb38", gold = "#ffbe24", orange = "#ef7916", red = "#ee3c31", cherry = "#b81f3b", blue = "#2077ac", navy = "#18466b", leaves = group2("rotate(-10)", [
    path5("M0 0Q-16 2-17-12Q-2-13 0 0", leaf),
    path5("M0 0Q1-17 18-13Q15 1 0 0", lime),
    line2("M-11-8L0 0 12-10", pine, 1.4)
  ].join("")), tomato2 = [
    oval4(0, 0, 14, 12, cherry),
    oval4(-2, -2, 12, 10, red),
    path5("M0-12L8-15 5-11 11-8 3-9 0-5-2-9-10-8-5-12-7-15Z", pine),
    line2("M-10-2Q-10-4-8-5", "#ffb28e", 2.5)
  ].join(""), citrus = [
    dot(0, 0, 14, orange),
    dot(0, -1, 13, gold),
    dot(0, -1, 11, white2),
    dot(0, -1, 9.5, "#ffb31e"),
    line2("M-10-1H10M0-11V9M-7-8L7 6M-7 6L7-8", white2, 1.5),
    dot(0, -1, 2.5, white2)
  ].join(""), egg = [
    path5("M0-13C-10-13-17 12 0 12C17 12 10-13 0-13", "#d78140"),
    oval4(-2, -2, 8, 11, "#f4b672"),
    oval4(-5, -5, 2, 3.5, cream2)
  ].join(""), art = {
    fruit: [
      // Pear, apple and a little bunch of blueberries.
      line2("M61 18Q61 10 69 5", "#744120", 3),
      path5("M63 11Q54 13 49 2Q63 0 63 11", leaf),
      path5("M65 13C53 10 54 26 47 32C34 46 50 58 66 55C82 53 89 41 78 30C69 23 75 17 65 13Z", "#78a92a", "#55862e"),
      path5("M64 13C52 12 57 23 46 33C34 53 65 60 72 43C78 32 67 27 68 18Q67 14 64 13Z", "#c4dc35"),
      line2("M62 18L59 24", "#fcf5af", 3),
      path5("M34 22C11 9 2 37 19 53C25 59 29 55 35 55C42 58 49 57 54 44C61 27 52 15 34 22Z", cherry, "#992136"),
      path5("M33 23C10 10 5 41 24 51C46 60 60 21 43 21Z", "#f83c34"),
      path5("M33 18Q18 19 14 6Q30 4 33 18Z", "#148546"),
      line2("M34 23Q31 10 41 6", "#62381e", 3),
      line2("M17 34Q18 28 23 27", "#ffb390", 4),
      ...[[61, 49], [77, 49], [69, 55]].map(([x, y]) => group2(
        `translate(${x} ${y})`,
        dot(0, 0, 6.8, "#3f3678") + dot(-1, -1, 5.5, "#625db8") + dot(-2, -3, 1.6, "#bbc9ff")
      ))
    ],
    veg: [
      path5("M30 51L14 27 27 28 31 35 31 16 41 18 39 35 49 24 53 28 39 52Z", lime, leaf),
      line2("M30 48L35 53 42 46", leaf, 3),
      ...[[20, 24, 12], [27, 16, 11], [36, 19, 15], [50, 21, 11], [31, 27, 10]].map(([x, y, r2]) => oval4(x, y + 2, r2, r2, "#136c43") + dot(x - 2, y - 2, r2 - 2, leaf) + oval4(x - 5, y - 6, 3, 2, "#83c43a")),
      group2("translate(68 29) rotate(47)", [
        path5("M-4 0Q-26-19-8-15L-6-10Q-9-30 2-23L3-11Q11-23 15-15L5 0Z", "#188246"),
        path5("M-4 0Q-15-12-10-12L-3-7Q-5-22 0-18L1-6Q8-17 9-11L3 0Z", lime),
        path5("M-11 3C-11-5 11-5 11 3Q10 19 2 39Q0 42-2 39Q-11 17-11 3", orange, "#c35b16"),
        path5("M-10 4Q-7-2 5 0Q5 16 0 36Z", "#ffa927"),
        line2("M-8 9H-2M3 16H8M-5 23H0", "#c55a15")
      ].join("")),
      group2("translate(25 46)", tomato2)
    ],
    bread: [
      group2("translate(55 29) rotate(47)", [
        box4(-10, -32, 21, 65, 11, "#aa4e1b"),
        box4(-10, -33, 17, 63, 9, "#f5a134"),
        ...[-21, -8, 5, 18].map((y) => group2(`translate(0 ${y})`, path5("M-9 4Q-4-6 7-5Q3 3-9 4", cream2)))
      ].join("")),
      path5("M9 42Q11 19 35 21Q54 19 65 36L64 48Q57 57 30 58Q9 57 9 42Z", "#aa4e1b", "#8e431d"),
      path5("M10 41Q14 19 34 21Q53 19 65 36Q59 50 32 50Q10 50 10 41", "#ea8f21"),
      path5("M12 37Q22 14 47 24Q22 26 12 37", "#ffbd47"),
      ...[21, 32, 43].map((x) => group2(`translate(${x} 23)`, path5("M-2 2Q10 1 10 17Q4 7-2 2", cream2))),
      group2("translate(68 44) rotate(-8)", [
        path5("M-12-7C-17-18 17-20 15-5L13 12Q0 16-14 11Z", "#ab5119", "#8a4319"),
        path5("M-9-5C-16-14 13-16 12-6L10 9Q0 12-11 9Z", cream2),
        dot(-6, -5, 2, "#e6b365"),
        dot(5, 4, 2.4, "#e6b365"),
        dot(4, -5, 1.6, "#e6b365"),
        dot(-4, 5, 1.4, "#e6b365")
      ].join(""))
    ],
    dairy: [
      path5("M15 18L24 9V4H51V9L60 18V51L44 56H15Z", "#d6f1ff", blue),
      path5("M44 18L51 9 60 18V51L44 56Z", "#79bfe1"),
      box4(24, 4, 27, 6, 1, blue),
      path5("M15 18L24 10H51L44 18Z", "#80d4f4"),
      path5("M15 23H44V47H15Z", "#228bc7"),
      path5("M44 23L60 22V43L44 47Z", "#185a9a"),
      path5("M29 26C26 32 22 34 22 38A7 7 0 0 0 36 38Q36 34 29 26Z", white2),
      line2("M18 20V50", white2, 2),
      group2("translate(65 39) rotate(-15)", egg),
      path5("M37 33H60L58 53Q48 60 39 54Z", "#e3f7ff", "#589cbf"),
      path5("M39 39H59L57 53Q48 58 41 53Z", white2),
      oval4(49, 39, 10, 2.5, "#ffecb4"),
      line2("M42 37L43 50", white2),
      group2("translate(75 47) rotate(22)", egg)
    ],
    cheese: [
      group2("translate(29 26) rotate(-20)", leaves),
      path5("M14 30L53 9Q77 9 84 23V45L14 55Z", "#d5690e", "#b75912"),
      path5("M14 30L83 23V41Q78 42 79 46L14 52Z", "#ffb71c"),
      path5("M14 30L53 9Q63 9 65 12Q64 16 70 16L74 15Q79 17 84 23Z", "#ffe569", "#dda01b"),
      ...[[26, 37, 3, 3], [46, 42, 6, 5], [63, 31, 4, 4], [73, 39, 3, 3], [53, 18, 6, 3], [34, 24, 4, 2]].map(([x, y, w, h]) => oval4(x, y + 1, w, h, "#ffef9d") + oval4(x, y, w, h, "#dc7710") + oval4(x + 1, y + 1, w - 1, h - 1, "#eb9116")),
      line2("M16 31L80 24", cream2, 1.5),
      ...[[59, 49], [72, 48], [80, 54], [66, 55]].map(([x, y]) => dot(x, y, 6, "#74336d") + dot(x - 1, y - 2, 4, "#9b498c") + dot(x - 2, y - 3, 1.4, "#f7abdb")),
      group2("translate(77 45) scale(.6)", leaves)
    ],
    meat: [
      path5("M10 42C7 17 39 2 61 10C76 15 71 24 81 33C95 50 72 59 50 55C31 51 15 64 10 42Z", "#9d2941", "#89213b"),
      path5("M10 36C7 17 39 0 61 8C76 13 71 22 81 31C93 48 69 54 50 49C31 45 12 60 10 36Z", "#ffded1", "#c46259"),
      path5("M15 34C17 17 49 4 61 14C67 21 61 29 52 31C36 33 33 49 20 43Q14 41 15 34Z", "#ec4949"),
      path5("M40 43C48 34 67 37 68 23L78 33C86 43 70 48 61 46Z", "#cc3546"),
      line2("M24 24Q29 28 30 39M31 19Q37 22 40 33M43 14Q45 21 50 27M52 39Q62 39 62 44", "#ff9984", 2.5),
      oval4(32, 32, 7, 6, "#ffcfbd"),
      oval4(32, 32, 4, 3.8, "#a8433d"),
      group2("translate(56 54) rotate(-21)", line2("M-15 0H30", pine, 2.2) + [-7, 1, 9, 17].map((x) => group2(`translate(${x} 0)`, path5("M0 0L10-8 7 0 12 7Z", leaf))).join(""))
    ],
    fish: [
      path5("M23 27L6 15Q12 31 6 46L24 37M36 17L45 6Q54 7 59 17M37 44L51 54 56 41", "#238eb6", navy),
      path5("M20 31C40 6 72 10 86 31C76 51 35 56 20 31Z", "#51c6ce", navy, 2),
      path5("M21 31C44 26 67 16 85 31Q59-2 21 31Z", blue),
      path5("M23 33Q48 44 85 31C77 49 36 54 23 33Z", "#e1faf0"),
      line2("M65 18Q53 30 66 43M32 24L38 32M41 20L47 28M51 17L55 24", "#246b8c", 2.5),
      path5("M53 32L39 35Q48 45 53 32Z", blue),
      dot(72, 27, 5, white2),
      dot(73, 27, 3, navy),
      dot(74, 26, 1, white2),
      line2("M77 34Q79 36 83 34", navy, 1.6),
      group2("translate(68 48) rotate(20)", citrus)
    ],
    frozen: [
      ...[[68, 31, 12], [27, 40, -15], [55, 45, 7]].map(([x, y, a]) => group2(`translate(${x} ${y}) rotate(${a})`, [
        path5("M-14-10L-5-15H15V8L7 14H-14Z", "#83d9ec", "#448ec8"),
        path5("M-14-10L-5-15H15L7-10Z", "#e7ffff"),
        path5("M7-10L15-15V8L7 14Z", "#428fc9"),
        line2("M-10 4V-6H-2M-3 6L2 1", white2, 2.5)
      ].join(""))),
      group2("translate(43 24)", [0, 60, 120, 180, 240, 300].map((a) => group2(`rotate(${a})`, line2("M0 0V-21M-6-17L0-11 6-17", blue, 4.5))).join("") + [0, 60, 120, 180, 240, 300].map((a) => group2(`rotate(${a})`, line2("M0 0V-21M-6-17L0-11 6-17", white2, 1.9))).join("") + dot(0, 0, 5, white2)),
      path5("M13 11L16 17 22 19 16 21 13 27 11 21 5 19 11 17ZM81 4L83 10 89 12 83 14 81 20 79 14 73 12 79 10", blue)
    ],
    pasta: [
      group2("translate(30 34) rotate(-10)", [
        ...Array.from({ length: 10 }, (_, i) => line2(`M${i * 1.8 - 8} 19L${i * 3 - 14} ${-27 + i % 3 * 3}`, i % 2 ? "#e79215" : "#ffc83a", 3)),
        path5("M-13-5H13L11 21H-11Z", blue, navy),
        line2("M-10-2H10M-9 17H9", cream2, 2),
        oval4(0, 7, 8, 6, white2),
        line2("M-4 9Q0 3 4 6", orange, 3)
      ].join("")),
      box4(47, 20, 30, 35, 6, cherry),
      path5("M48 27Q48 23 54 23H69V53H53Q48 52 48 48Z", red),
      box4(47, 30, 30, 17, 1, cream2),
      box4(48, 15, 28, 8, 2, pine),
      line2("M51 17H70", "#509b64"),
      group2("translate(62 40) scale(.5)", tomato2),
      group2("translate(76 46) rotate(25) scale(.8)", leaves),
      group2("translate(74 50) scale(.8)", tomato2)
    ],
    cans: [
      ...[[30, 32, 1, red, cherry], [64, 39, 0.84, "#53aa61", pine]].map(([x, y, s, color, dark], i) => group2(`translate(${x} ${y}) scale(${s})`, [
        oval4(0, 20, 19, 6, "#557276"),
        box4(-19, -20, 38, 41, 2, "#88a4a8"),
        oval4(0, 18, 19, 6, "#c9dddd"),
        path5("M-19-15Q0-8 19-15V17Q0 24-19 17Z", dark),
        path5("M-19-15Q-7-10 10-13V19Q-7 22-19 17Z", color),
        oval4(0, -20, 19, 6, "#def0f2"),
        oval4(0, -20, 15, 4, "#779296"),
        oval4(0, -19, 13, 3, "#b7d0d1"),
        line2("M-3-19L5-20", "#486968", 2.5),
        line2("M-15-10V13", "#fff9", 2),
        oval4(0, 3, 12, 12, cream2),
        i ? dot(-3, 0, 4, leaf) + dot(5, 2, 4, lime) + dot(-1, 9, 4, leaf) : group2("translate(0 5) scale(.71)", tomato2)
      ].join(""))),
      group2("translate(48 55) scale(.64)", leaves)
    ],
    breakfast: [
      group2("translate(65 29) rotate(13)", [
        path5("M-17 19V-4C-32-31 31-31 17-4V19Q0 23-17 19", "#bd5d19", "#944523"),
        path5("M-13 15V-6C-24-24 23-24 13-6V15Z", cream2),
        box4(-9, -7, 18, 17, 4, "#f99e37"),
        path5("M-6 2Q-4-10 7-5Q12 6 1 7Q-8 9-6 2", red)
      ].join("")),
      oval4(36, 52, 31, 6, "#20787d"),
      oval4(36, 50, 31, 5, "#8edbd7"),
      line2("M50 29C74 18 70 48 49 43", "#187b87", 6),
      path5("M12 24Q11 55 33 54Q55 55 55 24Z", "#147981"),
      path5("M12 24Q12 51 31 51Q45 50 46 27Z", "#30b1ae"),
      oval4(33.5, 24, 21.5, 7, white2),
      oval4(34, 25, 18, 5, "#653323"),
      oval4(34, 26, 15, 3.8, "#975239"),
      line2("M18 33L21 40", "#8ce4dd", 3),
      line2("M26 16C31 10 20 9 25 4M38 15C43 10 32 9 37 4", "#b78b6f", 2.7),
      group2("translate(74 50) rotate(-37)", oval4(0, 0, 9, 6, "#632e1d") + line2("M-7 0Q-2-2 0 0T7 0", "#bd8554"))
    ],
    baking: [
      path5("M13 16L10 6H49L45 16Q53 28 51 53L8 54Q5 29 13 16Z", "#d2a463", "#aa692c"),
      path5("M14 16L12 8H41L37 16Q45 37 42 51H10Q7 30 14 16Z", cream2),
      line2("M13 14H44", red, 4),
      path5("M10 24H43V46H9Z", "#cf5238"),
      line2("M25 42V28M25 35L19 30M25 40L31 35M25 31L29 27", cream2, 3),
      group2("translate(65 30) rotate(36)", [
        line2("M0 5Q-25-24 0-25Q25-24 0 5M0 5Q-11-25 0-25Q11-25 0 5V-25", "#496e84", 2.2),
        box4(-4, 3, 8, 28, 4, pine),
        box4(-4, 4, 8, 6, 1, "#73bfaa")
      ].join("")),
      group2("translate(47 46) rotate(25)", egg),
      path5("M56 45Q64 25 76 41Q80 41 86 48Z", white2, "#dbad6c"),
      path5("M54 45H89Q85 59 71 59Q57 59 54 45Z", blue),
      line2("M56 48H87", "#81d8f8", 2.5)
    ],
    sweets: [
      line2("M67 21L59 55", "#986552", 5),
      line2("M67 21L59 55", white2, 3),
      dot(68, 20, 17, cherry),
      dot(68, 19, 16, "#fc5b90"),
      line2("M68 19Q72 14 74 20C76 31 55 29 58 16C60 3 83 5 82 22", white2, 3.6),
      group2("translate(31 32) rotate(-19)", [
        box4(-17, -27, 34, 52, 3, "#542c25"),
        ...[-24, -12, 0].flatMap((y) => [-14, 1].map((x) => box4(x, y, 13, 10, 1.5, "#99532f") + line2(`M${x + 2} ${y + 7}v-5h8`, "#d58b58"))),
        path5("M-18-6L-7-2 0-4 9 1 18-3V21H-18Z", white2),
        path5("M-19-1L19 6V25H-19Z", "#d42c66"),
        path5("M-19-1L10 5V25H-19Z", "#fa4274"),
        line2("M-14 17L-8 10-2 17 4 11", cream2, 3)
      ].join("")),
      group2("translate(69 49) rotate(14)", path5("M-4 0L-18-7V7ZM4 0L18-7V7Z", "#683ca3") + dot(0, 0, 10, "#9166d5") + line2("M-6-4L1-7M-6 3L6-2M0 8L6 5", white2, 3))
    ],
    snacks: [
      group2("translate(39 31) rotate(-9)", [
        path5("M-23-25H23Q18-8 23 3L20 21 24 27H-23L-19 20Q-27 4-20-18Z", "#bd2836", "#a02323"),
        path5("M-21-22H16Q11 1 15 22H-18Q-26 7-19-15Z", red),
        line2("M-20-21H20M-19 21H19", "#ff9965", 2.6),
        path5("M-22-9Q3-2 21-14L22 4Q1 14-22 8Z", gold),
        path5("M-11-3Q1-13 12-4Q8 10-11 5Z", cream2),
        line2("M-7 1L4-3", orange, 2.4)
      ].join("")),
      ...[[68, 32, 19], [70, 41, -14], [56, 49, 22]].map(([x, y, a]) => group2(
        `translate(${x} ${y}) rotate(${a})`,
        path5("M-14 2Q-5-13 12-6Q19 2 5 8Q-3 10-14 2Z", gold, "#dc7716") + path5("M-14 2Q1 3 12-6Q-2-13-14 2Z", "#ffe693") + line2("M-8 3Q0 7 9 1", "#f3991e")
      ))
    ],
    drinks: [
      path5("M20 7H34V18Q43 23 43 31V52Q42 59 14 55L12 51V31Q12 23 20 18Z", pine),
      path5("M22 9H30V20Q36 24 36 32V55H16V28L22 20Z", "#289568"),
      box4(18, 4, 18, 7, 2, navy),
      box4(12, 30, 31, 17, 1, cream2),
      path5("M12 39Q19 34 27 39T43 39V47H12Z", "#56b8d2"),
      line2("M23 14L23 21 18 26", "#a2e8b3", 3),
      box4(46, 17, 29, 39, 6, "#c6640c"),
      box4(46, 19, 22, 36, 5, "#ff9123"),
      oval4(60, 17, 14, 4, "#7899a6"),
      oval4(60, 16, 14, 3, "#e6f4f3"),
      oval4(61, 16, 6, 1.5, "#678796"),
      line2("M52 24V45", cream2, 2),
      path5("M46 42Q63 43 75 28V37Q61 52 46 49Z", white2),
      group2("translate(74 46) rotate(-18)", citrus),
      path5("M75 33Q78 20 90 23Q87 34 75 33", leaf)
    ],
    household: [
      path5("M23 11H39V17Q49 22 51 33V52Q51 57 45 57H15Q9 57 10 50L13 28Q14 19 23 17Z", "#135f90"),
      path5("M23 15H35L32 23Q26 36 37 55H15Q11 55 13 45L15 25Z", "#1b9dbe"),
      box4(20, 5, 21, 10, 3, "#ff7b32"),
      line2("M24 7H36", "#ffc076"),
      path5("M39 23Q45 23 45 37Q39 42 36 35Q33 28 39 23Z", "#baf0f3"),
      oval4(25, 38, 10, 12, white2),
      path5("M25 30Q12 46 25 46Q38 46 25 30", "#64cc93"),
      group2("translate(66 34) rotate(10)", [
        line2("M6-19L13-10", navy, 3),
        path5("M-8-25H14L21-21V-17H7L5-13H-7Z", navy),
        box4(16, -26, 6, 9, 1, orange),
        box4(-7, -16, 13, 7, 1, "#e38722"),
        path5("M-8-10H7Q18 2 16 19Q16 23 10 23H-11Q-16 23-14 15L-6 0Z", "#13a496", pine),
        path5("M-8-8H6Q11-2 9 7H-10Z", "#9ae8e2"),
        path5("M-10 5Q4 6 15 0V12L-14 18Z", white2)
      ].join("")),
      ...[[12, 14, 6], [51, 9, 4], [50, 19, 3], [83, 44, 7], [79, 56, 4]].map(([x, y, r2]) => dot(x, y, r2, "#70c8d6") + dot(x, y, r2 - 1, "#c2f0f3") + dot(x - r2 * 0.4, y - r2 * 0.4, r2 * 0.34, white2))
    ],
    pets: [
      group2("translate(35 31) rotate(-7)", [
        path5("M-19-24H18L16-16Q23 3 20 22L17 25H-17Q-24 12-17-16Z", "#8e438c", "#663071"),
        path5("M-17-16H11Q18 6 12 23H-16Q-22 12-17-16Z", "#bd65a2"),
        line2("M-17-20H16", cream2, 3),
        ...[[-12, -3], [-5, -9], [4, -9], [11, -3]].map(([x, y]) => oval4(x, y, 3.3, 4.4, cream2)),
        path5("M-10 9C-10 6-4-2 0-2S10 6 10 9Q10 15 0 12Q-10 15-10 9", cream2)
      ].join("")),
      group2("translate(64 20) rotate(-28)", path5("M-11-4C-17-16-27-6-21 0C-27 8-14 14-11 4H11C18 15 27 6 21 0C27-8 16-14 11-4Z", white2, "#c68b43", 2)),
      oval4(63, 41, 20, 6, "#733e21"),
      ...[[49, 39], [55, 36], [62, 38], [69, 35], [75, 39], [58, 41], [67, 41]].map(([x, y]) => dot(x, y, 4.3, "#985325") + dot(x - 1, y - 1, 2.8, "#d58941")),
      path5("M43 40Q62 47 83 40L89 55Q64 61 37 55Z", "#b22726"),
      path5("M43 40Q60 45 77 42L80 55Q57 58 38 54Z", "#f15031"),
      line2("M46 45L44 51", "#ffab65", 3)
    ]
  };
  function marketArt(id) {
    let shapes = art[id];
    return Array.isArray(shapes) ? `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 96 64" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="38" ry="5" fill="#163928" opacity=".17"/>${shapes.join("")}</svg>` : "";
  }

  // frontend/src/market-icons.js
  var paths = {
    cube: '<path d="M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
    map: '<path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17"/>',
    shop: '<path fill="#fff5d8" stroke="none" d="M4 10h16v11H4z"/><path fill="#16644e" stroke="none" d="M7 14h5v7H7zm7 0h4v4h-4z"/><path stroke="none" fill="#ffb745" d="M4 3h16l3 6a2.75 2.75 0 0 1-5.5 0A2.75 2.75 0 0 1 12 9a2.75 2.75 0 0 1-5.5 0A2.75 2.75 0 0 1 1 9z"/><path stroke="none" fill="#fff5d8" d="M8 3h4v6a2.75 2.75 0 0 1-5.5 0zm8 0h4l3 6a2.75 2.75 0 0 1-5.5 0z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
    truck: '<path d="M2 5h12v12H9m-5 0H2V9m12-1h4l4 5v4h-1m-5 0h-2m4-8v4h4"/><circle cx="6.5" cy="17.5" r="2.2"/><circle cx="18.5" cy="17.5" r="2.2"/>',
    cart: '<path d="M2 4h3l3 11h11l3-8H6m2 8-1 2h12"/><circle cx="9" cy="20" r=".8"/><circle cx="18" cy="20" r=".8"/>',
    route: '<circle cx="5" cy="18" r="2.6"/><circle cx="19" cy="6" r="2.6"/><path d="M7.6 18H17a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9.4"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    recipes: '<path d="M6 14a4.5 4.5 0 1 1 1.5-8.8 5 5 0 0 1 9 0A4.5 4.5 0 1 1 18 14v7H6zm0 3h12m-7 0-1-5m3 5 1-5"/>',
    wishes: '<path fill="#f46281" d="M12 21 3.8 13C-2 6.6 6 0 12 6.2 18 0 26 6.6 20.2 13Z"/><path stroke="#fff" d="M5.5 9c0-1.1.8-2 2-2"/>',
    promo: '<path fill="#fff6d8" stroke="none" d="m2 12 10-10h8q2 0 2 2v8L12 22q-1 1-2 0l-8-8q-1-1 0-2"/><circle cx="17.5" cy="6.5" r="1.7" fill="#ce4229" stroke="none"/><path stroke="#ce4229" d="m10.5 9.5.5 7M8 13h.1m5.4 0h.1"/>'
  }, marketIcon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]}</svg>`;

  // frontend/src/market-tour.js
  var AISLES = [
    ["fresh_market", ["meat", "fish", "cheese"], ["bread", "dairy", "veg", "fruit"]],
    ["pantry_market", ["breakfast", "baking", "sweets"], ["pasta", "cans", "snacks", "drinks"]],
    ["more_market", ["frozen"], ["dairy", "drinks", "household", "pets"]]
  ];
  function tourPlan(index, hidden) {
    let [, rear, sides] = AISLES[index], width = 78 / rear.length, items = rear.map((id, i) => ({ id, box: [11 + i * width, 26, width, 23], look: "rear" }));
    return sides.forEach((id, i) => {
      let right = i % 2, near = i > 1;
      items.push({
        id,
        box: [right ? 66 : 0, near ? 67 : 49, 34, near ? 22 : 17],
        look: (near ? "near" : "far") + (right ? " right" : " left")
      });
    }), items.push({ id: "checkout", box: [21, 89.5, 58, 9.5] }), { items: items.filter(({ id }) => !hidden.includes(id)) };
  }
  function tourRoom(view, cells, t2, direction, elapsed) {
    let turn = (step, key) => `<button type="button" class="turn" data-turn="${step}" aria-label="${t2(key)}">${marketIcon("next")}</button>`;
    return `<div class="tour" style="--direction:${direction};--delay:${elapsed < 850 ? -elapsed : 0}ms">
    <div class="room">${interior()}
      <div class="hanging" aria-live="polite"><small>${t2("aisle", { n: view + 1 })} / ${AISLES.length}</small>${t2(AISLES[view][0])}</div>
      ${cells}
    </div>
    ${direction ? "" : '<span class="automatic-doors" aria-hidden="true"></span>'}
    <div class="turns">${turn(-1, "previous_aisle")}${turn(1, "next_aisle")}</div>
  </div>`;
  }
  var turnAisle = (current, direction) => (current + direction + AISLES.length) % AISLES.length;
  function basket(ids) {
    return `<span class="basket" aria-hidden="true">${[...new Set(ids.filter(Boolean))].slice(0, 3).map(marketArt).join("")}</span>`;
  }
  var TOUR_CSS = `
  .dark .interior { --pm-beam:#20353c; --pm-rim:#7a8b89; --pm-black:#0c1a21;
    --roof0:#0f1b24; --roof1:#23343d; --roof2:#444746;
    --oak0:#a06435; --oak1:#7d4a2d; --oak2:#754129; --oak3:#502e21;
    --tile0:#4f5c5b; --tile1:#374a4d; --tile2:#20333b; --side0:#05171fd9; --side1:#24333b85; --side2:#16272a00; }
  .tour { position:relative; height:100%; overflow:hidden; border-radius:12px; background:#393228; isolation:isolate; touch-action:pan-y pinch-zoom; }
  .room, .interior { position:absolute; inset:0; width:100%; height:100%; }
  .interior, .basket { pointer-events:none; }
  .live.entering .room { animation:approach .55s cubic-bezier(.15,.64,.19,1) var(--delay) backwards; }
  .live .tour .room.visit { animation:visit .26s ease-in both; }
  @keyframes visit { to { transform:scale(1.48); opacity:.3; } }
  .live.entering .automatic-doors { position:absolute; inset:0; z-index:4; pointer-events:none; }
  .live.entering .automatic-doors::before, .live.entering .automatic-doors::after {
    content:""; position:absolute; inset:0 50% 0 0; border-right:4px solid #97a8a9;
    background:linear-gradient(115deg,transparent 28%,#ffffff57 28% 35%,transparent 35% 37%,#ffffff57 37% 39%,transparent 39%),
      linear-gradient(#bce4e657 47%,#166553cc 47% 50%,#fff9 50% 51%,#bce4e657 51%);
    animation:open-door .85s cubic-bezier(.33,.03,.18,1) var(--delay) both; }
  .live.entering .automatic-doors::after { inset:0 0 0 50%; border-left:4px solid #97a8a9; border-right:none; --out:101%; }
  @keyframes open-door { to { transform:translateX(var(--out,-101%)); } }
  @keyframes approach { from { transform:perspective(95cqw) translate3d(calc(var(--direction) * 15%),0,-12cqw) rotateY(calc(var(--direction) * -16deg)); opacity:.45; } }
  .hanging { position:absolute; top:8%; left:50%; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center;
    padding:5px 16px 7px; color:#fffaf0; background:linear-gradient(175deg,#236458,#09392f); border:2px solid #e8ba75; border-radius:6px;
    box-shadow:0 3px #4e3723,0 6px 12px #160e1299; font-size:clamp(16px,4.7cqw,26px); font-weight:780; white-space:nowrap; line-height:1.15; }
  .hanging small { text-transform:uppercase; font-weight:700; font-size:clamp(10px,2.7cqw,13px); letter-spacing:.16em; color:#ffdf92; margin-bottom:2px; }
  .hanging::before, .hanging::after { content:""; position:absolute; width:2px; height:120px; background:#463529; bottom:100%; left:12%; }
  .hanging::after { left:auto; right:12%; }
  .tour .dept::before { box-shadow:0 5px 9px 3px #1c110b54; width:min(80%,30vh); left:50%; transform:translateX(-50%); }
  .tour .dept.far::before, .tour .dept.near::before { bottom:12%; }
  .tour .dept.rear::before { width:92%; }
  .tour .dept .nm { font-size:clamp(12px,3.55cqw,17px); padding:4px 8px; border-bottom:2px solid #e5b563; }
  .tour .dept.rear { flex-direction:column-reverse; gap:4%; }
  .tour .rear .nm { display:flex; flex-direction:column; align-items:center; background:#163e37; padding:3px 6px; min-width:74%; }
  .rear .nm svg { width:100%; height:clamp(18px,7cqw,34px); }
  .tour .rear .mini { top:auto; bottom:7%; }
  .tour .rear .emo { flex:0 1 54%; }
  .tour .rear.cool .emo { background:#23404a; box-shadow:0 3px #20353b; }
  .tour .rear.frozen .nm { position:relative; left:auto; transform:none; min-width:38%; }
  .tour .dept .short-name { display:inline; }
  .tour .dept .full-name { display:none; }
  .tour .far, .tour .near { --dir:1; perspective:62cqw; perspective-origin:center 20%; }
  .tour .right { --dir:-1; }
  .tour .far .emo, .tour .near .emo { transform:rotateY(calc(var(--dir) * 26deg)) rotateX(5deg); transform-origin:center bottom;
    width:100%; filter:drop-shadow(0 3px 2px #2216046b); }
  .tour .far .emo { width:86%; transform:rotateY(calc(var(--dir) * 36deg)) translateZ(-1.5cqw); }
  .tour .dept .mini { right:6%; }
  .tour .dept.left .mini { right:auto; left:6%; }
  .tour .dept .b-light { display:none; }
  .tour .dept .mini b { font-size:clamp(10px,2.8cqw,13px); }
  .tour .dept.near .nm, .tour .dept.far .nm { margin-top:-4px; }
  .turns { position:absolute; left:50%; top:66%; transform:translate(-50%, -50%); display:flex; gap:8px; }
  .turn { width:clamp(42px,12cqw,54px); aspect-ratio:1; padding:0; border-radius:50%; background:#113e35; color:white; cursor:pointer;
    display:grid; place-items:center; border:2px solid #fff9dc; box-shadow:0 4px 6px #4327135c; }
  .turn:active { background:#23715e; }
  .turn svg { width:60%; height:60%; }
  .turn:first-child svg { transform:rotate(180deg); }
  .basket { position:absolute; bottom:100%; height:110%; width:55%; left:22.5%; box-sizing:border-box;
    display:flex; justify-content:center; align-items:flex-start; background:#26474c80; border-radius:7px;
    transform:perspective(28cqw) rotateX(-31deg); transform-origin:center bottom; box-shadow:inset 0 2px 0 2px #4c5b62; }
  .basket::after { content:""; position:absolute; inset:0; border:3px solid #b9c9cb; border-radius:7px;
    background:repeating-linear-gradient(90deg,#5c6e71 0 1px,#e6f4f6 1px 2px,transparent 2px 13px),
      repeating-linear-gradient(#556469 0 1px,#e6f4f6 1px 2px,transparent 2px 13px); }
  .checkout .basket svg { width:43%; height:100%; flex:none; margin:-5% -5% 0; transform:rotate(-9deg); }
  .checkout .basket svg:nth-child(2) { transform:translateY(-13%) rotate(9deg); }
  .checkout .basket svg:nth-child(3) { transform:rotate(12deg); }
  .live .checkout.bounce .basket svg { animation:fill .55s cubic-bezier(.2,.7,.2,1) backwards; }
  @keyframes fill { from { opacity:.4; transform:translateY(-45%); } }
  .tour .checkout { padding:2px 9px; justify-content:center; gap:6px; }
  .tour .checkout .total { gap:1px; }
  .tour .checkout .till, .tour .ware { display:none; }
  .tour .checkout .bar { height:3px; }
  @container (max-width:350px) {
    .tour .dept .nm { font-size:11px; padding:3px 4px; }
    .turns { gap:3px; }
  }
  @container (min-width:640px) {
    .hanging { top:5%; font-size:21px; }
    .tour .dept .nm { font-size:15px; }
    .tour .dept.rear .nm { flex-direction:row; min-width:0; gap:8px; justify-content:center; }
    .rear .nm svg { height:24px; width:38px; }
    .tour .near .emo { max-width:22vh; }
    .tour .far .emo { max-width:18vh; }
    .tour .far.cool .emo, .tour .far.drinks .emo { max-width:13vh; }
    .tour .dept.far { margin-left:calc(var(--dir) * 5%); }
    .tour .dept.near .mini, .tour .dept.far .mini { top:0; left:50%; right:auto; transform:translateX(-50%); }
    .tour .dept.near::before { width:min(80%,22vh); }
    .tour .dept.far::before { width:min(80%,15vh); }
    .tour .turns { gap:3cqw; }
    .tour .checkout .total { flex-direction:row; gap:12px; font-size:16px; }
    .tour .checkout .bar { min-width:60px; width:10cqw; }
    .tour .checkout .of { white-space:nowrap; }
    .basket { width:36%; left:32%; }
  }
`;

  // frontend/src/market-floor.js
  var FLOOR_CSS = `
  .box { container-type:inline-size; --floor:#f7f6ef; --ink:#163c34; --accent:#05684e; --trim:#16614f; }
  .box.dark { --floor:#142c2b; --ink:#f6faf3; --trim:#0c4239; --accent:#60d4ae; }
  .box .head, .box.dark .head { background:var(--trim); color:#fff; border:0; gap:9px; padding:10px 16px; }
  .head .brand, .search svg, .slot svg, .me svg, .routebtn svg, .checkout svg { width:20px; height:20px; flex:none; }
  .head .brand { display:flex; width:34px; height:34px; }
  .in-aisle .brand { display:none; }
  .box:not(.in-aisle) .title { font-size:clamp(16px,2.1cqw,22px); font-weight:750; letter-spacing:-.03em; }
  .box .head .search { position:relative; flex-basis:clamp(156px,43cqw,320px); }
  .search svg { position:absolute; top:50%; left:11px; transform:translateY(-50%); color:#386b5a; pointer-events:none; }
  .box .head .search input { border:0; padding:9px 10px 9px 39px; height:42px; font-size:16px; border-radius:14px; background:#fff; color:#152e26; }
  .head .search input::placeholder { color:#576860; opacity:1; }
  .head .search input:focus, .head button:focus-visible { outline:3px solid #ffc548; outline-offset:2px; }
  .head .pill.back { background:#fff; color:#14523f; }
  .slot { align-self:center; display:flex; align-items:center; justify-content:center; gap:7px; flex:none; box-sizing:border-box;
    max-width:calc(100% - 24px); margin:5px 0; padding:5px 13px; border-radius:12px; text-align:center;
    font-weight:600; font-size:12px; line-height:1.35; text-wrap:balance; overflow-wrap:anywhere; color:#19533e; background:#dcefe1; }
  .slot svg { width:18px; height:18px; }
  .slot.soon { color:#942916; background:#ffe3d4; }
  .in-aisle .slot { display:none; }

  /* The plan and the action bar share the space left by the actual slot text. */
  .box:not(.in-aisle) .body { display:flex; flex-direction:column; }
  .plan { flex:1 0 410px; position:relative; isolation:isolate; overflow:hidden; padding:6px 6px 12px; box-sizing:border-box; }
  .narrow .plan { flex-basis:476px; padding:5px 5px 12px; }
  .floor { position:relative; height:100%; box-sizing:border-box; isolation:isolate; border-radius:12px;
    background:radial-gradient(ellipse at 50% 30%,#fffcf0,#e4d9c4 78%,#b49d84);
    box-shadow:inset 0 0 0 2px #38221948,inset 0 8px 24px #3215084d; transition:transform .26s ease-in, opacity .26s ease-in; }
  .floor.evening { background:radial-gradient(ellipse at 50% 36%,#fff5cd,#c5a889 90%); }
  .dark .floor { background:radial-gradient(ellipse at 50% 30%,#747975,#444949 75%,#353633); }
  .dark .floor.evening { background:radial-gradient(ellipse at 50% 30%,#827462,#524d47 75%,#343531); }
  .floor.zoom { transform:scale(1.7); opacity:0; }
  .tiling { position:absolute; inset:0; overflow:hidden; border-radius:inherit; pointer-events:none; }
  .tiling::before { content:""; position:absolute; inset:-45% -30% -18%; transform:perspective(80cqw) rotateX(38deg);
    background:repeating-linear-gradient(90deg, #fff5 0 1px,#180d0926 1px 2px,transparent 2px var(--sq)),
      repeating-linear-gradient(#fff5 0 1px,#180d0926 1px 2px,transparent 2px var(--sq)),
      conic-gradient(#fff1 25%,#63390909 25% 50%,#fff1 50% 75%,#63390909 75%) 0 0/calc(2 * var(--sq)) calc(2 * var(--sq));
    --sq:clamp(35px,8cqw,65px); }
  .tiling::after { content:""; position:absolute; inset:0 0 auto; height:13%; border-radius:inherit;
    background:linear-gradient(180deg,#30201685,transparent 30%,#25150aad),
      repeating-linear-gradient(90deg,#86502d 0 2px,#bc7543 2px 6px,#d39b6a 6px 8px); box-shadow:0 6px 12px #291b104d; }
  .dept, .checkout { position:absolute; box-sizing:border-box; margin:0; padding:0; font:inherit; cursor:pointer;
    -webkit-tap-highlight-color:transparent; touch-action:manipulation; }
  .dept { isolation:isolate; --rail:#234c45; display:flex; flex-direction:column; align-items:center; justify-content:center;
    border:0; color:white; background:none; overflow:visible; transition:transform .16s ease; }
  .dept::before { content:""; position:absolute; bottom:4%; left:7%; right:7%; height:13%; background:#2618044f;
    border-radius:45%; box-shadow:0 3px 6px 2px #22160445; z-index:-1; }
  .dept .emo { display:flex; align-items:center; justify-content:center; flex:1 1 0%; min-height:0;
    width:100%; font-size:clamp(18px,4cqw,34px); line-height:1; pointer-events:none; }
  .dept .emo svg { width:100%; height:100%; overflow:hidden; }
  .dept .nm { position:relative; flex:none; display:block; font-size:clamp(11px,1.25cqw,16px); line-height:1.12; letter-spacing:-.01em;
    font-weight:740; text-align:center; text-wrap:balance; overflow-wrap:anywhere; max-width:100%; box-sizing:border-box;
    background:var(--rail); padding:3px 7px; border-radius:4px; box-shadow:inset 0 1px #fff3,0 2px #0005,0 3px 4px #150f0438; }
  .dept .short-name { display:none; }
  .dept.back { flex-direction:column-reverse; gap:1px; }
  .dept.back .nm { padding:3px 10px; border-bottom:2px solid #ffc66a; background:#163f38; }
  .dept.back .emo { background:#415c61; box-shadow:0 2px #1e3034,0 5px 5px #27181159; }
  .dept.back[data-dept=meat] .nm { border-color:#ff8c77; }
  .dept.back[data-dept=fish] .nm { border-color:#77d8fc; }
  .dept.fresh, .dept.bakery { --rail:#315627; }
  .dept.bakery { --rail:#784222; }
  .dept.cool, .dept.drinks { --rail:#24495d; }
  .dept.frozen { --rail:#126086; }
  .dept.frozen .nm { position:absolute; bottom:0; left:50%; transform:translateX(-50%); }
  .dept.frozen .emo { padding-bottom:6px; }
  .dept.shelf.offer .nm { --rail:#a72b20; }
  .dept .mini { pointer-events:none; position:absolute; top:1px; right:1px; display:flex; flex-wrap:wrap;
    max-width:100%; justify-content:flex-end; z-index:2; gap:1px; }
  .dept.back .mini { top:auto; bottom:1px; }
  .mini b { font-size:11px; line-height:1.15; font-weight:780; padding:2px 5px; border-radius:5px;
    box-shadow:0 1px 2px #22111150,inset 0 1px #fff5; white-space:nowrap; }
  .b-light { background:#fff; color:#3e524a; }
  .b-red { background:#c52e20; color:#fff; }
  .b-need { background:#ffcf47; color:#422e00; }
  .dept.promo, .dept.kiosk { border-radius:9px; gap:3px; border:2px solid #ffebba; color:#fff;
    background:linear-gradient(145deg,#de4831,#a72712); box-shadow:0 3px #884021,0 5px 6px #34140061; }
  .dept.promo .emo { flex:0 1 42%; width:44%; }
  .dept.promo .nm, .dept.kiosk .nm { padding:0; color:inherit; box-shadow:none; background:none; }
  .dept.promo .mini { position:static; flex-wrap:wrap; justify-content:center; }
  .dept.promo .b-red { color:#982810; background:#fff1cf; }
  .dept.kiosk::before, .dept.promo::before { display:none; }
  .dept.kiosk { flex-direction:row; background:linear-gradient(145deg,#fff8df,#ffdcac); color:#814214; }
  .dept.kiosk.wishes { background:linear-gradient(145deg,#fff5fc,#ffc9d3); color:#9d3051; border-color:#fff1fa; }
  .dept.kiosk .emo { flex:0 1 35%; max-width:34px; height:76%; }
  .dept:focus-visible, .checkout:focus-visible, .routebtn:focus-visible, .viewbtn:focus-visible, .turn:focus-visible {
    outline:3px solid #1672c4; outline-offset:1px; z-index:6; }
  @media (hover:hover) { .floor .dept:hover { transform:translateY(-3px); } }
  .dept:active, .dept.go { transform:translateY(2px); }
  .plan.intro .dept, .plan.intro .checkout { animation:rise .35s ease-out backwards; animation-delay:calc(var(--i) * 15ms); }
  @keyframes rise { from { opacity:0; transform:translateY(-5px); } }
  @keyframes need { 50% { transform:scale(1.08); } }
  .live .dept.flash { animation:flash .6s ease-in-out 3; z-index:3; }
  @keyframes flash { 50% { box-shadow:0 0 0 4px #f4ad19,0 6px 9px #16382629; } }
  .sign { box-sizing:border-box; position:absolute; transform:translate(-50%, -50%); width:clamp(16px,2.4cqw,22px); aspect-ratio:1; border-radius:5px;
    background:#12483d; border:1px solid #fff4; color:white; font-size:12px; font-weight:750; display:grid;
    place-items:center; pointer-events:none; box-shadow:0 2px #0006; }
  .door { position:absolute; bottom:0; height:5px; pointer-events:none; }
  .door span { position:absolute; bottom:7px; left:50%; transform:translateX(-50%); white-space:nowrap; font-size:10px; font-weight:760;
    letter-spacing:.06em; text-transform:uppercase; }
  .me { position:absolute; z-index:4; transform:translate(-50%, -50%); width:30px; height:30px; border-radius:50%; background:#fff;
    color:#08654a; display:grid; place-items:center; box-shadow:0 0 0 2px #158160,0 3px 6px #16382630; pointer-events:none;
    transition:left .42s cubic-bezier(.5,0,.2,1), top .42s cubic-bezier(.5,0,.2,1); }
  .me span { display:flex; }
  .me.drive { transition:left .26s cubic-bezier(.5,0,.3,1), top .26s cubic-bezier(.5,0,.3,1) .2s; }
  .me.drive span { animation:wobble .23s ease-in-out 2; }
  @keyframes wobble { 25% { transform:rotate(-14deg); } 75% { transform:rotate(10deg); } }
  .checkout { color:#fff;
    display:flex; align-items:center; justify-content:space-between; padding:4px 3% 4px 2%; gap:10px; }
  .checkout .till { width:21%; height:86%; border-radius:6px; background:repeating-linear-gradient(#25453f 0 7px,#193631 7px 10px); border:2px solid #89b3a5; }
  .checkout .total { display:flex; flex-direction:column; align-items:center; gap:3px; font-size:clamp(15px,1.8cqw,20px);
    font-weight:750; font-variant-numeric:tabular-nums; min-width:0; }
  .checkout .digits { display:flex; gap:6px; align-items:center; white-space:nowrap; }
  .checkout .sum { font-size:inherit; border-left:1px solid #ffffff50; padding-left:8px; }
  .checkout .bar { width:100%; min-width:120px; height:5px; border-radius:4px; background:#ffffff40; overflow:hidden; }
  .checkout .bar i { display:block; height:100%; border-radius:4px; background:#94ecae; transition:width .5s ease, background-color .3s; }
  .checkout .bar.over i { background:#ffb13e; }
  .checkout .of { overflow-wrap:anywhere; font-size:11px; font-weight:600; color:#d5eee4; }
  .checkout .bar.over + .of { color:#ffd47c; }
  .checkout .bar.over + .of::before { content:"! "; font-weight:800; }
  .checkout > svg { background:#ffffff24; padding:5px; border-radius:50%; }
  .checkout.bounce { animation:none; }
  .checkout.bounce .total { animation:sum-pop .45s ease; }
  @keyframes sum-pop { 40% { transform:scale(1.09); } }
  .ware { position:absolute; left:7%; width:12%; top:8%; bottom:8%; overflow:hidden; pointer-events:none; }
  .ware img { position:absolute; left:50%; transform:translateX(-50%); width:26px; aspect-ratio:1; object-fit:contain; border-radius:6px;
    background:#fff; animation:ride 4.5s linear infinite; animation-delay:calc(var(--k) * -1.5s); }
  @keyframes ride { from { top:-65%; } to { top:110%; } }

  .checkout { background:linear-gradient(155deg,#165c48,#08382e); border:3px solid #25443e; border-radius:10px;
    box-shadow:inset 0 2px 0 #408169,0 2px 0 #899c91,0 5px 0 #223433,0 7px 8px #19160cb3; }
  .checkout .till { position:relative; }
  .checkout .till::after { content:""; position:absolute; left:-2px; right:-2px; top:8%; height:2px; background:#ffb579; box-shadow:0 0 4px #ff5f28; }
  .live .checkout .till::after { animation:scanner 3s ease-in-out infinite; }
  @keyframes scanner { 0%,65%,100% { opacity:.4; } 80% { opacity:1; } }
  .routebar { position:sticky; bottom:0; z-index:5; display:flex; flex:none; align-items:center; justify-content:center; gap:8px; padding:4px 8px 7px; background:var(--floor); }
  .routebtn, .viewbtn { display:flex; align-items:center; justify-content:center; gap:7px; min-height:44px;
    border:none; border-radius:12px; padding:8px 16px; font:inherit; font-weight:750; font-size:14px; cursor:pointer;
    color:#183e31; background:#ffcd56; box-shadow:0 2px 0 #db9f28; }
  .viewbtn { color:white; background:#156150; box-shadow:0 2px #043c30; }
  .viewbtn svg { width:20px; height:20px; }
  .box:not(.in-aisle) .body { scroll-padding-bottom:60px; }
  .routebtn:active, .viewbtn:active { transform:translateY(2px); box-shadow:none; }
  .routebar .hint { padding:0; max-width:42ch; }
  .plan .ver { position:absolute; left:50%; transform:translateX(-50%); bottom:0; font-size:9px; line-height:11px;
    background:var(--floor); border-radius:4px 4px 0 0; opacity:.87; padding:0 4px; pointer-events:none; }

  .narrow .head { padding:7px 10px; gap:6px; }
  .narrow .head .brand { width:28px; height:28px; }

  .narrow .dept .nm { font-size:clamp(10px,2.95cqw,14px); padding:2px 4px; }
  .narrow .dept.kiosk .nm, .narrow .door.exit span { display:none; }
  .narrow .dept.kiosk .emo { flex-basis:68%; }
  .narrow .dept .mini b { font-size:clamp(9px,2.5cqw,11px); padding:2px 3px; }
  .narrow .dept.promo { gap:1px; }
  .narrow .dept.kiosk:has(.b-red) .emo { margin-right:15%; }
  .narrow .dept.promo .nm { font-size:12px; }
  .narrow .sign { width:clamp(10px,3.6cqw,17px); font-size:10px; }
  .narrow .door span { font-size:9px; }
  .narrow .me { width:18px; height:18px; }
  .narrow .me svg { width:13px; height:13px; }
  .narrow .routebtn, .narrow .viewbtn { padding:7px; gap:5px; font-size:clamp(11px,3.2cqw,14px); }
  .narrow .routebtn { flex:1; max-width:340px; }
  .narrow .viewbtn { flex:1 0 34%; max-width:40%; }
  .narrow .routebar .hint { font-size:11px; flex:1 1 60%; }
  .narrow .checkout { padding:3px 6px; gap:3px; justify-content:center; }
  .narrow .checkout .till, .narrow .ware { display:none; }
  .narrow .checkout .total { gap:5px; font-size:clamp(13px,4cqw,18px); }
  .narrow .checkout .digits { gap:4px; flex-wrap:wrap; justify-content:center; }
  .narrow .checkout .sum { padding-left:5px; }
  .narrow .checkout > svg { width:15px; padding:0; background:none; }
  .narrow .checkout .bar { min-width:80px; }
  .narrow .checkout .of { font-size:10px; }
  @container (max-width:900px) {
    .box:not(.narrow) .dept.kiosk { flex-direction:column; gap:0; }
    .box:not(.narrow) .dept.kiosk .nm { max-width:100%; }
    .box:not(.narrow) .dept.kiosk .emo { width:48%; height:58%; }
    .dept .mini .b-light { display:none; }
    .dept .full-name { display:none; }
    .dept .short-name { display:inline; }
    .dept .mini b { padding:3px 4px; }
    .me { width:22px; height:22px; }
    .me svg { width:16px; height:16px; }
    .door span { font-size:9px; }
  }
  @container (max-width:480px) {
    .narrow .head .search { flex-basis:46%; }
    .narrow .head .search input { padding-left:32px; }
    .narrow .head .search svg { left:9px; width:17px; }
    .narrow .search input::placeholder { font-size:13px; }

    .narrow .routebtn svg:last-child { display:none; }
  }
  @container (max-width:350px) {
    .narrow .head { padding-inline:6px; gap:4px; }
    .narrow .head .brand { width:23px; height:23px; }
    .narrow .head .title { font-size:15px; }
    .narrow .head .search { flex-basis:45%; }
    .narrow .head .search input { padding:6px 8px; }
    .narrow .head .search svg { display:none; }
    .narrow .dept .mini b { padding:2px; font-size:9px; }
    .narrow .checkout > svg { display:none; }
    .narrow .dept .nm { font-size:10px; }
  }

  .live .counter-glint, .live .display-glint { animation:glimmer 8s ease-in-out infinite; animation-delay:calc(var(--i) * -.5s); }
  .live .counter-glint { animation-name:cold-glass; }
  @keyframes cold-glass { 0%,60%,100% { transform:translateX(-4px); opacity:.5; }
    78% { transform:translateX(15px); opacity:1; } 90% { transform:translateX(10px); opacity:.75; } }
  @keyframes glimmer { 0%, 62%, 100% { opacity:.52; } 75% { opacity:1; } 90% { opacity:.32; } }
  .plan:not(.live) *, .plan:not(.live) *::before, .plan:not(.live) *::after { animation:none !important; transition:none !important; }
  @media (prefers-reduced-motion: reduce) {
    .plan *, .plan *::before, .plan *::after, .aisle { animation:none !important; transition:none !important; }
    .walker, .steam, .snow, .ware, .automatic-doors { display:none; }
  }
  .walker { position:absolute; inset:0; pointer-events:none; z-index:0; animation:stroll var(--t, 30s) linear infinite; animation-delay:var(--d, 0s); }

  .walker i { position:absolute; left:-7px; top:-9px; width:14px; height:16px; border-radius:6px; background:var(--c);
    box-shadow:inset 0 -4px #14232777,0 3px 3px #331e0859; animation:step .65s ease-in-out infinite alternate; }
  .walker i::before { content:""; position:absolute; left:1px; top:-4px; width:12px; height:11px; border-radius:50%;
    background:var(--hair); box-shadow:0 2px #ffc792,inset 1px 2px #fff3; }
  .walker i::after { content:""; position:absolute; left:-1px; top:10px; width:14px; height:9px; border:1px solid #758388; border-radius:2px;
    background:radial-gradient(circle at 30% 45%,#da5d34 0 2px,transparent 3px),radial-gradient(circle at 70% 40%,#87b72f 0 2px,transparent 3px),#dee7e8; }
  @keyframes step { from { transform:rotate(-4deg); } to { transform:rotate(4deg) translateY(-1px); } }
  @keyframes stroll { 0%, 100% { transform:translate(var(--x1), var(--y1)); } 22% { transform:translate(var(--x1), var(--y2)); } 30% { transform:translate(var(--x1), var(--y2)); }
    50% { transform:translate(var(--x2), var(--y2)); } 72% { transform:translate(var(--x2), var(--y3)); } 80% { transform:translate(var(--x2), var(--y3)); }
    90% { transform:translate(var(--x1), var(--y3)); } 96% { transform:translate(var(--x1), var(--y1)); } }
  .door i { position:absolute; top:0; bottom:0; width:50%; background:linear-gradient(180deg, #e9f7ff, #8fd3ff); }
  .door i:first-of-type { left:0; transform-origin:left; } .door i:last-of-type { right:0; transform-origin:right; }
  .door { background:#2c3036; }
  .live .door i { animation:slide 7s ease-in-out infinite; } .live .door.exit i { animation-delay:-3.2s; }
  @keyframes slide { 0%, 55%, 100% { transform:scaleX(1); } 65%, 90% { transform:scaleX(.18); } }
  .steam { position:absolute; left:22%; top:8%; width:56%; height:40%; pointer-events:none; }
  .steam i { position:absolute; bottom:0; width:9px; height:9px; border-radius:50%; background:rgba(255,255,255,.75); filter:blur(2px); opacity:0; animation:steam 3.2s ease-out infinite; }
  .steam i:nth-child(1) { left:10%; } .steam i:nth-child(2) { left:48%; animation-delay:-1.1s; } .steam i:nth-child(3) { left:84%; animation-delay:-2.2s; }
  @keyframes steam { 0% { opacity:0; transform:translateY(0) scale(.6); } 25% { opacity:.8; } 100% { opacity:0; transform:translateY(-26px) scale(1.7); } }
  .snow { position:absolute; inset:0; pointer-events:none; overflow:hidden; border-radius:inherit; }
  .snow i { position:absolute; font-style:normal; font-size:11px; color:#fff; opacity:0; animation:twinkle 4s ease-in-out infinite; }
  .snow i:nth-child(1) { left:8%; top:20%; } .snow i:nth-child(2) { left:31%; top:55%; animation-delay:-1.3s; } .snow i:nth-child(3) { left:68%; top:18%; animation-delay:-2.1s; }
  .snow i:nth-child(4) { left:88%; top:52%; animation-delay:-3s; }
  @keyframes twinkle { 50% { opacity:.95; transform:scale(1.25) rotate(40deg); } }
  .path { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:1; overflow:visible; }
  .path polyline { fill:none; stroke:#1e88e5; stroke-width:4; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:2 11; vector-effect:non-scaling-stroke; opacity:.85; }
  .live .path polyline { animation:march 1s linear infinite; }
  @keyframes march { to { stroke-dashoffset:-13; } }
  .stopno { position:absolute; top:0; left:0; z-index:3; min-width:22px; height:22px; box-sizing:border-box; padding:0 5px; border-radius:11px; background:#1e88e5; color:#fff;
    font-size:12px; font-weight:800; display:flex; align-items:center; justify-content:center; box-shadow:0 0 0 2px #fff, 0 3px 6px rgba(0,0,0,.35); }
  .dept.stop-next { z-index:2; } .live .dept.stop-next .stopno { animation:need 1.1s ease-in-out infinite; }
  .dept:has(.stopno) .mini .b-light, .dept:has(.stopno) .mini .b-red { display:none; }
  .narrow .dept .stopno { min-width:17px; height:17px; font-size:10px; padding:0 3px; }
  .dept.stop-done .stopno { background:#2e9d5b; }
  #next { background:#1e88e5; white-space:nowrap; }
`;

  // frontend/src/market-card.js
  var CSS = `
  /* The panel scrolls inside the card, including on short landscape screens. */
  .box .body { min-height:0; }
  .box.viewport {
    max-height:max(180px, calc(var(--market-room, 100dvh) - max(env(safe-area-inset-bottom, 0px), var(--safe-area-inset-bottom, 0px))));
  }
  .wish-row .by { display:block; opacity:.6; font-size:12px; }
  .wish-row button { width:36px; height:36px; border-radius:50%; border:none; cursor:pointer; font-size:17px; flex:0 0 36px; }
  .wish-row .yes { background:#2e9d5b; color:#fff; } .wish-row .no { background:rgba(0,0,0,.08); }
  .inline { display:flex; gap:8px; align-items:flex-end; } .inline .field { flex:1; margin:8px 0 0; } .inline .btn { height:40px; }
  .ingr { display:flex; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid var(--divider-color, rgba(0,0,0,.1)); font-size:15px; cursor:pointer; }
  .ingr input { width:20px; height:20px; flex:0 0 20px; }
  .ingr small { margin-left:auto; opacity:.65; font-size:12px; white-space:nowrap; }
  .ingr.have span { opacity:.6; }
  .thinking { padding:18px 4px; opacity:.75; }
  .live .thinking::after { content:'\u2026'; animation:need 1s ease-in-out infinite; display:inline-block; }
  .aisle { animation:enter .28s ease-out; }
  @keyframes enter { from { opacity:0; transform:scale(.96); } }
  .aisle { padding:4px 0 0; }
  .jump { display:block; margin:6px auto 0; border:none; border-radius:999px; padding:8px 14px; background:rgba(0,0,0,.08); cursor:pointer; font-weight:600; }
  .pill.back { min-height:46px; padding:10px 18px 10px 14px; font-size:16px; border-radius:14px; box-shadow:0 2px 6px rgba(0,0,0,.25); }
  .backbtn { position:absolute; left:14px; bottom:calc(14px + var(--lift, 0px)); z-index:5; width:56px; height:56px; opacity:0; pointer-events:none; transition:opacity .2s; border-radius:50%; border:none; cursor:pointer; font-size:34px; line-height:1; padding:0 4px 6px 0;
    background:var(--trim); color:#fff; box-shadow:0 4px 12px rgba(0,0,0,.35); }
  .scrolled .backbtn { opacity:.94; pointer-events:auto; }
  .backbtn:active, .pill.back:active { transform:scale(.94); }
  .allwait.small { margin:10px 16px 0; font-size:13px; font-weight:500; opacity:.8; }
  .jump.all, .jump.more { background:#2e7d32; color:#fff; padding:10px 18px; font-size:14px; box-shadow:0 2px 6px rgba(0,0,0,.25); }
  .jump.more { margin:0 auto 18px; }
  .allbar { padding:10px 10px 2px; }
  .allbar:empty { display:none; }
  .allsum { font-size:12px; opacity:.7; margin:0 4px 6px; }
  .chips { display:flex; gap:6px; overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch; padding-bottom:4px; }
  .allbar .chips { flex-wrap:nowrap; }
  .chip { flex:none; border:none; border-radius:6px 6px 0 0; padding:7px 12px; font-weight:700; font-size:13px; background:#f4c430; color:#2b2b2b; cursor:pointer; box-shadow:0 2px 0 rgba(0,0,0,.18); }
  .chip small { opacity:.65; font-weight:500; }
  .chip:active { transform:translateY(1px); }
  .aisle.cool .chip, .aisle.frozen .chip { background:#cfe9f7; }
  .aisle.promo .chip { background:#e2231a; color:#fff; }
  .allwait { margin:40px 24px; text-align:center; font-weight:600; }
  .allwait i { display:block; height:8px; margin:14px auto 0; max-width:320px; border-radius:8px; background:rgba(0,0,0,.12); overflow:hidden; }
  .allwait b { display:block; height:100%; width:4%; background:#2e7d32; border-radius:8px; transition:width .6s; }
  .board { margin:10px 10px 18px; }
  .rail { display:flex; }
  .rail span { font-size:13px; font-weight:700; background:#ffce61; color:#193e31; padding:6px 12px; border-radius:11px 11px 0 0; }
  .aisle.cool .rail span, .aisle.frozen .rail span { background:#cfe9f7; }
  .aisle.promo .rail span { background:#e2231a; color:#fff; }
  /* Shelves from the front: uprights left and right, a back wall, a board with a price rail. Rows of one shelf unit stand on each other. */
  .shelfrow { --up:#8a6a43; --plank:#b08a5c; --edge:#7b5d3c; --back:linear-gradient(180deg, rgba(190,150,95,.14), rgba(150,105,55,.26));
    display:flex; gap:10px; overflow-x:auto; overflow-y:hidden; padding:12px 10px 0; align-items:flex-end; position:relative;
    background:linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,0) 12px), repeating-linear-gradient(90deg, rgba(90,60,20,.07) 0 2px, transparent 2px 66px), var(--back);
    border-radius:0 8px 0 0; border:solid var(--up); border-width:0 7px; border-bottom:13px solid var(--plank);
    box-shadow:inset 0 -2px 0 rgba(255,255,255,.28), 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); scroll-snap-type:x proximity; -webkit-overflow-scrolling:touch; scrollbar-width:thin; }
  .shelfrow.next { margin-top:3px; border-radius:0; }
  /* rows that fit the width do not scroll sideways: no scroller, no layer of their own on a phone */
  .shelfrow.w { overflow:hidden; -webkit-overflow-scrolling:auto; scroll-snap-type:none; }
  .shelfrow.vrow, .shelfrow.ghost { min-height:206px; box-sizing:border-box; }
  .board { filter:none; }
  /* cooling shelf: white enamel, light strip on top, cold air */
  .aisle.cool .shelfrow { --up:#dfe9ef; --plank:#e9f1f5; --edge:#8fb4cc; --back:linear-gradient(180deg, rgba(150,210,245,.16), rgba(90,170,225,.3));
    background:linear-gradient(180deg, rgba(255,255,255,.9), rgba(255,255,255,0) 9px), repeating-linear-gradient(180deg, rgba(255,255,255,.1) 0 1px, transparent 1px 9px), var(--back); }
  /* counter (meat, fish, cheese): curved glass above, steel front below */
  .aisle.counter .shelfrow { --up:#c3ccd2; --plank:#d5dce1; --edge:#8e9aa3; border-bottom-width:20px; border-radius:16px 16px 0 0; padding-top:16px;
    background:linear-gradient(180deg, rgba(255,255,255,.75), rgba(255,255,255,.1) 14px, rgba(255,255,255,0) 30px), linear-gradient(112deg, transparent 0 58%, rgba(255,255,255,.2) 58% 63%, transparent 63% 66%, rgba(255,255,255,.12) 66% 68%, transparent 68%), var(--back);
    box-shadow:inset 0 -3px 0 #e2231a, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  .aisle.counter .shelfrow.next { border-radius:0; }
  .aisle.d-fish .shelfrow { --back:radial-gradient(circle at 30% 30%, rgba(255,255,255,.7) 0 2px, transparent 3px) 0 0/13px 11px, radial-gradient(circle at 70% 70%, rgba(255,255,255,.5) 0 2px, transparent 3px) 0 0/17px 13px, linear-gradient(180deg, rgba(190,228,246,.5), rgba(150,205,235,.6)); box-shadow:inset 0 -3px 0 #2f8fd0, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  .aisle.d-meat .shelfrow { --back:linear-gradient(180deg, rgba(255,235,235,.3), rgba(245,205,205,.36)); }
  .aisle.d-cheese .shelfrow { --back:repeating-linear-gradient(90deg, rgba(160,110,40,.1) 0 2px, transparent 2px 46px), linear-gradient(180deg, rgba(250,225,150,.28), rgba(225,180,90,.34)); box-shadow:inset 0 -3px 0 #f4c430, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  /* freezer: dark frame, frosted glass */
  .aisle.frozen .shelfrow { --up:#2f6f9c; --plank:#2f6f9c; --edge:#1a4566; --back:linear-gradient(180deg, rgba(200,235,250,.35), rgba(120,190,230,.42));
    background:linear-gradient(180deg, rgba(255,255,255,.7), rgba(255,255,255,0) 12px), linear-gradient(118deg, transparent 0 34%, rgba(255,255,255,.22) 34% 41%, transparent 41% 47%, rgba(255,255,255,.14) 47% 50%, transparent 50%), radial-gradient(circle, rgba(255,255,255,.5) 0 1px, transparent 2px) 0 0/23px 19px, var(--back); }
  /* fruit and vegetables: wooden crates on green */
  .aisle.fresh .shelfrow { --up:#8a6a43; --plank:#c39a62; --edge:#7a5a34; --back:radial-gradient(circle, rgba(255,255,255,.16) 0 2px, transparent 3px) 0 0/18px 18px, linear-gradient(180deg, rgba(74,148,81,.2), rgba(52,120,60,.32));
    border-bottom-style:solid; box-shadow:inset 0 -2px 0 rgba(255,255,255,.28), inset 0 -15px 0 -13px transparent, 0 3px 0 var(--edge), 0 9px 12px rgba(0,0,0,.2); }
  /* bakery: baskets */
  .aisle.bakery .shelfrow { --up:#7a4e24; --plank:#b9813f; --edge:#6d4420; --back:repeating-linear-gradient(45deg, rgba(150,95,35,.1) 0 6px, transparent 6px 12px), repeating-linear-gradient(-45deg, rgba(150,95,35,.1) 0 6px, transparent 6px 12px), linear-gradient(180deg, rgba(235,190,120,.22), rgba(200,145,75,.3)); }
  /* drinks: steel racks */
  .aisle.drinks .shelfrow { --up:#544a86; --plank:#6a5ba5; --edge:#40366e; --back:linear-gradient(180deg, rgba(130,115,190,.16), rgba(95,80,160,.28)); }
  .aisle.promo .shelfrow { --up:#b71c15; --plank:#e2231a; --edge:#96140f; --back:linear-gradient(180deg, rgba(255,225,77,.16), rgba(226,35,26,.14)); }
  /* the price tags sit on the rail of the board */
  .aisle .p .img { border-radius:13px 13px 0 0; box-shadow:none; }
  .aisle .p .name { color:#1e392e; background:#fff; margin:0; padding:4px 6px; font-weight:600; }
  .aisle .p .tag { border:0; border-top:1px dashed #183e312b; border-radius:0; color:#14523f; }
  .aisle .p .fav { color:#6b756d; box-shadow:0 1px 3px #183e3133; }
  .aisle .p .fav.on { color:#c72e22; }
  .aisle .p.ok .img { box-shadow:inset 0 0 0 3px #2e9d5b; }
  .cartbtn { background:#0b614a; border:2px solid #fff; box-shadow:0 4px 14px #062e2459; }
  .cartbtn .ico svg { display:block; width:24px; height:24px; margin-bottom:3px; }
  .box.dark .sheet-in { background:var(--card-background-color,#173932); color:var(--primary-text-color,#fff); }
  .cart-row { border-color:var(--line); padding-block:10px; }
  .cart-row img { background:#fff; border-radius:10px; }
  .cart-name { font-weight:600; overflow-wrap:anywhere; }
  .cart-price { font-weight:700; }
  .stepper button { width:40px; height:40px; color:#125441; background:#e6f4eb; border:none; font-weight:700; }
  .stepper button[data-plus] { background:#09634b; color:#fff; }
  .dark .stepper button[data-plus] { background:#217659; }
  @container (max-width:440px) {
    .sheet-in { padding-inline:12px; }
    .cart-row:not(.wish-row) { display:grid; grid-template-columns:40px 1fr auto; gap:4px 9px; }
    .cart-row img, .cart-row .cart-ph { grid-row:1 / 3; }
    .cart-name { grid-column:2 / -1; }
    .wish-row { gap:6px; }
    .cart-list { clear:both; }
    .stepper { gap:3px; }
    .cart-price { justify-self:end; }
  }
  .spacer { height:110px; }
  .narrow.in-aisle .search { display:none; }
`, COUNTERS = ["meat", "fish", "cheese"], PicnicMarketCard = class extends PicnicBaseCard {
    static defaults() {
      return { title: "", height: "calc(100dvh - 120px)", hidden: [], per_shelf: 6, start_in_3d: !0, animations: !0, history_back: !0, budget: "", wish_mode: !1, persons: 4 };
    }
    static getConfigElement() {
      return document.createElement("picnic-market-card-editor");
    }
    static getStubConfig() {
      return { title: "" };
    }
    getCardSize() {
      return 12;
    }
    getGridOptions() {
      return { columns: "full", rows: "auto" };
    }
    setConfig(config) {
      let changed = this._config && !!this._config.wish_mode != !!config?.wish_mode, start = config?.start_in_3d !== !1;
      this._config?.start_in_3d !== start && (this._tour = start ? 0 : null), super.setConfig(config), !changed && this._view === "market" && !this._walking && !this._routing && this._showMarket(), changed && this._box && this._hass && (this._sheetOpen() && this.closeSheet(), this._route = null, this._showMarket());
    }
    _build() {
      this.shadowRoot.innerHTML = `<style>${BASE_CSS}${CSS}${FLOOR_CSS}${TOUR_CSS}</style>
      <ha-card><div class="box" id="box">
        <div class="head">
          <button class="pill back" id="back" hidden></button>
          <button class="pill" id="next" hidden></button>
          <span class="brand">${marketIcon("shop")}</span>
          <span class="title" id="title"></span>
          <form class="search" id="form">${marketIcon("search")}<input id="q" type="search" autocomplete="off" enterkeyhint="search"></form>
        </div>
        <div class="slot" id="slot" hidden>${marketIcon("truck")}<span></span></div>
        <div class="body" id="body"></div>
        <button class="backbtn" id="back2" hidden>\u2039</button>
        <button class="cartbtn" id="cart" hidden><span class="ico">${marketIcon("cart")}</span><b class="n">\u2013</b><small class="sum"></small></button>
        <div class="toast" id="toast" hidden></div>
        <div class="sheet" id="sheet" hidden></div>
      </div></ha-card>`;
      let $ = (id) => this.shadowRoot.getElementById(id);
      this._box = $("box"), this._lists = {}, this._nav = this._nav || [], this.shadowRoot.addEventListener("error", (e2) => {
        let img = e2.target;
        img && img.tagName === "IMG" && img.dataset.full && img.src !== img.dataset.full && (noSmallPictures(), img.src = img.dataset.full);
      }, !0), typeof MutationObserver < "u" && new MutationObserver(() => this._watchRows()).observe($("body"), { childList: !0, subtree: !0 }), $("back").addEventListener("click", () => this._back()), $("back2").addEventListener("click", () => this._back()), this.addEventListener("keydown", (e2) => {
        e2.key === "Escape" && (this._nav.length || this._sheetOpen()) && (e2.stopPropagation(), this._back());
      }), $("body").addEventListener("scroll", () => this._box.classList.toggle("scrolled", $("body").scrollTop > 160), { passive: !0 }), $("next").addEventListener("click", () => this._routeNext()), $("form").addEventListener("submit", (e2) => {
        e2.preventDefault();
        let q = $("q").value.trim();
        q && ($("q").blur(), this._showSearch(q));
      }), $("cart").addEventListener("click", () => this.showCart());
      let swipe = null;
      $("body").addEventListener("pointerdown", (e2) => {
        swipe = e2.isPrimary && e2.pointerType === "touch" && e2.target.closest(".tour") ? e2 : null;
      }), $("body").addEventListener("pointercancel", () => {
        swipe = null;
      }), $("body").addEventListener("pointerup", (e2) => {
        let start = swipe;
        if (swipe = null, !start || e2.pointerId !== start.pointerId || this._tour == null || !start.target.isConnected) return;
        let dx = e2.clientX - start.clientX;
        Math.abs(dx) > Math.max(50, Math.abs(e2.clientY - start.clientY) * 1.5) && this._turn(dx > 0 ? -1 : 1);
      }), $("body").addEventListener("click", (e2) => {
        if (e2.target.closest(".viewbtn")) return this._turn(0);
        let turn = e2.target.closest("[data-turn]");
        if (turn) return this._turn(Number(turn.dataset.turn));
        let d = e2.target.closest("[data-dept]");
        if (d) return this._walkTo(d);
        if (e2.target.closest(".checkout")) return this.showCart();
        if (e2.target.closest(".routebtn")) return this._routeStart();
        let k = e2.target.closest("[data-kiosk]");
        if (k) return k.dataset.kiosk === "recipes" ? this._showRecipes() : this._showWishes();
        let j = e2.target.closest("[data-jump]");
        if (j) return this._showDept(j.dataset.jump);
        let sec = e2.target.closest("[data-sec]");
        if (sec && this._all) return this._allSection(+sec.dataset.sec);
        if (e2.target.closest("[data-offers]")) return this._showOffers();
        let f = e2.target.closest("[data-fav]");
        if (f) return this._toggleFav(f);
      }), this._drag = new DragController(this._box, {
        items: ".p",
        item: (el) => (this._lists[el.dataset.list] || [])[+el.dataset.i],
        visual: (p2) => ({ image: p2.image }),
        targets: () => [{ el: $("cart"), id: "cart", margin: 36 }],
        onTap: (p2, el) => {
          flyTo(this._box, el, $("cart"), p2.image), this._take(p2, el).catch(() => {
          });
        },
        onDrop: (p2, el) => this._take(p2, el).catch(() => {
        })
      }), window.ResizeObserver && new ResizeObserver(() => {
        this._pin?.();
        let narrow = this._box.clientWidth < 640;
        this._box.classList.toggle("narrow", narrow), narrow !== this._narrow && (this._narrow = narrow, this._view === "market" && this._showMarket());
      }).observe(this._box);
    }
    _render() {
      if (!this._box || !this._hass) return;
      let $ = (id) => this.shadowRoot.getElementById(id);
      if (this._box.style.height = this._config.height, this._box.classList.toggle("viewport", /(?:^|[^\d.])100(?:\.0+)?[dls]?vh\b/i.test(this._config.height)), this._pin?.(), $("q").placeholder = this.t("market_search"), $("q").setAttribute("aria-label", $("q").placeholder), this._backLabel(this._nav[this._nav.length - 2]?.title || this.t("back")), this._missing) {
        $("body").innerHTML = `<div class="notice">${esc(this.t("setup_missing"))}</div>`;
        return;
      }
      this._view || this._showMarket();
    }
    _stateChanged(prev, state) {
      this._prepareCatalog();
      let $ = (id) => this.shadowRoot.getElementById(id), cart = state.cart || {};
      $("cart").querySelector(".n").textContent = cart.count ?? "\u2013", $("cart").querySelector(".sum").textContent = this.money(cart.total), prev && prev.cart?.count !== cart.count && [$("cart"), this.shadowRoot.querySelector(".checkout")].forEach((e2) => {
        e2 && (e2.classList.remove("bounce"), e2.offsetWidth, e2.classList.add("bounce"));
      });
      let listsChanged = !prev || prev.staples !== state.staples || prev.offers !== state.offers || prev.country !== state.country || prev.pantry !== state.pantry || prev.wishes !== state.wishes || prev.can_scan !== state.can_scan;
      if (this._view === "market" && listsChanged && !this._walking && !this._routing) this._showMarket();
      else if (this._view === "market" && prev?.cart !== state.cart) {
        let till = this.shadowRoot.querySelector(".checkout");
        till && (till.innerHTML = this._checkoutContent(cart, this._slot()));
      }
      this._view || this._render(), this._sheetKind === "wishes" && (!prev || prev.wishes !== state.wishes) && this._drawWishes();
    }
    connectedCallback() {
      super.connectedCallback(), this._box && this._view === "market" && this._drawSlot(this._slot()), this._pop = this._pop || (() => this._onPop()), window.addEventListener("popstate", this._pop), this._pin = this._pin || (() => {
        this._pinRaf || (this._pinRaf = requestAnimationFrame(() => {
          this._pinRaf = 0, this._pinNow();
        }));
      }), window.addEventListener("scroll", this._pin, { capture: !0, passive: !0 }), window.addEventListener("resize", this._pin, { passive: !0 }), window.visualViewport?.addEventListener("resize", this._pin), window.visualViewport?.addEventListener("scroll", this._pin), this._pin();
    }
    _pinNow() {
      let box5 = this._box;
      if (!box5 || !this.isConnected) return;
      let r2 = box5.getBoundingClientRect();
      if (!r2.width) return;
      let vv = window.visualViewport, top = vv?.offsetTop || 0, bottom = top + (vv?.height || window.innerHeight);
      if (box5.classList.contains("viewport") && (vv?.scale ?? 1) <= 1) {
        let room = Math.floor(bottom - Math.max(r2.top, top));
        if (room !== this._panelRoom) {
          this._panelRoom = room, box5.style.setProperty("--market-room", `${room}px`), this._pin();
          return;
        }
      }
      let lift = Math.max(0, Math.min(Math.round(r2.bottom - bottom), r2.height - 150));
      lift !== this._lift && (this._lift = lift, box5.style.setProperty("--lift", `${lift}px`));
    }
    disconnectedCallback() {
      super.disconnectedCallback(), clearInterval(this._tick), this._tick = null, window.removeEventListener("popstate", this._pop), this._hist = !1, window.removeEventListener("scroll", this._pin, { capture: !0 }), window.removeEventListener("resize", this._pin), window.visualViewport?.removeEventListener("resize", this._pin), window.visualViewport?.removeEventListener("scroll", this._pin), this._pinRaf && (cancelAnimationFrame(this._pinRaf), this._pinRaf = 0);
    }
    // A product from the shelf goes into the cart; something missing from the pantry is reordered (and marked as ordered there).
    _take(p2, el) {
      return this._config.wish_mode ? (el && el.classList.add("busy"), this.run(
        this._hub.call("wish/add", { name: p2.name, product_id: p2.uid || String(p2.id || "").startsWith("name:") ? null : p2.id, image: p2.image || null, price: p2.promo_price ?? p2.price ?? null }),
        this.t("wished", { name: p2.name })
      ).finally(() => {
        el && (el.classList.remove("busy"), el.classList.add("ok"), setTimeout(() => el.classList.remove("ok"), 1400));
      })) : p2.uid ? (el && el.classList.add("busy"), this.run(this._hub.call("pantry/reorder", { uid: p2.uid }), this.t("added", { name: p2.name })).finally(() => {
        el && (el.classList.remove("busy"), el.classList.add("ok"), setTimeout(() => el.classList.remove("ok"), 1400));
      })) : this.addToCart(p2, el);
    }
    /** Pantry items that run low or are used up, per department. */
    _needs() {
      let need = {};
      return (this._state?.pantry || []).forEach((p2) => {
        if (p2.status !== "low" && p2.status !== "empty") return;
        let d = departmentOf(p2.name, this._hidden);
        d && (need[d] = need[d] || []).push(p2);
      }), need;
    }
    /** Weekly budget: a number in the card options or the state of a helper (e.g. input_number). */
    _budget() {
      let b = this._config.budget;
      return b == null || b === "" ? 0 : typeof b == "number" ? b : /^[\d.,]+$/.test(String(b)) ? parseFloat(String(b).replace(",", ".")) || 0 : parseFloat(this._hass.states?.[b]?.state) || 0;
    }
    /** Delivery slot of the Picnic integration: found by its sensors, whatever they are called. */
    _slot() {
      let hass = this._hass, reg = hass.entities || {}, state = (key, option) => {
        let id = option && this._config[option] || Object.keys(reg).find((e2) => reg[e2].platform === "picnic" && reg[e2].translation_key === key);
        return id ? hass.states?.[id]?.state : void 0;
      }, date = (key, option) => {
        let v = state(key, option), d = v ? new Date(v) : null;
        return d && !Number.isNaN(d.getTime()) ? d : null;
      }, now = Date.now(), fmt = (d) => new Intl.DateTimeFormat(hass.locale?.language || hass.language || "en", { weekday: "short", hour: "2-digit", minute: "2-digit" }).format(d), deadline = date("selected_slot_max_order_time", "deadline_entity"), start = date("selected_slot_start", "slot_entity"), minimum = parseFloat(state("selected_slot_min_order_value")) || 0;
      if (deadline && deadline.getTime() > now) {
        let min = Math.floor((deadline.getTime() - now) / 6e4), left = min >= 2880 ? `${Math.floor(min / 1440)} d` : min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`;
        return { text: `${start ? `${fmt(start)} \xB7 ` : ""}${this.t("order_by", { time: fmt(deadline), left })}`, soon: min < 180, minimum };
      }
      let next = date("next_delivery_eta_start") || date("next_delivery_slot_start");
      return next && next.getTime() > now ? { text: `${this.t("delivery", { time: fmt(next) })}`, soon: !1, minimum: 0 } : state("selected_slot_start") !== void 0 ? { text: `${this.t("no_slot")}`, soon: !1, minimum } : null;
    }
    // ------------------------------------------------------------------ wishes and recipes
    closeSheet() {
      super.closeSheet(), this._sheetKind = null, this._histSync(), this._returnFocus && ((this._returnFocus.isConnected ? this._returnFocus : this.shadowRoot.querySelector(".checkout"))?.focus({ preventScroll: !0 }), this._returnFocus = null);
    }
    sheet(html, onReady) {
      let trigger = this.shadowRoot.activeElement;
      trigger?.matches(".checkout, .cartbtn") && (this._returnFocus = trigger), super.sheet(html, onReady), this._histSync(), this._returnFocus && this.shadowRoot.querySelector(".sheet-x")?.focus({ preventScroll: !0 });
    }
    _showWishes() {
      this.sheet('<div id="wishes"></div>'), this._sheetKind = "wishes", this._drawWishes();
    }
    _drawWishes() {
      let root = this.shadowRoot.getElementById("wishes");
      if (!root) return;
      let wishes = this._state?.wishes || [], mine = !!this._config.wish_mode, typed = root.querySelector("#w-name")?.value || "";
      root.innerHTML = `<h3>\u{1F49D} ${esc(this.t("wishes"))} <span class="muted">${wishes.length || ""}</span></h3>
      <div class="cart-list">${wishes.map((w) => `<div class="cart-row wish-row">
        ${w.image ? `<img src="${esc(w.image)}" alt="" loading="lazy">` : '<span class="cart-ph">\u{1F381}</span>'}
        <div class="cart-name">${esc(w.name)}<span class="by">${esc(w.by ? this.t("wish_by", { name: w.by }) : "")}${w.price != null ? ` \xB7 ${this.money(w.price)}` : ""}</span></div>
        ${mine ? "" : `<button class="yes" data-yes="${esc(w.uid)}" aria-label="${esc(this.t("wish_accept"))}">\u2713</button>`}
        <button class="no" data-no="${esc(w.uid)}" aria-label="${esc(this.t("wish_decline"))}">\u2715</button></div>`).join("") || `<p class="muted">${esc(this.t("wishes_empty"))}</p>`}</div>
      <form class="inline" id="w-form"><label class="field">${esc(this.t("wish_new"))}<input id="w-name" autocomplete="off" enterkeyhint="send"></label>
        <button class="btn primary">\u{1F49D} ${esc(this.t("wish_send"))}</button></form>
      ${!mine && wishes.length > 1 ? `<div class="row"><button class="btn primary" id="w-all">\u{1F6D2} ${esc(this.t("wish_all"))}</button></div>` : ""}`, root.querySelector("#w-name").value = typed, root.querySelector("#w-form").onsubmit = (e2) => {
        e2.preventDefault();
        let input = root.querySelector("#w-name"), name = input.value.trim();
        if (!name) {
          input.focus();
          return;
        }
        input.value = "", this.run(this._hub.call("wish/add", { name }), this.t("wished", { name })).catch(() => {
        });
      }, root.querySelectorAll("[data-yes]").forEach((b) => {
        b.onclick = () => {
          b.disabled = !0, this.run(this._hub.call("wish/accept", { uid: b.dataset.yes })).then((r2) => this.toast(this.t("added", { name: r2.name }))).catch(() => {
            b.disabled = !1;
          });
        };
      }), root.querySelectorAll("[data-no]").forEach((b) => {
        b.onclick = () => this.run(this._hub.call("wish/remove", { uid: b.dataset.no })).catch(() => {
        });
      });
      let all = root.querySelector("#w-all");
      all && (all.onclick = async () => {
        all.disabled = !0;
        for (let w of wishes) {
          if (this._config.wish_mode) break;
          try {
            await this._hub.call("wish/accept", { uid: w.uid });
          } catch (err) {
            this.toast(this.t("failed", { error: err?.message || err }), { error: !0 });
            break;
          }
        }
      });
    }
    _showRecipes() {
      if (this._config.wish_mode) return;
      let recent = this._state?.recipes || [];
      this.sheet(`<h3>\u{1F469}\u200D\u{1F373} ${esc(this.t("recipe_title"))}</h3>
      <form class="inline" id="r-form"><label class="field">${esc(this.t("recipe_dish"))}<input id="r-dish" autocomplete="off" enterkeyhint="search"></label>
        <label class="field" style="flex:0 0 76px">${esc(this.t("recipe_persons"))}<select id="r-persons">${[1, 2, 3, 4, 5, 6, 8].map((n) => `<option${n === (this._config.persons || 4) ? " selected" : ""}>${n}</option>`).join("")}</select></label>
        <button class="btn primary">${esc(this.t("recipe_go"))}</button></form>
      <div class="chips" style="margin-top:10px">${recent.map((r2) => `<button class="chip" data-dish="${esc(r2.dish)}" data-persons="${r2.persons || 4}">${esc(r2.dish)}</button>`).join("")}</div>
      <div id="r-out"></div>`, (root) => {
        let out = root.querySelector("#r-out"), input = root.querySelector("#r-dish"), plan = async (dish, persons) => {
          out.innerHTML = `<p class="thinking">${esc(this.t("recipe_thinking"))}</p>`;
          let res;
          try {
            res = await this._hub.call("recipe/plan", { dish, persons });
          } catch (err) {
            out.innerHTML = `<p class="notice">${esc(err?.message || err)}</p>`;
            return;
          }
          let missing = res.ingredients.filter((i) => !i.have).length;
          out.innerHTML = `<h3 style="margin-top:14px">${esc(res.dish)} <span class="muted">${esc(this.t("recipe_missing", { n: missing, all: res.ingredients.length }))}</span></h3>
          ${res.ingredients.map((i, k) => `<label class="ingr${i.have ? " have" : ""}"><input type="checkbox" data-k="${k}"${i.have ? "" : " checked"}><span>${esc(i.name)}</span>
            <small>${i.have ? `\u2713 ${esc(this.t("recipe_have"))}` : `\u{1F7E1} ${esc(this.t("recipe_need"))}`}</small></label>`).join("")}
          <div class="row"><button class="btn primary" id="r-add"></button></div>`;
          let add = out.querySelector("#r-add"), picked = () => [...out.querySelectorAll("input:checked")].map((c2) => res.ingredients[+c2.dataset.k].name), label = () => {
            add.textContent = `\u{1F6D2} ${this.t("recipe_add", { n: picked().length })}`, add.disabled = !picked().length;
          };
          out.onchange = label, label(), add.onclick = async () => {
            if (!this._config.wish_mode) {
              add.disabled = !0, add.textContent = this.t("loading");
              try {
                let r2 = await this.run(this._hub.call("recipe/add", { names: picked() }));
                this.closeSheet(), this.toast(r2.failed.length ? this.t("recipe_partly", { n: r2.added.length, failed: r2.failed.join(", ") }) : this.t("recipe_done", { n: r2.added.length }), { error: !r2.added.length });
              } catch {
                label();
              }
            }
          };
        };
        root.querySelector("#r-form").onsubmit = (e2) => {
          e2.preventDefault();
          let dish = input.value.trim();
          dish ? (input.blur(), plan(dish, +root.querySelector("#r-persons").value)) : input.focus();
        }, root.querySelectorAll("[data-dish]").forEach((b) => {
          b.onclick = () => {
            input.value = b.dataset.dish, root.querySelector("#r-persons").value = b.dataset.persons, plan(b.dataset.dish, +b.dataset.persons);
          };
        }), recent.length || setTimeout(() => input.focus(), 50);
      });
    }
    // ------------------------------------------------------------------ shopping route
    _routeStops() {
      let need = this._needs();
      return floorPlan(this._narrow, this._hidden).route.filter((id) => need[id]);
    }
    _routeStart() {
      let stops = this._routeStops();
      !stops.length || this._walking || this._routing || (this._tour = null, this._route = { stops, i: 0 }, this._routeGo());
    }
    // Shows the market with the route, then the cart drives to the next stop.
    _routeGo() {
      this._showMarket();
      let id = this._route.stops[this._route.i], token = this._token;
      this._routing = !0, setTimeout(() => {
        if (this._routing = !1, token !== this._token || !this._route) return;
        let el = this.shadowRoot.querySelector(`[data-dept="${id}"]`);
        el && this._walkTo(el);
      }, this._live ? 700 : 0);
    }
    _routeNext() {
      if (!this._route) return;
      if (this._route.i += 1, this._route.i < this._route.stops.length) {
        this._routeGo();
        return;
      }
      this._route = null, this._showMarket();
      let me = this.shadowRoot.querySelector(".me"), till = this.shadowRoot.querySelector(".checkout");
      me && till && (this._me = [parseFloat(till.style.left) + parseFloat(till.style.width) / 2, parseFloat(till.style.top) - 3], me.classList.add("drive"), me.style.left = `${this._me[0]}%`, me.style.top = `${this._me[1]}%`), this.toast(this.t("route_done")), setTimeout(() => {
        this._view === "market" && this.showCart();
      }, this._live ? 600 : 0);
    }
    get _hidden() {
      return this._config.hidden || [];
    }
    // Animations can be switched off for slow displays; the system setting "reduce motion" does the same.
    get _live() {
      return this._config.animations !== !1 && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
    _label(dept) {
      return dept.label[lang(this._hass)] || dept.label.en;
    }
    _dept(id) {
      let base = DEPARTMENTS[id], custom = (this._config.departments || {})[id];
      return custom ? { ...base, ...custom, label: custom.label ? { en: custom.label, de: custom.label } : base.label } : base;
    }
    // ------------------------------------------------------------------ views
    _turn(direction) {
      if (this._walking || this._routing || this._route || this._view !== "market") return;
      let body = this.shadowRoot.getElementById("body"), scrollTop = body.scrollTop;
      this._tour = direction ? turnAisle(this._tour, direction) : this._tour == null ? 0 : null, this._showMarket(direction), body.scrollTop = direction ? scrollTop : 0;
      let focus = direction ? '[data-turn="' + direction + '"]' : ".viewbtn";
      this.shadowRoot.querySelector(focus)?.focus({ preventScroll: !0 });
    }
    _showMarket(direction = null) {
      let $ = (id) => this.shadowRoot.getElementById(id);
      this._view !== "market" && ($("body").scrollTop = 0), this._view = "market", this._trailReport(), this._trail(null), this._nav = [], this._histSync(), this._token = (this._token || 0) + 1, this._box.classList.remove("in-aisle"), $("back").hidden = !0, $("back2").hidden = !0, $("next").hidden = !0, $("cart").hidden = !0, $("title").textContent = this._config.title || this.t("market");
      let tour = this._tour != null && !this._route, plan = tour ? tourPlan(this._tour, this._hidden) : floorPlan(this._narrow, this._hidden), st = this._state || {}, staples = {}, offers = {}, need = {}, route = this._route, stopsNow = route ? route.stops : [];
      (st.staples || []).forEach((s) => {
        let d = departmentOf(s.name, this._hidden);
        d && (staples[d] = (staples[d] || 0) + 1);
      }), (st.offers || []).forEach((o) => {
        let d = departmentOf(o.name, this._hidden) || departmentOf(o.matches, this._hidden);
        d && (offers[d] = (offers[d] || 0) + 1);
      }), Object.entries(this._needs()).forEach(([d, items]) => {
        need[d] = items.length;
      });
      let live = this._live, extras = { bakery: '<span class="steam"><i></i><i></i><i></i></span>', frozen: '<span class="snow"><i>\u2744</i><i>\u2744</i><i>\u2744</i><i>\u2744</i></span>' }, slot = this._slot(), place = ([x, y, w, h], i) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%;--i:${i}`, cells = plan.items.map(({ id, box: box5, look }, i) => {
        if (id === "promo") {
          let nO = (st.offers || []).length, nS = (st.staples || []).length;
          return `<button class="dept promo" style="${place(box5, i)}" data-dept="promo">
          <span class="emo">${marketIcon("promo")}</span><span class="nm">${esc(this.t("for_you"))}</span>
          <span class="mini">${nO ? `<b class="b-red">${esc(this.t("offers_n", { n: nO }))}</b>` : ""}${nS ? `<b class="b-light">\u2605 ${nS}</b>` : ""}</span></button>`;
        }
        if (id === "checkout")
          return `<button type="button" class="checkout" style="${place(box5, i)}" title="${esc(this.t("checkout"))}">
          ${this._checkoutContent(st.cart, slot)}</button>`;
        if (id === "recipes" || id === "wishes") {
          if (id === "recipes" && (!st.can_scan || this._config.wish_mode)) return "";
          let n = id === "wishes" ? (st.wishes || []).length : 0;
          return `<button class="dept kiosk ${id}" style="${place(box5, i)}" data-kiosk="${id}" aria-label="${esc(this.t(id))}" title="${esc(this.t(id))}">
          <span class="emo">${marketIcon(id)}</span><span class="nm">${esc(this.t(id))}</span>
          <span class="mini">${n ? `<b class="b-red">${n}</b>` : ""}</span></button>`;
        }
        let d = this._dept(id), label = esc(this._label(d)), short = !this._config.departments?.[id]?.label && d.short?.[lang(this._hass)], name = short ? `<span class="full-name">${label}</span><span class="short-name">${esc(short)}</span>` : label, custom = this._config.departments?.[id]?.emoji, art2 = custom ? esc(d.emoji) : counterArt(id) || displayArt(id) || gondolaArt(id, box5[0] >= 50), poster = look === "rear" && !custom ? marketArt(id) : "", badges = `${need[id] ? `<b class="b-need">${esc(this.t("missing_n", { n: need[id] }))}</b>` : ""}${staples[id] ? `<b class="b-light">\u2605 ${staples[id]}</b>` : ""}${offers[id] ? `<b class="b-red">% ${offers[id]}</b>` : ""}`, info = [label, need[id] && this.t("missing_n", { n: need[id] }), offers[id] && this.t("offers_n", { n: offers[id] })].filter(Boolean).join(", "), stop = stopsNow.indexOf(id), stopCls = stop < 0 ? "" : stop < route.i ? " stop-done" : stop === route.i ? " stop-next" : "", stopNo = stop < 0 ? "" : `<span class="stopno">${stop < route.i ? "\u2713" : stop + 1}</span>`;
        return `<button class="dept ${d.kind} ${look}${offers[id] ? " offer" : ""}${this._flash === id ? " flash" : ""}${stopCls}" data-dept="${id}"
        style="${place(box5, i)}" title="${label}" aria-label="${info}">
        <span class="emo" aria-hidden="true">${art2}</span><span class="nm">${poster}${name}</span><span class="mini">${badges}</span>${stopNo}${live && extras[d.kind] || ""}</button>`;
      }).join(""), stops = route ? [] : this._routeStops(), now = performance.now();
      (this._arrival == null || direction === 0) && (this._arrival = now), (direction || !tour || !live) && (this._arrival = -1 / 0);
      let elapsed = direction ? 0 : now - this._arrival, animation = live ? tour && elapsed < 850 ? " entering" : !tour && !this._seen ? " intro" : "" : "";
      this._seen = !0, this._flash = null;
      let scene = tour ? tourRoom(this._tour, cells, (key, vars) => this.t(key, vars), direction || 0, elapsed) : this._overview(plan, cells, live, route), viewButton = route ? "" : `<button type="button" class="viewbtn">${marketIcon(tour ? "map" : "cube")}${esc(this.t(tour ? "map" : "explore"))}</button>`, routeButton = stops.length ? `<button class="routebtn">${marketIcon("route")}${esc(this.t("route_start", { n: stops.length }))}${marketIcon("next")}</button>` : `<div class="hint">${esc(this.t("market_hint"))}</div>`;
      $("body").innerHTML = `<div class="plan${animation}${live ? " live" : ""}">${scene}<div class="ver">v${VERSION}</div></div>
      <div class="routebar">${viewButton}${routeButton}</div>`, this._drawSlot(slot);
    }
    _overview(plan, cells, live, route) {
      let signs = plan.aisles.map(([x, y], i) => `<span class="sign" style="left:${x}%;top:${y}%" title="${esc(this.t("aisle", { n: i + 1 }))}">${i + 1}</span>`).join(""), doors = Object.entries(plan.doors).map(([key, [x, w]]) => `<span class="door ${key}" style="left:${x}%;width:${w}%"><i></i><i></i><span>${esc(this.t(key))} ${key === "exit" ? "\u2193" : "\u2191"}</span></span>`).join(""), me = this._me || plan.start, a = plan.aisles, ys = plan.walk, walkers = live ? [[a[1], a[2], "#3f7fbf", "#5a3b22", 34, 0], [a[a.length - 1], a[a.length - 2], "#d9603f", "#e8c36a", 41, -17]].map(([p2, q, c2, hair, t2, d]) => `<span class="walker" style="--x1:${p2[0]}%;--x2:${q[0]}%;--y1:${ys[0]}%;--y2:${ys[1]}%;--y3:${ys[2]}%;--c:${c2};--hair:${hair};--t:${t2}s;--d:${d}s"><i></i></span>`).join("") : "", path6 = "";
      if (route) {
        let at2 = (id) => {
          let it = plan.items.find((x) => x.id === id);
          return it ? [it.box[0] + it.box[2] / 2, id === "checkout" ? it.box[1] - 3 : Math.min(97, it.box[1] + it.box[3] + 2.5)] : null;
        }, stopsAt = [me, ...route.stops.slice(route.i).map(at2), at2("checkout")].filter(Boolean), pts = [stopsAt[0]];
        stopsAt.slice(1).forEach((q) => {
          let from = pts[pts.length - 1];
          if (Math.abs(from[1] - q[1]) > 3) {
            let mid = (from[0] + q[0]) / 2, ax = plan.aisles.map(([x]) => x).reduce((best, x) => Math.abs(x - mid) < Math.abs(best - mid) ? x : best);
            pts.push([ax, from[1]], [ax, q[1]]);
          }
          pts.push(q);
        }), path6 = `<svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts.map((q) => q.join(",")).join(" ")}"/></svg>`;
      }
      return `<div class="floor${this._hass.states?.["sun.sun"]?.state === "below_horizon" ? " evening" : ""}"><div class="tiling"></div>${cells}${signs}${doors}${walkers}${path6}
      <span class="me" style="left:${me[0]}%;top:${me[1]}%"><span>${marketIcon("cart")}</span></span></div>`;
    }
    _checkoutContent(cart, slot) {
      let budget = this._budget(), total = Number(cart?.total) || 0, minimum = slot?.minimum || 0, bar = budget > 0 ? `<span class="bar${total >= budget ? " over" : ""}"><i style="width:${Math.max(0, Math.min(100, Math.round(total / budget * 100)))}%"></i></span>
      <span class="of">${esc(this.t("budget_of", { budget: this.money(budget) }))}</span>` : minimum > total ? `<span class="of">${esc(this.t("min_left", { amount: this.money(minimum - total) }))}</span>` : "", ware = this._live && !this._narrow && this._tour == null ? `<span class="ware">${(cart?.lines || []).filter((l2) => l2.image).slice(0, 3).map((l2, k) => `<img style="--k:${k}" src="${esc(l2.image)}" alt="">`).join("")}</span>` : "";
      return `${this._tour == null || this._route ? "" : basket((cart?.lines || []).map((item) => departmentOf(item.name, this._hidden)))}<span class="till"></span>${ware}
      <span class="total"><span class="digits">${marketIcon("cart")}<b class="n">${esc(cart?.count ?? "\u2013")}</b>
      <small class="sum">${esc(this.money(cart?.total))}</small></span>${bar}</span>${marketIcon("next")}`;
    }
    _drawSlot(slot) {
      this.isConnected && !this._tick && (this._tick = setInterval(() => {
        this._view === "market" && this._drawSlot(this._slot());
      }, 3e4));
      let chip = this.shadowRoot.getElementById("slot");
      chip.hidden = !slot, chip.querySelector("span").textContent = slot?.text || "", chip.classList.toggle("soon", !!slot?.soon);
    }
    // The cart drives to the department, then its shelves open.
    _walkTo(el) {
      let id = el.dataset.dept;
      if (this._tour != null && !this._route && this._live) {
        if (this._walking) return;
        let token2 = this._token;
        this._walking = !0;
        let room = this.shadowRoot.querySelector(".room");
        room.style.transformOrigin = `${parseFloat(el.style.left) + parseFloat(el.style.width) / 2}% ${parseFloat(el.style.top) + parseFloat(el.style.height) / 2}%`, room.classList.add("visit"), setTimeout(() => {
          this._walking = !1, token2 === this._token && this._showDept(id);
        }, 240);
        return;
      }
      let me = this.shadowRoot.querySelector(".me");
      if (this._view !== "market" || !me || !this._live)
        return me && (this._me = [parseFloat(el.style.left) + parseFloat(el.style.width) / 2, Math.min(97, parseFloat(el.style.top) + parseFloat(el.style.height) + 2.5)]), this._showDept(id);
      let x = parseFloat(el.style.left) + parseFloat(el.style.width) / 2, y = Math.min(97, parseFloat(el.style.top) + parseFloat(el.style.height) + 2.5);
      if (this._me = [x, y], this._walking) return;
      this._walking = !0, el.classList.add("go"), me.classList.add("drive"), me.style.left = `${x}%`, me.style.top = `${y}%`;
      let token = this._token, floor = this.shadowRoot.querySelector(".floor");
      setTimeout(() => {
        token === this._token && floor && (floor.style.transformOrigin = `${x}% ${y}%`, floor.classList.add("zoom"));
      }, 380), setTimeout(() => {
        this._walking = !1, token === this._token && this._showDept(id);
      }, 620);
    }
    _showDept(id) {
      if (id === "promo") return this._showPromo();
      let d = this._dept(id);
      if (!d) return;
      this._trail("open", { v: VERSION, dept: id, sections: null, total: null, n: 0 });
      let country = (this._state?.country || "de").toLowerCase(), staples = (this._state?.staples || []).filter((s) => departmentOf(s.name, this._hidden) === id), boards = [], missing = (this._needs()[id] || []).map((p2) => ({ uid: p2.uid, id: p2.product_id || `name:${p2.name}`, name: p2.name, image: p2.image, unit: p2.location || "" }));
      missing.length && boards.push({ label: this.t("missing_here"), items: missing });
      let mine = new Set((this._favIds || {})[id] || []), favs = (this._state?.staples || []).filter((s) => s.pinned && (staples.includes(s) || mine.has(s.product_id)));
      favs.length && boards.push({ label: this.t("favourites_here"), items: favs, staple: !0, wrap: !0 });
      let usual = staples.filter((s) => !favs.includes(s));
      usual.length && boards.push({ label: this.t("always_here"), items: usual, staple: !0 }), d.shelves.forEach((s) => boards.push({
        label: s.label[lang(this._hass)] || s.label.en || s.label,
        terms: Array.isArray(s.terms) ? s.terms : s.terms[country] || s.terms.de
      }));
      let top = boards.filter((b) => b.items), shelves = boards.filter((b) => !b.items);
      this._showAisle(
        `${d.emoji} ${this._label(d)}`,
        { kind: "dept", id },
        top,
        `${d.kind}${COUNTERS.includes(id) ? " counter" : ""} d-${id}`,
        "",
        `<div class="allbar" id="allbar"></div><div id="allbody"><section class="board"><div class="rail"><span>&nbsp;</span></div><div class="shelfrow">${placeholderTiles()}</div></section></div>`
      ), this._deptCatalog(id, d, top, shelves, this._token);
      let r2 = this._route;
      if (r2 && r2.stops[r2.i] === id) {
        let next = r2.stops[r2.i + 1], nd = next && this._dept(next), btn = this.shadowRoot.getElementById("next");
        btn.textContent = `${r2.i + 1}/${r2.stops.length} \xB7 ${nd ? this.t("next_stop", { dept: this._narrow ? nd.emoji : `${nd.emoji} ${this._label(nd)}` }) : this.t("to_checkout")}`, btn.hidden = !1;
      } else r2 && (this._route = null);
    }
    _showPromo() {
      let st = this._state || {}, boards = [], favs = (st.staples || []).filter((s) => s.pinned);
      boards.push(favs.length ? { label: this.t("favourites"), items: favs, wrap: !0, staple: !0 } : { label: this.t("favourites"), items: [], hint: this.t("favourites_empty") }), (st.offers || []).length && boards.push({ label: this.t("offers_for_you"), items: st.offers.map((o) => ({ ...o, promo: !0 })), wrap: !0 }), (st.staples || []).length && boards.push({ label: this.t("your_staples"), items: st.staples, wrap: !0, staple: !0 });
      let warning = st.offers_failed ? `<div class="notice" role="status">${esc(this.t("personal_offers_stale"))}</div>` : "";
      this._showAisle(`\u{1F3F7}\uFE0F ${this.t("for_you")}`, { kind: "dept", id: "promo" }, boards, "promo", `${warning}<button class="jump all" data-offers="1">\u{1F3F7}\uFE0F ${esc(this.t("all_offers"))}</button>`);
    }
    _showSearch(q) {
      let id = departmentOf(q, this._hidden), jump = "";
      if (id) {
        let d = this._dept(id), n = aisleOf(id, this._narrow), dept = `${d.emoji} ${this._label(d)}`;
        jump = `<button class="jump" data-jump="${id}">${esc(n ? this.t("lies_in_aisle", { n, dept }) : this.t("lies_in", { dept }))}</button>`, this._flash = id;
      }
      this._showAisle(`\u{1F50D} \u201E${q}\u201C`, { kind: "search", id: q }, [{ label: this.t("results_for", { q }), terms: [q], limit: 40, wrap: !0 }], "shelf", jump);
    }
    // Shelves of a department as the catalogue needs them: search terms of the Picnic country.
    _shelves(d) {
      let country = (this._state?.country || "de").toLowerCase();
      return d.shelves.map((s) => ({
        label: String(s.label[lang(this._hass)] || s.label.en || s.label).slice(0, 80),
        terms: (Array.isArray(s.terms) ? s.terms : s.terms[country] || s.terms.de).slice(0, 8)
      }));
    }
    // A department shows everything Picnic sells there, straight from the copy Home Assistant keeps.
    // Only while that copy is still being collected the old shelves (a few search hits each) stand in.
    async _deptCatalog(id, d, top, shelves, token, quiet = !1) {
      let $ = (i) => this.shadowRoot.getElementById(i), st = null;
      if (!this._noCatalog) {
        try {
          st = await this._hub.call("catalog/status", { dept: id, shelves: this._shelves(d) });
        } catch (err) {
          /unknown[_ ]command/i.test(`${err?.code} ${err?.message}`) ? this._noCatalog = !0 : st = { state: "error" };
        }
        if (token !== this._token) return;
      }
      if (st && Array.isArray(st.favourites)) {
        this._favIds = this._favIds || {};
        let before = (this._favIds[id] || []).join();
        if (this._favIds[id] = st.favourites, before !== st.favourites.join() && !quiet) {
          this._showDept(id);
          return;
        }
      }
      let sections = (st && st.sections || []).map((x, i) => ({ ...x, i, label: x.label || this._label(d) })).filter((x) => x.count);
      if (sections.length) {
        this._all = { id, sections, total: st.total, updated: st.updated, sec: -1, items: [] }, $("allbar").innerHTML = `${st.stale ? `<div class="notice" role="status">${esc(this.t("catalog_stale"))}</div>` : ""}
        <div class="allsum">${esc(this.t("all_count", { n: st.total }))}</div>
        <div class="chips">${sections.map((x) => `<button class="chip" data-sec="${x.i}">${esc(x.label || this._label(d))} <small>${x.count}</small></button>`).join("")}</div>`, this._allShelves();
        return;
      }
      if (st && !st.building && st.state !== "building") {
        let empty = st.state === "ready" && !st.stale && !st.info?.errors?.length;
        $("allbody").innerHTML = `<div class="empty" role="status">${esc(this.t(empty ? "catalog_empty" : "catalog_failed"))}</div>`;
        return;
      }
      if (!quiet || !st) {
        let boards = top.concat(shelves);
        this._boards = boards, $("allbody").innerHTML = `${st ? `<div class="allwait small">${esc(this.t("all_loading"))}<i><b id="allprog"></b></i></div>` : ""}
        ${shelves.map((b, k) => `<section class="board" data-board="${top.length + k}">${this._boardHtml(b, top.length + k)}</section>`).join("")}`, shelves.forEach((b, k) => this._fill(b, top.length + k, token));
      }
      if (!st) return;
      let pr = st.progress || { done: 0, total: 1 }, bar = $("allprog");
      bar && (bar.style.width = `${Math.round(100 * pr.done / Math.max(1, pr.total))}%`), setTimeout(() => {
        this.isConnected && token === this._token && this._deptCatalog(id, d, top, shelves, token, !0);
      }, 4e3);
    }
    // Every product Picnic has on offer, department by department (read from the catalogues).
    async _showOffers(quiet = !1) {
      let $ = (i) => this.shadowRoot.getElementById(i), token = this._token;
      quiet || (this._showAisle(`\u{1F3F7}\uFE0F ${this.t("all_offers")}`, { kind: "offers", id: "" }, [], "promo", `<div class="allbar" id="allbar"></div><div id="allbody"><div class="allwait">${esc(this.t("offers_loading"))}<i><b id="allprog"></b></i></div></div>`), token = this._token);
      let st;
      try {
        st = await this._hub.call("catalog/offers");
      } catch {
        st = null;
      }
      if (token !== this._token) return;
      if (!st) {
        $("allbody").innerHTML = `<div class="empty">${esc(this.t("picnic_silent"))}</div>`;
        return;
      }
      let sections = st.depts.map((x, i) => {
        let d = this._dept(x.dept);
        return d && !this._hidden.includes(x.dept) ? { i, key: x.dept, count: x.count, label: `${d.emoji} ${this._label(d)}` } : null;
      }).filter(Boolean);
      if (!sections.length) {
        let start = !quiet && !st.built && !st.failed && !st.building;
        if (start && this._prepareCatalog(!0), !start && !st.building) {
          let key = st.failed ? "offers_incomplete" : st.built ? "offers_none" : "picnic_silent";
          $("allbody").innerHTML = `<div class="empty" role="status">${esc(this.t(key))}</div>`;
          return;
        }
        let bar = $("allprog");
        bar && (bar.style.width = `${Math.min(90, 8 + st.built * 5)}%`), setTimeout(() => {
          this.isConnected && token === this._token && this._showOffers(!0);
        }, 4e3);
        return;
      }
      let total = sections.reduce((n, x) => n + x.count, 0);
      this._all = { offers: !0, sections, total, sec: -1, items: [] }, $("allbar").innerHTML = `${st.failed ? `<div class="notice" role="status">${esc(this.t("offers_incomplete"))}</div>` : ""}
      <div class="allsum">${esc(this.t("offers_count", { n: total }))}${st.building ? ` \xB7 ${esc(this.t("all_refreshing"))}` : ""}</div>
      <div class="chips">${sections.map((x) => `<button class="chip" data-sec="${x.i}">${esc(x.label)} <small>${x.count}</small></button>`).join("")}</div>`, this._allShelves();
    }
    _favs() {
      return new Set((this._state?.staples || []).filter((s) => s.pinned).flatMap((s) => [s.id, s.product_id]).filter(Boolean));
    }
    // The heart on a tile: remember this product for the next shopping trip.
    _toggleFav(btn) {
      let el = btn.closest(".p"), p2 = el && (this._lists[el.dataset.list] || [])[+el.dataset.i];
      if (!p2) return;
      let on = !btn.classList.contains("on");
      btn.classList.toggle("on", on), btn.classList.add("pop"), btn.setAttribute("aria-pressed", String(on));
      let generic = String(p2.id || "").startsWith("name:");
      return this.run(this._hub.call("pin", {
        name: p2.name,
        product_id: generic ? p2.product_id || null : p2.id,
        image: p2.image || null,
        price: p2.promo_price ?? p2.price ?? null,
        unit: p2.unit || null,
        pinned: on
      }), this.t(on ? "favourite_added" : "favourite_removed", { name: p2.name })).catch(() => btn.classList.toggle("on", !on));
    }
    // One step back, from wherever you are: a sheet closes, a view returns to the one you came from.
    _back() {
      if (this._sheetOpen()) return this.closeSheet();
      if (!this._nav.length) return;
      this._nav.pop();
      let prev = this._nav.pop();
      return prev ? prev.kind === "search" ? this._showSearch(prev.id) : prev.kind === "offers" ? this._showOffers() : this._showDept(prev.id) : (this._route = null, this.shadowRoot.getElementById("q").value = "", this._showMarket());
    }
    _sheetOpen() {
      let el = this.shadowRoot?.getElementById("sheet");
      return !!el && !el.hidden;
    }
    // The back key of the phone or browser does the same as the back button, instead of leaving the dashboard.
    _histSync() {
      if (this._config.history_back === !1) return;
      let deep = this.isConnected && (this._nav.length > 0 || this._sheetOpen());
      try {
        deep && !this._hist ? (this._hist = !0, history.pushState({ ...history.state || {}, picnicMarket: !0 }, "")) : !deep && this._hist && (this._hist = !1, history.state?.picnicMarket && (this._skipPop = !0, history.back()));
      } catch {
      }
    }
    _onPop() {
      if (this._skipPop) {
        this._skipPop = !1;
        return;
      }
      this._hist && (this._hist = !1, this._back(), this._histSync());
    }
    _showAisle(title, nav, boards, kind2, extra = "", after = "") {
      this._view = "aisle", this._arrival = -1 / 0;
      let top = this._nav[this._nav.length - 1];
      (!top || top.kind !== nav.kind || top.id !== nav.id) && this._nav.push({ ...nav, title }), this._nav.length > 12 && this._nav.shift(), this._histSync(), this._all = null;
      let token = this._token = (this._token || 0) + 1, $ = (id) => this.shadowRoot.getElementById(id);
      this._box.classList.add("in-aisle"), $("back").hidden = !1, $("back2").hidden = !1;
      let from = this._nav[this._nav.length - 2];
      this._backLabel(from ? from.title : this.t("back")), $("next").hidden = !0, $("cart").hidden = !1, $("title").textContent = title, this._lists = {}, this._boards = boards, $("body").innerHTML = `<div class="aisle ${kind2}"><div class="hint">${esc(this.t(this._config.wish_mode ? "wish_hint" : "shelf_hint"))}</div>${extra}
      ${boards.map((b, i) => `<section class="board" data-board="${i}">${this._boardHtml(b, i)}</section>`).join("")}${after}<div class="spacer"></div></div>`, $("body").scrollTop = 0, boards.forEach((b, i) => {
        b.items || this._fill(b, i, token);
      });
    }
  };
  for (let part of [MarketCatalog, MarketRows])
    for (let name of Object.getOwnPropertyNames(part.prototype))
      name !== "constructor" && Object.defineProperty(PicnicMarketCard.prototype, name, Object.getOwnPropertyDescriptor(part.prototype, name));

  // frontend/src/pantry-styles.js
  var PANTRY_CSS = `
  .box { container-type:inline-size; min-height:420px; --floor:#f7f6ef; --ink:#153d32; --trim:#16614f;
    --face:#fff; --chip:#e4ece4; --rim:#cbd9ce; --glass:#c3dfec; --steel:#edf4f5; --depth:#97b4c3; }
  .box.dark { --floor:#102724; --ink:#ecf8f2; --trim:#154d41; --face:#1c3833; --chip:#274540; --rim:#3b5f55;
    --glass:#254453; --steel:#486578; --depth:#132f3d; }
  .box svg { display:block; width:21px; height:21px; flex:none; }
  .box button { touch-action:manipulation; }
  .box button:focus-visible, .box input:focus-visible, .box select:focus-visible { outline:3px solid #228ed5; outline-offset:1px; }
  .box .head, .box.dark .head { background:var(--trim); color:#fff; padding:8px 14px; border:none; gap:9px; }
  .head > svg { width:27px; height:27px; }
  .head .title { font-size:clamp(17px,2.4cqw,22px); letter-spacing:-.025em; }
  .iconbtn { border:none; border-radius:14px; width:42px; height:42px; display:grid; place-items:center;
    padding:0; color:white; background:#ffffff22; cursor:pointer; }
  .iconbtn#add { color:#174332; background:#ffce61; }
  .iconbtn#add svg { stroke-width:2.5; width:24px; height:24px; }
  .filters { display:flex; flex-wrap:wrap; gap:6px; justify-content:space-between; padding:10px 12px 0; }
  .filters:empty { display:none; }
  .filters > div { display:flex; flex-wrap:wrap; gap:5px; max-width:100%; }
  .filters .chip { display:inline-flex; align-items:center; justify-content:center; gap:5px; min-height:35px; max-width:100%;
    font-size:13px; font-weight:650; border:none; border-radius:12px; color:var(--ink); background:var(--chip);
    padding:6px 11px; overflow-wrap:anywhere; }
  .filters .chip svg { width:16px; height:16px; }
  .filters .chip.on { color:#fff; background:#15624d; }
  .filters .alert { color:#754100; background:#ffecbc; }
  .filters .due { color:#943627; background:#ffe3d7; }
  .filters .alert.on { color:#fff; background:#944a04; }
  .filters .due.on { color:#fff; background:#a23426; }
  .box.dark .filters .chip.on { box-shadow:inset 0 0 0 1px #ffffff90; }
  .body { min-height:0; overflow-x:hidden; scrollbar-width:thin; }
  .rooms { display:grid; gap:18px; padding:12px; grid-template-columns:minmax(0,1fr); }
  .cab { --metal:linear-gradient(115deg,#ffffff75,transparent 36%,#ffffff15 60%,#00000012),var(--steel);
    position:relative; border-radius:21px; padding:0 10px 11px; background:var(--metal); border:1px solid var(--depth);
    box-shadow:inset 0 2px 0 #ffffff80,inset 0 -3px 0 #264b5a24,0 6px 12px #112e3a18; }
  .cab-title { display:flex; align-items:center; gap:7px; color:#194354; margin:0; padding:9px 5px;
    font-size:16px; line-height:1.16; font-weight:750; letter-spacing:-.015em; }
  .cab-title span { flex:1; min-width:0; overflow-wrap:anywhere; }
  .cab-title small { font-size:12px; font-weight:650; letter-spacing:0; padding:4px 9px;
    border-radius:12px; background:#ffffffa8; font-variant-numeric:tabular-nums; }
  .dark .cab-title { color:#f1fbff; }
  .dark .cab-title small { background:#17363d91; }
  .inside { position:relative; display:flex; align-items:stretch; gap:8px; }
  .inside > div { position:relative; min-width:0; flex:1; border-radius:12px; overflow:hidden;
    padding:9px 5px 6px; display:flex; flex-direction:column; gap:4px;
    background:linear-gradient(90deg,#30576b1c,transparent 9%,transparent 91%,#30576b1c),
      radial-gradient(ellipse at 50% 0%, #ffffffed, transparent 56%),var(--glass);
    box-shadow:inset 0 3px 7px #28465740,0 1px 0 #ffffff95; }
  .inside .doorcol:not(:only-child) { flex:0 0 28%; }
  .dark .inside > div { background:radial-gradient(ellipse at 50% 0%,#6aaacc4f,transparent 55%),var(--glass); }
  .fridge .inside > div::before, .freezer .inside > div::before { content:''; position:absolute; top:3px; left:25%; right:25%;
    height:4px; background:#fff; border-radius:4px; box-shadow:0 0 5px 2px #f4ffffbb,0 3px 16px 3px #8ce2ffbb; }
  .comp { position:relative; flex:1; min-height:70px; padding:4px 4px 9px; display:flex; flex-direction:column;
    border-radius:6px; background:linear-gradient(180deg,#f6fcff33,transparent 40%,#8bc5de18 95%,#47769044);
    box-shadow:0 5px 7px -5px #255974aa; }
  .comp::after { content:''; position:absolute; pointer-events:none; bottom:0; left:0; right:0; height:6px;
    background:linear-gradient(180deg,#fff 0 18%,#c2e8f780 20% 62%,#7bb2cbb0 68% 80%,#ddefff);
    border-radius:4px; box-shadow:0 2px 3px #23546535; }
  .doorcol .comp, .comp.crisper, .freezer .comp { border:1px solid #ffffff99; border-radius:11px;
    box-shadow:inset 0 -12px 18px #ffffff24,0 3px 5px #204a672b; }
  .doorcol .comp::after, .comp.crisper::after, .freezer .comp::after { bottom:0; height:8px; border-radius:0 0 9px 9px;
    background:linear-gradient(117deg,transparent 28%,#ffffff96 29% 42%,transparent 43%),linear-gradient(#fff,#c8effea6,#77b2ce9c); }
  .comp.crisper { background:linear-gradient(150deg,#dcf8e988,#aadbd766); }
  .dark .comp.crisper { background:#245348; }
  .cab.freezer { --glass:#add5ef; --steel:#dcebf6; --depth:#8cacc2; }
  .dark .cab.freezer { --glass:#1f425e; --steel:#396181; --depth:#173247; }
  .freezer .comp { background:linear-gradient(120deg,#ffffff37 22%,transparent 22% 54%,#ffffff26 54% 60%,transparent 60%); }
  .freezer .comp::before, .comp.crisper::before { content:''; position:absolute; bottom:2px; left:40%; width:20%; height:5px;
    border-radius:8px; z-index:1; background:#f6fcff; box-shadow:0 1px 2px #28465c99; pointer-events:none; }
  .cab.shelf { --steel:#e8c89f; --glass:#f4dfc2; --depth:#b49165; }
  .dark .cab.shelf { --steel:#72573d; --glass:#47382c; --depth:#332921; }
  .shelf .comp::after { background:linear-gradient(#ffe1a7,#c99055 40% 74%,#946538); }
  .comp .label { font-size:12px; font-weight:720; letter-spacing:.005em; line-height:1.2; color:#2c5365;
    margin:1px 0 5px; padding:1px 4px; overflow-wrap:anywhere; }
  .shelf .label, .shelf .cab-title { color:#634326; }
  .comp.crisper .label { color:#1e5c4c; }
  .dark .comp .label, .dark .cab-title { color:#e4f6ff; }
  .comp.drop-hover { transform:none !important; box-shadow:inset 0 0 0 3px #1672b9 !important; background:#76cfff5c; }
  .items { display:grid; align-items:start; gap:8px 4px; margin-block:auto;
    grid-template-columns:repeat(auto-fit, minmax(min(100%,clamp(58px,11cqw,95px)),1fr)); }
  .items:empty { min-height:45px; }
  .box .it { position:relative; cursor:grab; display:flex; flex-direction:column; align-items:center; min-width:0;
    justify-self:center; width:100%; max-width:150px; border:none; border-radius:11px; padding:1px 0 3px; background:none; color:#142f3e; -webkit-user-select:none; user-select:none;
    -webkit-touch-callout:none; touch-action:pan-y; transition:transform .15s, opacity .15s; }
  .dark .it { color:#fff; }
  .box .it:focus-visible { outline-offset:0; }
  @media (hover:hover) { .it:hover { background:#ffffff59; } .dark .it:hover { background:#0002; } }
  .pic { display:grid; place-items:center; width:100%; height:clamp(50px,13cqw,82px); font-size:36px; line-height:1; }
  .pic .fallback { display:grid; place-items:center; width:100%; height:100%; }
  .pic img + .fallback { display:none; }
  .pic img { display:block; width:94%; height:100%; min-height:0; min-width:0; max-width:84px; object-fit:contain; border-radius:9px; pointer-events:none; }
  .pic svg { width:100%; height:100%; max-width:88px; min-height:0; filter:drop-shadow(0 3px 2px #14394720); }
  .it .nm, .it .date, .it .state { max-width:100%; box-sizing:border-box; overflow-wrap:anywhere; text-align:center;
    line-height:1.15; font-weight:650; font-size:clamp(11px,1.9cqw,13px); }
  .it .nm { margin:2px 0; line-height:16px; text-wrap:balance; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .it .qty { position:absolute; top:0; right:max(2%, calc(50% - 46px)); min-width:20px; box-sizing:border-box; padding:3px 5px;
    background:#164f42; border-radius:20px; box-shadow:0 1px 4px #18394526; color:white; font-size:12px; line-height:1.12; font-weight:750; }
  .it .state, .it .date { padding:2px 6px; margin-bottom:2px; border-radius:8px; font-size:11px; font-weight:700; }
  .it .date.later { color:#13583b; background:#dcf7de; }
  .it .date.soon, .it.st-low .state { color:#694103; background:#ffe399; }
  .it .date.past, .it.st-empty .state, .it.st-empty .qty { background:#b72f25; color:white; }
  .it.st-ordered .state { background:#dbeeff; color:#154772; }
  .it.st-empty .pic { opacity:.64; filter:grayscale(.45); }
  .it.pressed { transform:translateY(-2px); }
  .it.busy, .it.lifted { opacity:.45; }
  .it.swiping { transition:none; z-index:3; }
  .it.swiping::before { position:absolute; top:18px; z-index:2; font-size:13px; font-weight:800; color:#fff; padding:3px 7px; border-radius:10px; opacity:.5; }
  .it.swiping.sw-right::before, .it.swiping.sw-left::before { opacity:1; }
  .it.swiping.to-right::before { content:'\u22121'; background:#1360a7; left:0; }
  .it.swiping.to-left::before { content:'\u{1F6D2}'; background:#186048; right:0; }
  .wish .it.swiping.to-left::before { content:'\u2665'; }
  .dock { display:flex; flex:none; justify-content:space-between; gap:8px; align-items:center; padding:9px 12px;
    border-top:1px solid var(--rim); background:var(--face); }
  .dock button { position:static; flex:none; display:flex; align-items:center; justify-content:center; gap:6px; box-sizing:border-box;
    cursor:pointer; height:48px; border-radius:15px; border:none; font-size:13px; font-weight:650; padding:0 14px; box-shadow:none; }
  .dock .bin { background:#ffebe5; color:#96332b; }
  .dock .cartbtn { background:#09654a; color:white; flex-direction:row; width:auto; }
  .dock .cartbtn b, .dock .cartbtn small { font-size:14px; font-weight:700; }
  .dock .sum:not(:empty) { border-left:1px solid #ffffff69; padding-left:8px; }
  .dock .bin.drop-hover { box-shadow:0 0 0 4px #b72a20 !important; }
  .dock .cartbtn.drop-hover { box-shadow:0 0 0 4px #078652 !important; }
  .dock .help { padding:0 6px; color:inherit; background:transparent; min-width:36px; }
  .dock .help span { font-size:12px; }
  .dock .drop-hover, .box.dragging .cartbtn { transform:scale(1.03) !important; }
  .box .toast { bottom:76px; width:max-content; max-width:min(480px, calc(100% - 24px)); border-radius:16px; box-sizing:border-box; z-index:50; }
  .box .toast span { white-space:normal; overflow-wrap:anywhere; line-height:1.3; }
  .box .toast button { flex:none; }
  .box .sheet-in { background:var(--face); color:var(--ink); box-sizing:border-box; max-width:570px; margin:auto auto 0;
    padding:16px; max-height:96%; overflow-x:hidden; }
  .sheet-in .detail-head { display:flex; gap:10px; align-items:center; margin-bottom:10px; }
  .detail-head .pic { width:62px; flex:none; height:62px; }
  .detail-head h3 { margin:0; overflow-wrap:anywhere; }
  .sheet-in .field { font-weight:600; min-width:0; }
  .sheet-in .field input, .sheet-in .field select { min-width:0; box-sizing:border-box; max-width:100%; width:100%;
    color:var(--ink); font-size:16px; font-weight:400; border-color:var(--rim); background:var(--floor); }
  .sheet-in .two { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
  .sheet-in .stepper button, .sheet-in .btn, .sheet-in .chip { min-height:40px; background:var(--chip); border:0; color:var(--ink); }
  .sheet-in .stepper button { width:40px; }
  .sheet-in .btn.primary, .sheet-in .chip.on { background:#14644d; color:#fff; }
  .sheet-in .btn.danger { background:#ffe5de; color:#962e20; }
  .sheet-in .row { align-items:stretch; }
  .sheet-in .row button { flex:1 1 auto; }
  .sheet-in .sheet-x { background:var(--chip); }
  .sheet-in .cart-name { overflow-wrap:anywhere; }
  .sheet-in .cart-row { border-color:var(--rim); }
  .dark .sheet-in .field input { color-scheme:dark; }
  .sheet-in .amount { display:flex; align-items:center; justify-content:space-between; margin-block:10px; }
  .check { display:flex; gap:8px; align-items:center; margin:12px 0; font-size:14px; }
  .sugg { display:flex; flex-direction:column; gap:4px; margin-top:6px; max-height:200px; overflow:auto; }
  .sugg button { display:flex; align-items:center; gap:10px; border:1px solid var(--rim); background:none; border-radius:10px; padding:6px 8px; cursor:pointer; text-align:left; overflow-wrap:anywhere; }
  .sugg button.on { border-color:#15684b; box-shadow:inset 0 0 0 2px #15684b; }
  .sugg img { width:36px; height:36px; object-fit:contain; }
  .sugg small { opacity:.75; display:block; }
  .empty { color:inherit; padding:8px; text-align:center; }
  @container (max-width:640px) {
    .filters { padding:8px 8px 0; }
    .filters > div { flex:1 1 100%; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); }
    .filters > div > :last-child:nth-child(odd) { grid-column:1 / -1; }
    .filters .chip { padding:6px 5px; font-size:12px; }
    .rooms { padding:9px 6px 12px; }
    .cab { padding:0 6px 9px; border-radius:16px; }
    .cab-title { padding:8px 3px; font-size:15px; }
    .inside { gap:5px; }
    .inside > div { padding:8px 3px 4px; }
    .inside .doorcol:not(:only-child) { flex-basis:26%; }
    .comp { padding:4px 2px 9px; }
    .comp .label { padding:0 2px; font-size:11px; }
    .items { gap:6px 3px; }
    .dock { padding:8px; gap:4px; }
    .dock button { padding:0 10px; font-size:12px; }
    .dock .help span { display:none; }
    .it .nm { line-height:14px; letter-spacing:-.02em; }
    .it .qty { right:max(2%, calc(50% - 32px)); }
    .it .date, .it .state { font-size:10px; padding:2px 4px; }
  }
  @container (max-width:410px) {
    .box .head { padding:6px 9px; gap:6px; }
    .box .sheet-in { padding:12px; }
    .cart-row { display:grid; grid-template-columns:40px 1fr auto; gap:5px; }
    .cart-row img, .cart-row .cart-ph { grid-row:1 / 3; }
    .cart-name { grid-column:2 / -1; }
    .cart-list { clear:both; }
    .cart-price { justify-self:end; }
    .it .qty { font-size:11px; padding:2px 4px; min-width:17px; }
  }
  @container (max-width:335px) {
    .dock .bin span { display:none; }
    .items { grid-template-columns:repeat(auto-fit,minmax(min(100%,54px),1fr)); }
    .filters .chip svg { display:none; }
    .sheet-in .chip { font-size:13px; padding:6px 10px; }
  }
  @media (prefers-reduced-motion:reduce) { .box .it, .box .cartbtn, .box .toast { transition:none; animation:none; } }
`;

  // frontend/src/pantry-art.js
  var p = (d, fill, stroke3 = "none", w = 1.2) => `<path d="${d}" fill="${fill}" stroke="${stroke3}" stroke-width="${w}"/>`, l = (d, color, width = 2) => p(d, "none", color, width), e = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`, c = (x, y, r2, color) => e(x, y, r2, r2, color), r = (x, y, w, h, rad, color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${color}"/>`, g = (transform, art2) => `<g transform="${transform}">${art2}</g>`, at = (x, y, angle, scale, art2) => g(`translate(${x} ${y}) rotate(${angle}) scale(${scale})`, art2), white3 = "#fffefa", cream3 = "#fff4cc", gold2 = "#ffbf23";
  var scarlet = "#ec392e", wine = "#a21b32", pine2 = "#145339", green = "#259449", lime2 = "#8bc844", blue2 = "#287ecc", navy2 = "#144c81", ice = "#c9e6f4", leaves2 = p("M0 0Q-10 1-12-9Q-3-10 0 0", green) + p("M0 0Q1-12 13-9Q10 1 0 0", lime2) + l("M-8-6L0 0 9-7", pine2, 1), tomato3 = e(0, 0, 14, 13, wine) + e(-1, -1, 13, 12, scarlet) + e(-4, -2, 9, 10, "#ff5533") + p("M0-10L7-13 5-9 11-7 3-7 0-3-2-7-10-6-5-10-6-13Z", pine2) + l("M-10-1Q-9-5-6-5", "#ffc3a0", 2.4), egg2 = p("M0-12C-8-12-16 12 0 12S8-12 0-12", "#ce7735", "#a96133") + e(-1.5, -1, 7.5, 10.5, "#f3b974") + e(-4, -5, 2, 3.5, cream3), salami = c(0, 0, 12.5, "#7c1d21") + c(0, 0, 11.5, "#ffd3ab") + c(0, 0, 10, "#cf4540") + [[-5, -4, 2], [4, -6, 1.4], [2, 2, 2.4], [-5, 4, 1.6], [6, 5, 1.3], [0, -3, 1]].map(([x, y, a]) => c(x, y, a, cream3)).join(""), bean = e(0, 0, 8.5, 5.8, "#41211c") + e(-1, -1, 7.5, 4.7, "#8e4d2a") + l("M-7 0Q-1-3 1 0T7 0", "#e4a866", 1.7), cap = (color, shine, w = 19) => r(32 - w / 2, 4, w, 8, 2, color) + e(32, 4.6, w / 2, 1.6, shine) + l("M27 7V10M30 7V10M33 7V10", shine, 1.3), sauce = (mustard) => {
    let dark = mustard ? "#ba6011" : "#9d1c2b", base = mustard ? gold2 : "#e73227", trim = mustard ? navy2 : pine2;
    return [
      p("M25 14H39V19Q39 21 45 26Q49 30 48 36L47 53Q47 59 32 59T17 53L16 36Q15 30 19 26Q25 21 25 19Z", dark, dark),
      p("M25 15H35Q35 21 40 27Q44 32 41 53Q40 58 26 57Q18 57 18 52L17 34Q17 29 22 25Q27 21 25 15", base),
      l("M27 20Q27 24 22 27L20 31", mustard ? "#ffeb8f" : "#ff9678", 2.6),
      p("M24 12Q24 9 27 9L29 3H35L37 9Q41 9 40 12V16H24Z", trim),
      l("M26 11H37M30 5L30 8", mustard ? "#68b8d7" : "#6dc989", 1.6),
      p("M18 33L24 32Q32 26 40 32L46 33L44 46Q32 57 20 46Z", white3, trim, 1.8),
      mustard ? p("M23 39L32 32 41 39 32 48Z", gold2) + l("M27 41L32 35 37 41", navy2, 2.8) : at(32, 40, 0, 0.59, tomato3),
      l("M22 53L25 54", mustard ? "#fff092" : "#ff8065", 2.6)
    ].join("");
  }, tub = (top, side, badge, picture2) => [
    p("M8 20H56L53 49Q52 55 31 56T11 49Z", side, "#6a8fa1"),
    p("M9 23L45 22 43 53Q13 56 12 48Z", white3),
    p("M10 31Q25 40 54 32L53 47Q35 56 11 47Z", badge),
    p("M47 24H55L53 48 45 51Z", "#08355226"),
    e(32, 23, 26, 8, side),
    r(6, 17, 52, 6, 2, side),
    e(32, 17, 26, 8, top),
    e(32, 17, 22, 6, white3),
    e(32, 17, 18, 4, top),
    l("M14 17Q18 14 26 14", white3, 1.6),
    e(30, 40, 12, 10, white3),
    picture2
  ].join(""), products = [
    [/ketchup|catsup/, sauce(!1)],
    [/senf|mustard/, sauce(!0)],
    [/frischk(?:ä|ae)se|cream cheese|quark|cottage cheese/, at(0, 10, 0, 1, g("scale(1 .82)", tub("#7fc877", "#348464", green, at(30, 43, 0, 0.75, leaves2))))],
    [/gouda|emmental|cheddar|k(?:ä|ae)se|cheese/, [
      p("M5 31L36 12Q50 11 59 24V47Q57 54 5 56Z", "#c96514", "#9c5013"),
      p("M5 30L58 23V45Q45 50 5 52Z", gold2),
      p("M5 30L36 11Q43 10 46 14Q46 18 52 16Q57 19 59 23Z", "#ffe470", "#de8b14"),
      ...[[14, 36, 3, 3], [29, 43, 5, 4], [42, 32, 4, 4], [52, 40, 3, 3], [37, 19, 5, 3], [23, 25, 3, 1.5]].map(([x, y, w, h]) => e(x, y + 1, w, h, "#ffef9d") + e(x, y, w, h, "#d76f13") + e(x + 0.8, y + 1, w - 0.9, h - 0.9, "#ed9217")),
      l("M7 31L56 24", cream3, 1.7)
    ].join("")],
    [/salami|pepperoni|wurst|sausage/, [
      p("M17 33L8 16 15 15 13 8 24 17Z", wine),
      l("M11 17L21 10", cream3, 3),
      p("M9 30Q4 14 23 10Q38 16 50 29L36 48Q24 44 9 30Z", "#852430", "#621b22"),
      p("M8 25Q7 15 23 10Q36 15 50 29L43 39Q27 33 8 25Z", "#c13835"),
      l("M12 20Q14 15 21 14M15 28Q23 19 32 16M23 32Q32 23 37 21", "#ed8e66", 2.5),
      at(42, 38, 12, 1.22, salami),
      at(27, 46, 15, 1, salami),
      at(46, 49, 10, 0.88, salami)
    ].join("")],
    [/jogh?urt|yogh?urt|skyr/, [
      p("M11 16H53L47 52Q46 58 31 58T17 52Z", "#c5cce4", "#736397"),
      p("M12 16H42L38 55Q19 57 18 51Z", white3),
      p("M14 26Q33 34 51 24L48 46Q33 54 17 45Z", "#ce3374"),
      p("M43 28L51 24 48 46 39 50Z", "#932263"),
      e(32, 17, 23, 7, "#86356e"),
      e(32, 14, 24, 7, "#fa78a0"),
      e(32, 14, 19, 5, "#fff0f2"),
      p("M48 13L60 17 52 21 44 17Z", "#ea5289"),
      e(31, 37, 11, 11, white3),
      p("M31 34C17 24 26 46 31 46S45 24 31 34", scarlet),
      at(31, 34, 6, 0.58, leaves2),
      l("M28 37V38M32 40V41M34 36V37", cream3, 1.4)
    ].join("")],
    [/butter(?!milch|milk)/, [
      p("M3 32L22 19 59 24 61 48 42 57 4 52Z", "#b28b42", "#99722c"),
      p("M4 33L22 20 59 24 42 36Z", "#fff2bc"),
      p("M4 33L42 36V55L4 51Z", "#ffcb40"),
      p("M42 36L59 24 60 47 42 55Z", "#e7a639"),
      l("M5 33L42 36 58 24", white3, 2),
      p("M7 36L38 39V52L7 48Z", blue2),
      p("M43 39L57 29 58 43 43 51Z", navy2),
      l("M12 42L18 45 24 42 32 46", cream3, 3),
      p("M19 22L24 19 32 20 17 33 10 33Z", white3),
      p("M23 24L35 15 53 17 43 26 43 32 23 30Z", "#ffd653", "#d79d1d"),
      p("M23 24L35 15 53 17 43 26Z", "#fff29c"),
      p("M43 26L53 17V23L43 32Z", "#eeb02a")
    ].join("")],
    [/paprika|bell pepper|capsicum|sweet pepper/, [
      p("M26 22Q29 11 22 8Q28 3 31 7Q36 10 34 21Z", green, pine2, 2),
      p("M17 20Q22 12 31 19Q41 12 47 21Q59 23 53 45Q48 60 39 55Q33 63 24 55Q11 56 9 38Q7 21 17 20Z", wine, "#8b1724"),
      p("M19 50Q11 48 10 35Q10 19 21 21Q17 37 23 49Z", "#ed3025"),
      p("M37 20Q46 14 51 24Q56 38 44 50Q40 52 39 41Z", "#dc2c32"),
      p("M20 31Q20 19 31 20Q42 21 39 40Q38 58 30 56Q20 57 20 31Z", "#fe462d"),
      l("M24 31Q25 25 29 25M15 33L16 28M44 23L47 26", "#ffa088", 3),
      p("M30 16L17 16 26 21 24 26 32 21 40 23 37 19 45 16Z", pine2)
    ].join("")],
    [/gurke|cucumber|gherkin/, [
      g("rotate(36 32 32)", [
        r(18, 2, 24, 57, 12, pine2),
        r(18, 3, 19, 55, 10, green),
        r(20, 6, 9, 46, 5, "#65b943"),
        l("M24 11L24 38", "#b7df71", 2.8),
        l("M34 9V48", "#12673d", 2.5),
        ...[11, 22, 33, 44].map((y) => c(29, y, 1.6, pine2) + c(21, y + 5, 1.3, "#3a9538"))
      ].join("")),
      ...[[9, 44], [22, 49], [35, 52]].map(([x, y]) => at(
        x + 8,
        y,
        17,
        0.8,
        e(0, 2, 14, 10, pine2) + e(0, -2, 14, 10, green) + e(0, -2, 12, 8.5, "#cef384") + e(0, -2, 7, 5, "#f5f6b6") + l("M-4-3L-2-2M3-5L2-3M1 0V2", "#8fbc50")
      ))
    ].join("")],
    [/tomat/, at(39, 26, 14, 1.42, tomato3) + at(21, 40, -14, 1.25, tomato3) + at(44, 45, 19, 1, tomato3) + l("M18 26Q31 26 38 11Q33 7 28 8M38 11Q43 9 49 12", pine2, 3.4)],
    [/schokolad|chocolate|schoko/, g("rotate(-10 32 32)", [
      r(15, 5, 35, 52, 3, "#512622"),
      ...[8, 19, 30].flatMap((y) => [18, 33].map((x) => r(x, y, 13, 9, 1.5, "#945036") + l(`M${x + 2} ${y + 6}v-4h8`, "#d58b58"))),
      p("M14 26L23 30 31 28 42 33 51 29V53H14Z", ice, "#7798b1"),
      p("M13 30L51 37V58H13Z", "#702064"),
      p("M13 30L44 36V58H13Z", "#a13281"),
      l("M16 35L41 40M17 54H41", "#ffc251", 1.5),
      l("M20 48L26 42 31 48 36 44", cream3, 3)
    ].join(""))],
    [/milch|milk|haferdrink|oat drink/, [
      p("M23 9H41V18Q41 20 46 25Q50 28 50 34V54Q50 60 32 60T14 54V34Q14 28 18 25Q23 20 23 18Z", "#bdd9eb", "#6e9eb9"),
      p("M24 10H36V18Q36 22 41 28V56Q18 59 16 53V33Q16 29 21 25Q24 21 24 18Z", white3),
      cap(navy2, "#54b1ff", 22),
      p("M15 29Q32 33 49 29V50Q32 55 15 50Z", blue2),
      p("M41 30L49 29V50L41 52Z", navy2),
      l("M19 33V48", "#66c8ff", 2.6),
      p("M31 33Q24 41 24 44A7 6 0 0 0 38 44Q38 41 31 33Z", white3),
      l("M27 43Q27 46 30 46", "#89ceec"),
      l("M20 54L26 55", white3, 2.7)
    ].join("")],
    [/eier|\bei\b|\beggs?\b/, [
      p("M4 31L16 17 59 21 61 42 50 56 7 52Z", "#5d887b", "#356858"),
      ...[[20, 21, 0], [34, 21, 7], [49, 23, 7], [13, 33, -7], [28, 34, -8], [43, 35, 0]].map(([x, y, a]) => at(x, y, a, 0.92, egg2)),
      p("M3 34L14 38 20 34 28 40 35 36 43 41 51 38 61 28 59 43 50 56 7 52Z", "#93cabe", "#507f73"),
      p("M51 38L61 28 59 43 50 56Z", "#4d8177"),
      l("M10 39L13 48M24 42L26 51M40 43L41 52", "#65a598", 4),
      l("M12 39L14 46M26 42L27 48M42 44L43 49", "#c6f2da", 1.7)
    ].join("")],
    [/pizza/, [
      e(32, 34, 28, 25, "#a74d16"),
      e(32, 30, 28, 25, "#f2a640"),
      e(32, 30, 24, 21, "#c93219"),
      e(32, 30, 22, 19, "#ffcf59"),
      ...[[17, 27], [27, 18], [42, 22], [44, 37], [28, 42], [30, 30]].map(([x, y]) => c(x, y, 5.2, "#b72a21") + c(x - 1, y - 1, 4, scarlet) + c(x - 2, y - 2, 1.3, "#ff9b59")),
      ...[[20, 35], [35, 14], [51, 29], [34, 39]].map(([x, y]) => at(x, y, -14, 0.38, leaves2)),
      l("M10 19Q17 10 27 9M46 12L50 15", "#ffe591", 3)
    ].join("")],
    [/\beis\b|speiseeis|eiscreme|eiskrem|vanilleeis|schokoeis|ice[ -]?cream|gelato/, [
      p("M14 30L32 60 50 30Z", "#da8530", "#a8521a"),
      p("M14 30L32 60 39 30Z", "#ffba55"),
      l("M19 38L29 32M23 45L40 34M28 52L40 44M24 33L41 44M20 38L37 50M27 50L34 55", "#ad6725", 1.8),
      c(44, 23, 11, "#62301e"),
      c(43, 21, 10, "#95502a"),
      c(20, 25, 11, "#d78927"),
      c(19, 23, 10, cream3),
      p("M11 30Q17 35 23 30Q31 36 38 30Q43 34 52 28Q51 38 43 35Q41 44 38 35Q34 38 29 36Q21 39 20 34Q14 36 11 30Z", "#f16389"),
      c(31, 17, 13, "#ed5f8c"),
      c(29, 15, 11, "#ff98ba"),
      l("M22 14L26 10M31 19L34 17M15 22L17 19", white3, 2.4),
      l("M37 9L35 11M29 24L26 22M45 19L48 21", cream3, 2.5)
    ].join("")],
    [/lachs|salmon/, [
      p("M5 38L26 12Q42 8 58 26L56 40Q43 51 24 57L7 48Z", "#194b5b", "#103943"),
      p("M6 38L25 13Q41 9 58 25L55 36Q45 48 24 53L8 45Z", "#e3543e"),
      p("M6 38L24 12Q40 7 58 25Q47 31 25 46Z", "#ff8861", "#bd4532"),
      l("M19 20Q25 16 31 20L44 33M15 26Q22 23 28 27L37 37M10 33Q17 31 24 34L31 41M29 12L42 18 51 29M9 39L25 48 52 31", "#ffdbc0", 2.2),
      l("M31 53Q37 44 51 42M43 47L44 38M42 47H54M36 50L36 42M36 50L48 53", pine2, 2.4)
    ].join("")],
    [/spaghetti|spagetti|nudeln|pasta/, g("rotate(8 32 32)", [
      p("M18 5H46L44 58H20Z", "#bf6414", "#9a4f15"),
      ...Array.from({ length: 9 }, (_, i) => l(`M${20 + i * 3} 6L${22 + i * 2.5} 57`, i % 2 ? "#ee991c" : "#ffce4d", 2.8)),
      r(17, 4, 30, 6, 1, pine2),
      r(19, 53, 26, 6, 1, pine2),
      p("M18 23L45 22 44 43 19 44Z", "#ac261a"),
      p("M19 23L39 22 38 43 20 44Z", scarlet),
      e(31, 33, 10, 8, cream3),
      at(31, 36, 0, 0.62, leaves2),
      l("M22 13V20M23 46V50", cream3, 2)
    ].join(""))],
    [/(?:\b|langkorn|vollkorn|jasmin|natur|wild|sushi)reis\b|\brice\b|basmati|risotto/, [
      p("M13 5H51L49 13Q58 27 52 51L55 58H9L12 51Q6 27 15 13Z", "#1b5083", navy2),
      p("M15 8H43L41 13Q49 27 42 51L43 56H11L14 50Q10 22 17 14Z", blue2),
      p("M14 16Q32 21 51 16L54 43Q38 51 11 45Z", ice),
      p("M15 16Q29 19 43 17L45 44Q31 48 12 44Z", white3),
      ...[[20, 34], [26, 30], [33, 27], [38, 33], [44, 31]].map(([x, y]) => at(x, y, -24, 1, e(0, 0, 3.8, 6, "#ffe5a7"))),
      p("M16 33H48Q46 45 32 45T16 33Z", navy2),
      l("M18 35H46", "#519dab"),
      l("M16 9H43M18 52H41", "#7bcefa", 2.3),
      at(38, 28, 12, 0.54, leaves2)
    ].join("")],
    [/kaffee|coffee|espresso/, [
      p("M11 9L38 4 48 9 51 53 42 58 7 56Z", "#46281c", "#331e19"),
      p("M11 9L38 6 42 57 8 55Z", "#90502d"),
      p("M11 14L39 12 41 47 8 47Z", "#602d22"),
      p("M38 5L48 10 47 23 39 16Z", "#c5844c"),
      l("M14 11L36 9M12 52H38", "#f5bd6f"),
      e(25, 30, 12, 13, cream3),
      at(25, 30, -48, 1.06, bean),
      at(46, 45, 24, 0.94, bean),
      at(53, 54, -38, 1, bean),
      at(36, 54, -16, 0.96, bean)
    ].join("")]
  ];
  function pantryArt(name) {
    let key = String(name ?? "").normalize("NFC").toLowerCase(), match = products.find(([pattern]) => pattern.test(key));
    return match ? `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 64 64" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="32" cy="56.5" rx="23" ry="4.5" fill="#133c35" opacity=".17"/>${match[1]}</svg>` : "";
  }

  // frontend/src/pantry-view.js
  var DAY = 864e5;
  function today(hass) {
    let local = /* @__PURE__ */ new Date(), zone = hass?.config?.time_zone;
    if (zone)
      try {
        let parts = new Intl.DateTimeFormat("en", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(local), n = (type) => Number(parts.find((p2) => p2.type === type).value);
        return Date.UTC(n("year"), n("month") - 1, n("day")) / DAY;
      } catch {
      }
    return Date.UTC(local.getFullYear(), local.getMonth(), local.getDate()) / DAY;
  }
  function expiry(item, day) {
    if (!item.best_before || item.status === "empty" || item.qty === 0) return null;
    let date = Date.parse(item.best_before + "T00:00:00Z");
    if (!Number.isFinite(date)) return null;
    let left = date / DAY - day;
    return { date, left, kind: left < 0 ? "past" : left <= 3 ? "soon" : "later" };
  }
  var icons = {
    fridge: '<rect x="5" y="2" width="14" height="19" rx="3"/><path d="M5 10h14M8 6v1m0 6v3m-1 5v1m10-1v1"/>',
    freezer: '<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4m12 0-1 4 4 1M3 14l4 1-1 4m12 0-1-4 4-1"/>',
    shelf: '<rect x="3" y="3" width="18" height="17" rx="2"/><path d="M12 3v17M9 10v3m6-3v3M5 21v1m14-1v1"/>',
    add: '<path d="M5 12h14M12 5v14"/>',
    camera: '<path d="M4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-9 3v2m0 3v.1"/>',
    bin: '<path d="M3 6h18M9 5V3h6v2M5 6l1 14h12l1-14m-9 4v6m4-6v6"/>',
    low: '<path d="M3 19h3v2H3zm7-7h3v9h-3zm7-8h3v17h-3z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.1"/>'
  }, icon = (id) => icons[id] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">${icons[id]}</svg>` : marketIcon(id), door = (c2) => /(tür|door|deur|porte)/i.test(c2), crisper = (c2) => /(gemüse|vegetable|groente|légume|zero|crisper)/i.test(c2);
  function kind(loc) {
    return /(gefrier|tiefkühl|freezer|vriez|congél)/i.test(loc.name) ? "freezer" : /(kühl|fridge|koelkast|frigo|réfrig)/i.test(loc.name) || loc.compartments.some((c2) => door(c2) || crisper(c2)) ? "fridge" : "shelf";
  }
  function picture(card, item) {
    let art2 = pantryArt(item.name) || esc(emojiFor(item.name)), src = item.image && card._img(item.image);
    return src ? `<img src="${esc(src)}" alt="" loading="lazy" draggable="false"><span class="fallback">${art2}</span>` : art2;
  }
  function itemButton(card, item, best, format) {
    let qty = item.qty ?? 1, status = item.status || "ok", dateText = best && (best.left === 0 ? card.t("due_today") : best.left === 1 ? card.t("due_tomorrow") : format.format(best.date)), label = [item.name, qty, card.t("status_" + status), best && card.t("best_before") + " " + item.best_before].filter(Boolean).join(", ");
    return `<button type="button" class="it st-${esc(status)}" data-drag data-uid="${esc(item.uid)}" title="${esc(item.name)}" aria-label="${esc(label)}">
    <span class="pic">${picture(card, item)}</span>
    ${qty !== 1 ? `<span class="qty">${esc(qty)}</span>` : ""}
    <span class="nm">${esc(item.name)}</span>
    ${status !== "ok" ? `<span class="state">${esc(card.t("status_" + status))}</span>` : ""}
    ${best ? `<span class="date ${best.kind}" title="${esc(item.best_before)}">${best.left < 0 ? "! " : ""}${esc(dateText)}</span>` : ""}
  </button>`;
  }
  function drawPantry(card) {
    let $ = (id) => card.shadowRoot.getElementById(id), st = card._state, locations = card._locations();
    card._room && !locations.some((l2) => l2.name === card._room) && (card._room = null);
    let shown = locations.filter((l2) => !card._room || l2.name === card._room), first = st.locations?.[0]?.name || "", place = (i) => i.location || first, names = new Set(shown.map((l2) => l2.name)), items = (st.pantry || []).filter((i) => names.has(place(i))), low = (i) => i.status === "low" || i.status === "empty";
    card._today = today(card._hass);
    let dates = new Map(items.map((i) => [i.uid, expiry(i, card._today)])), due = (i) => dates.get(i.uid)?.left <= 3, lowCount = items.filter(low).length, dueCount = items.filter(due).length;
    lowCount || (card._lowOnly = !1), dueCount || (card._dueOnly = !1);
    let visible = (i) => card._lowOnly ? low(i) : card._dueOnly ? due(i) : !0, chip = (attr, text, on, type = "") => `<button class="chip ${type}${on ? " on" : ""}" aria-pressed="${on}" ${attr}>${text}</button>`, tabs = locations.length > 1 ? [
      chip('data-room=""', esc(card.t("all")), !card._room),
      ...locations.map((l2) => chip(`data-room="${esc(l2.name)}"`, esc(l2.name), card._room === l2.name))
    ] : [], alerts = [];
    lowCount && alerts.push(chip('data-low="1"', icon("low") + esc(card.t("low_n", { n: lowCount })), card._lowOnly, "alert")), dueCount && alerts.push(chip('data-due="1"', icon("calendar") + esc(card.t("due_n", { n: dueCount })), card._dueOnly, "due")), $("filters").innerHTML = [tabs, alerts].filter((group3) => group3.length).map((group3) => `<div>${group3.join("")}</div>`).join("");
    let format = new Intl.DateTimeFormat(lang(card._hass), { day: "numeric", month: "short", timeZone: "UTC" }), html = shown.map((loc) => {
      let here = items.filter((i) => place(i) === loc.name && visible(i));
      if ((card._lowOnly || card._dueOnly) && !here.length) return "";
      let known = new Set(loc.compartments), comp = (name, unsorted = !1) => {
        let list = here.filter((i) => unsorted ? !known.has(i.compartment || "") : i.compartment === name);
        return !list.length && (card._lowOnly || card._dueOnly || unsorted && known.size) ? "" : `<section class="comp${unsorted ? " unsorted" : ""}${crisper(name) ? " crisper" : ""}" data-loc="${esc(loc.name)}" data-comp="${esc(name)}">
        <h4 class="label">${esc(unsorted ? card.t("unsorted") : name)}</h4><div class="items">${list.map((i) => itemButton(card, i, dates.get(i.uid), format)).join("")}</div></section>`;
      }, main = loc.compartments.filter((c2) => !door(c2)).map((c2) => comp(c2)).join("") + comp("", !0), side = loc.compartments.filter(door).map((c2) => comp(c2)).join(""), type = kind(loc);
      return `<section class="cab ${type}" data-name="${esc(loc.name)}">
      <h3 class="cab-title">${icon(type)}<span>${esc(loc.name || card.t("pantry"))}</span><small>${esc(card.t("stock_n", { n: here.length }))}</small></h3>
      <div class="inside">${main ? `<div class="main">${main}</div>` : ""}${side ? `<div class="doorcol">${side}</div>` : ""}</div>
      ${here.length ? "" : `<div class="empty">${esc(card.t("pantry_empty"))}</div>`}</section>`;
    }).join(""), top = $("body").scrollTop;
    $("body").innerHTML = `<div class="rooms">${html || `<div class="empty">${esc(card.t("no_places"))}</div>`}</div>`, $("body").scrollTop = top;
  }

  // frontend/src/pantry-card.js
  var PicnicPantryCard = class extends PicnicBaseCard {
    static defaults() {
      return { title: "", location: "", locations: [], height: "", wish_mode: !1 };
    }
    static getConfigElement() {
      return document.createElement("picnic-pantry-card-editor");
    }
    static getStubConfig() {
      return {};
    }
    getCardSize() {
      return 10;
    }
    getGridOptions() {
      return { columns: "full", rows: "auto", min_rows: 6 };
    }
    setConfig(config) {
      let changed = this._box && (config?.entry_id || "") !== (this._config.entry_id || "");
      (changed || this._box && !!config?.wish_mode != !!this._config.wish_mode) && (this._scope = Symbol(), this._drag.cancel(), this.closeSheet(), this.shadowRoot.getElementById("toast").hidden = !0), changed && (this._hub?.detach(this), this._hub = this._state = this._room = null, this._lowOnly = this._dueOnly = this._missing = !1, this.shadowRoot.getElementById("filters").replaceChildren(), this.shadowRoot.getElementById("body").replaceChildren(), this.shadowRoot.getElementById("scan").hidden = !0, this.shadowRoot.querySelector("#cart .n").textContent = "\u2013", this.shadowRoot.querySelector("#cart .sum").textContent = ""), super.setConfig(config), changed && (this.hass = this._hass);
    }
    connectedCallback() {
      super.connectedCallback();
      let updateDay = () => {
        this._state && this._today !== today(this._hass) && this._draw();
      };
      updateDay(), this._dateTimer = setInterval(updateDay, 6e4);
    }
    disconnectedCallback() {
      clearInterval(this._dateTimer), this._drag?.cancel(), super.disconnectedCallback();
    }
    _build() {
      this.shadowRoot.innerHTML = `<style>${BASE_CSS}${PANTRY_CSS}</style>
      <ha-card><div class="box" id="box">
        <div class="head">${icon("fridge")}<span class="title" id="title"></span>
          <button class="iconbtn" id="scan" hidden>${icon("camera")}</button><button class="iconbtn" id="add">${icon("add")}</button></div>
        <div class="filters" id="filters"></div>
        <div class="body" id="body"></div>
        <div class="dock">
          <button class="bin" id="bin">${icon("bin")}<span id="binlabel"></span></button>
          <button class="help" id="help">${icon("info")}<span></span></button>
          <button class="cartbtn" id="cart">${icon("cart")}<b class="n">\u2013</b><small class="sum"></small></button>
        </div>
        <div class="toast" id="toast" role="status" hidden></div>
        <div class="sheet" id="sheet" hidden></div>
      </div></ha-card>`;
      let $ = (id) => this.shadowRoot.getElementById(id);
      this._box = $("box"), this._room = null, this._lowOnly = this._dueOnly = !1, this._busy = /* @__PURE__ */ new Set(), $("cart").addEventListener("click", () => this.showCart()), $("add").addEventListener("click", () => this._addSheet()), $("scan").addEventListener("click", () => this._scanSheet()), $("bin").addEventListener("click", () => this.toast(this.t("bin_hint"))), $("help").addEventListener("click", () => this.sheet(`<h3>${esc(this.t("how_to"))}</h3>
      <p>${esc(this.t(this._config.wish_mode ? "pantry_wish_hint" : "drag_hint"))}</p>
      <p>${esc(this.t("date_hint"))}</p>`)), $("filters").addEventListener("click", (e2) => {
        let room = e2.target.closest("[data-room]");
        if (room)
          this._room = room.dataset.room || null, this._lowOnly = this._dueOnly = !1;
        else if (e2.target.closest("[data-low]"))
          this._lowOnly = !this._lowOnly, this._dueOnly = !1;
        else if (e2.target.closest("[data-due]"))
          this._dueOnly = !this._dueOnly, this._lowOnly = !1;
        else return;
        $("body").scrollTop = 0, this._draw();
      }), this.addEventListener("keydown", (e2) => {
        e2.key === "Escape" && !$("sheet").hidden && (e2.stopPropagation(), this.closeSheet());
      }), this.shadowRoot.addEventListener("error", (e2) => {
        e2.target.matches?.(".pic img") && e2.target.remove();
      }, !0), this._box.addEventListener("pointerdown", (e2) => {
        this._fromItem = !!e2.target.closest(".it"), this._tap = null;
      }, !0), this._box.addEventListener("click", (e2) => {
        let trigger = e2.target.closest(".it");
        e2.detail && this._fromItem && (!trigger || trigger.dataset.uid !== this._tap) ? (e2.preventDefault(), e2.stopPropagation()) : trigger && !this._busy.has(trigger.dataset.uid) && this._detail(trigger.dataset.uid), this._fromItem = !1;
      }, !0), this._drag = new DragController(this._box, {
        items: ".it",
        item: (el) => !this._busy.has(el.dataset.uid) && this._state?.pantry?.find((x) => x.uid === el.dataset.uid),
        visual: (it) => ({ image: it.image && this._img(it.image), emoji: emojiFor(it.name) }),
        targets: () => [
          { el: $("bin"), id: "bin", margin: 0 },
          { el: $("cart"), id: "cart", margin: 0 },
          ...[...this.shadowRoot.querySelectorAll(".comp")].map((el) => ({ el, id: "comp", loc: el.dataset.loc, comp: el.dataset.comp, margin: 0 }))
        ],
        onTap: (it) => {
          this._tap = it.uid;
        },
        onDrop: (it, el, target) => this._drop(it, el, target),
        onSwipe: (it, el, dir) => this._swipe(it, el, dir)
      });
      for (let event of ["pointerup", "pointercancel"]) this._box.addEventListener(event, () => {
        this._redrawAfterDrag && requestAnimationFrame(() => {
          this._redrawAfterDrag && this._draw();
        });
      });
    }
    _render() {
      if (!this._box || !this._hass) return;
      let $ = (id) => this.shadowRoot.getElementById(id);
      this._box.style.height = this._config.height || "clamp(520px, 85dvh, 880px)", this._box.classList.toggle("wish", !!this._config.wish_mode), $("title").textContent = this._config.title || this.t("pantry"), $("binlabel").textContent = this.t("bin"), $("help").querySelector("span").textContent = this.t("how_to");
      for (let [id, key] of Object.entries({ bin: "bin", help: "how_to", add: "add_item", scan: "scan_title", cart: "cart" }))
        $(id).title = this.t(key), $(id).setAttribute("aria-label", this.t(key));
      if (this._missing) {
        $("body").innerHTML = `<div class="notice">${esc(this.t("setup_missing"))}</div>`;
        return;
      }
      this._draw();
    }
    _stateChanged(prev, state) {
      let cart = state.cart || {}, button = this.shadowRoot.getElementById("cart");
      button.querySelector(".n").textContent = cart.count ?? "\u2013", button.querySelector(".sum").textContent = this.money(cart.total), (!prev || prev.pantry !== state.pantry || prev.locations !== state.locations || prev.can_scan !== state.can_scan) && this._draw();
    }
    _draw() {
      if (!(!this._box || !this._state || !this._hass)) {
        if (this._drag?.down) {
          this._redrawAfterDrag = !0;
          return;
        }
        this._redrawAfterDrag = !1, this.shadowRoot.getElementById("scan").hidden = !this._state.can_scan, drawPantry(this);
      }
    }
    _locations() {
      let st = this._state || {}, known = (st.locations || []).map((l2) => ({ ...l2 }));
      for (let it of st.pantry || [])
        it.location && !known.some((l2) => l2.name === it.location) && known.push({ name: it.location, compartments: [] });
      (!known.length || !st.locations?.length && st.pantry?.some((i) => !i.location)) && known.push({ name: "", compartments: [] });
      let wanted = [...this._config.locations || [], ...this._config.location ? [this._config.location] : []];
      return wanted.length ? known.filter((l2) => wanted.includes(l2.name)) : known;
    }
    _img(src) {
      return src.startsWith("media:") ? signedPath(this._hass, src.slice(6), () => this._draw()) : src;
    }
    sheet(html, onReady) {
      this._origin = this.shadowRoot.activeElement, super.sheet(html, onReady);
      let panel = this.shadowRoot.querySelector(".sheet-in");
      panel.setAttribute("aria-modal", "true"), panel.setAttribute("aria-label", panel.querySelector("h3")?.textContent || this.t("pantry")), this.shadowRoot.querySelectorAll(".head,.filters,.body,.dock").forEach((el) => {
        el.inert = !0;
      }), panel.querySelector(".sheet-x").focus({ preventScroll: !0 });
    }
    closeSheet() {
      super.closeSheet(), this.shadowRoot.querySelectorAll(".head,.filters,.body,.dock").forEach((el) => {
        el.inert = !1;
      });
      let uid = this._origin?.dataset?.uid;
      (uid ? [...this.shadowRoot.querySelectorAll(".it")].find((el) => el.dataset.uid === uid) : this._origin)?.focus({ preventScroll: !0 }), this._origin = null;
    }
    // Serialise writes for one item. A rejected edit keeps the form and all input open.
    async _write(key, el, action) {
      if (!this._busy.has(key)) {
        this._busy.add(key), el.classList.add("busy"), el.setAttribute("aria-busy", "true");
        try {
          await action(), el.isConnected && el.classList.contains("sheet-in") && this.closeSheet();
        } catch {
        } finally {
          this._busy.delete(key), el.classList.remove("busy"), el.removeAttribute("aria-busy");
        }
      }
    }
    _undo(message, command, data) {
      let scope = this._scope;
      this.toast(message, { actionLabel: this.t("undo"), action: () => {
        scope === this._scope && this.run(this._hub.call(command, data)).catch(() => {
        });
      } });
    }
    async _remove(item) {
      let scope = this._scope, res = await this.run(this._hub.call("pantry/remove", { uid: item.uid }));
      scope === this._scope && this._undo(this.t("removed", { name: item.name }), "pantry/restore", { item: res.item });
    }
    async _order(item, consume = !1) {
      if (this._config.wish_mode) {
        await this.run(
          this._hub.call("wish/add", { name: item.name, product_id: item.product_id || null, image: item.image || null }),
          this.t("wished", { name: item.name })
        );
        return;
      }
      let scope = this._scope, result = await this.run(this._hub.call("pantry/reorder", { uid: item.uid, ...consume ? { consume: !0 } : {} }));
      if (scope !== this._scope) return;
      let message = this.t("added", { name: item.name });
      result.undo_token ? this._undo(message, "pantry/undo_reorder", { token: result.undo_token }) : this.toast(message);
      let cart = this.shadowRoot.getElementById("cart");
      cart.classList.remove("bounce"), cart.offsetWidth, cart.classList.add("bounce");
    }
    _drop(item, el, target) {
      return this._write(item.uid, el, async () => {
        if (target.id === "bin") return this._remove(item);
        if (target.id === "cart") return this._order(item);
        target.loc === (item.location || "") && target.comp === (item.compartment || "") || await this.run(
          this._hub.call("pantry/update", { uid: item.uid, location: target.loc || null, compartment: target.comp || null }),
          this.t("moved", { name: item.name, place: [target.loc, target.comp].filter(Boolean).join(" \xB7 ") || this.t("unsorted") })
        );
      });
    }
    _swipe(item, el, dir) {
      return this._write(item.uid, el, async () => {
        if (dir === "left") return this._order(item, !0);
        let scope = this._scope, before = { uid: item.uid, qty: item.qty ?? 1, status: item.status || "ok" };
        if (!before.qty || before.status === "empty") return;
        let qty = before.qty - 1;
        await this.run(this._hub.call("pantry/update", { uid: item.uid, qty, ...qty === 0 ? { status: "empty" } : {} })), scope === this._scope && this._undo(
          qty ? this.t("one_less", { name: item.name, n: qty }) : this.t("used_up", { name: item.name }),
          "pantry/update",
          before
        );
      });
    }
    _placeFields(selLoc, selComp) {
      let locations = [...this._state?.locations || []];
      selLoc && !locations.some((l2) => l2.name === selLoc) && locations.push({ name: selLoc, compartments: [] });
      let comps = [...(locations.find((l2) => l2.name === selLoc) || locations[0])?.compartments || []];
      return selComp && !comps.includes(selComp) && comps.push(selComp), `<div class="two">
      <label class="field">${esc(this.t("place"))}<select id="f-loc">${locations.map((l2) => `<option${l2.name === selLoc ? " selected" : ""}>${esc(l2.name)}</option>`).join("")}</select></label>
      <label class="field">${esc(this.t("compartment"))}<select id="f-comp"><option value="">\u2013</option>${comps.map((c2) => `<option${c2 === selComp ? " selected" : ""}>${esc(c2)}</option>`).join("")}</select></label></div>`;
    }
    _wirePlace(root) {
      let loc = root.querySelector("#f-loc"), comp = root.querySelector("#f-comp");
      return loc.addEventListener("change", () => {
        let l2 = (this._state?.locations || []).find((x) => x.name === loc.value) || { compartments: [] };
        comp.innerHTML = `<option value="">\u2013</option>${l2.compartments.map((c2) => `<option>${esc(c2)}</option>`).join("")}`;
      }), () => ({ location: loc.value || null, compartment: comp.value || null });
    }
    _dateField(day = "") {
      return `<label class="field">${esc(this.t("best_before"))}<input type="date" id="f-date" value="${esc(day)}"></label>`;
    }
    _stepper(prefix, qty) {
      return `<div class="amount">${esc(this.t("qty"))}<div class="stepper">
      <button data-q="-1" aria-label="${esc(this.t("less"))}">\u2212</button><b id="${prefix}-qty">${esc(qty)}</b>
      <button data-q="1" aria-label="${esc(this.t("more"))}">+</button></div></div>`;
    }
    _detail(uid) {
      let item = this._state?.pantry?.find((x) => x.uid === uid);
      if (!item) return;
      let qty = item.status === "empty" ? 0 : item.qty ?? 1, st = !qty && item.status !== "ordered" ? "empty" : item.status || "ok", statuses = ["ok", "low", "empty", "ordered"];
      this.sheet(`<div class="detail-head"><div class="pic">${picture(this, item)}</div><h3>${esc(item.name)}</h3></div>
      ${this._stepper("d", qty)}
      <div class="chips">${statuses.map((s) => `<button class="chip" data-s="${s}">${esc(this.t("status_" + s))}</button>`).join("")}</div>
      ${this._placeFields(item.location, item.compartment)}${this._dateField(item.best_before)}
      <div class="row"><button class="btn primary" id="d-save">${esc(this.t("save"))}</button>
        <button class="btn" id="d-order">${esc(this.t(this._config.wish_mode ? "wish_send" : "reorder"))}</button>
        <button class="btn danger" id="d-del">${esc(this.t("remove"))}</button></div>`, (root) => {
        let place = this._wirePlace(root), sync = () => {
          root.querySelector("#d-qty").textContent = qty, root.querySelectorAll("[data-s]").forEach((b) => {
            b.classList.toggle("on", b.dataset.s === st), b.setAttribute("aria-pressed", b.dataset.s === st);
          });
        };
        sync(), root.addEventListener("click", (e2) => {
          let q = e2.target.closest("[data-q]"), s = e2.target.closest("[data-s]");
          if (q && (qty = Math.min(999, Math.max(0, qty + Number(q.dataset.q))), qty === 0 ? st = "empty" : (st === "empty" || st === "ordered" && q.dataset.q === "1") && (st = "ok"), sync()), s && (st = s.dataset.s, st === "empty" ? qty = 0 : !qty && st !== "ordered" && (qty = 1), sync()), e2.target.closest("#d-save, #d-del, #d-order")) {
            let latest = this._state?.pantry?.find((x) => x.uid === uid);
            if (!latest || ["qty", "status", "compartment", "location", "best_before", "product_id", "name"].some((k) => latest[k] !== item[k])) {
              this.toast(this.t("pantry_changed"), { error: !0 });
              return;
            }
          }
          if (e2.target.closest("#d-save")) {
            let field = root.querySelector("#f-date");
            if (!field.reportValidity()) return;
            let values = { uid, qty, status: st, best_before: field.value || null, ...place() };
            this._write(uid, root, () => this.run(this._hub.call("pantry/update", values)));
          }
          e2.target.closest("#d-order") && this._write(uid, root, () => this._order(item)), e2.target.closest("#d-del") && this._write(uid, root, () => this._remove(item));
        });
      });
    }
    _addSheet() {
      let loc = this._room || this._locations()[0]?.name || "";
      this.sheet(`<h3>${esc(this.t("add_title"))}</h3>
      <label class="field">${esc(this.t("name"))}<input id="a-name" autocomplete="off" enterkeyhint="search"></label>
      <div class="sugg" id="a-sugg"></div>
      ${this._placeFields(loc, "")}${this._stepper("a", 1)}${this._dateField()}
      <div class="row"><button class="btn primary" id="a-save">${esc(this.t("save"))}</button></div>`, (root) => {
        let input = root.querySelector("#a-name"), sugg = root.querySelector("#a-sugg"), qty = 1, picked = null, timer = null, products2 = [], place = this._wirePlace(root);
        setTimeout(() => input.focus(), 50), input.addEventListener("input", () => {
          picked = null, clearTimeout(timer);
          let term = input.value.trim();
          sugg.innerHTML = "", !(term.length < 3) && (timer = setTimeout(async () => {
            if (!root.isConnected) return;
            let hits = await this._hub.search(term, 6).catch(() => []);
            !root.isConnected || input.value.trim() !== term || picked || (products2 = hits, sugg.innerHTML = products2.map((p2, i) => `<button data-p="${i}">${p2.image ? `<img src="${esc(p2.image)}" alt="">` : "\u{1F6CD}\uFE0F"}<span>${esc(p2.name)}<small>${esc(p2.unit || "")} ${esc(this.money(p2.price))}</small></span></button>`).join(""));
          }, 450));
        }), root.addEventListener("click", (e2) => {
          let p2 = e2.target.closest("[data-p]"), q = e2.target.closest("[data-q]");
          if (p2 && (picked = products2[+p2.dataset.p], input.value = picked.name, sugg.innerHTML = ""), q && (qty = Math.min(999, Math.max(1, qty + Number(q.dataset.q))), root.querySelector("#a-qty").textContent = qty), e2.target.closest("#a-save")) {
            let name = input.value.trim();
            if (!name && !picked) {
              input.focus();
              return;
            }
            let date = root.querySelector("#f-date");
            if (!date.reportValidity()) return;
            let values = picked ? { name: picked.name, product_id: picked.id, image: picked.image } : { name };
            this._write("add", root, () => this.run(this._hub.call("pantry/add", { ...values, qty, best_before: date.value || null, ...place() })));
          }
        }), input.addEventListener("keydown", (e2) => {
          e2.key === "Enter" && !e2.isComposing && root.querySelector("#a-save").click();
        });
      });
    }
    _scanSheet() {
      let loc = this._room || this._locations()[0]?.name || "";
      this.sheet(`<h3>\u{1F4F7} ${esc(this.t("scan_title"))}</h3><p class="muted">${esc(this.t("scan_hint"))}</p>
      ${this._placeFields(loc, "")}
      <label class="check"><input type="checkbox" id="s-replace"> ${esc(this.t("scan_replace"))}</label>
      <div class="row"><label class="btn primary">\u{1F4F7} ${esc(this.t("photo"))}<input type="file" id="s-file" accept="image/*" capture="environment" hidden></label></div>`, (root) => {
        let place = this._wirePlace(root);
        root.querySelector("#s-file").addEventListener("change", async (e2) => {
          let file = e2.target.files && e2.target.files[0];
          if (!file) return;
          let scope = this._scope, where = place(), replace = root.querySelector("#s-replace").checked;
          this.closeSheet(), this.toast(this.t("scanning"));
          try {
            let body = await shrinkPhoto(file);
            if (scope !== this._scope) return;
            let resp = await this._hass.fetchWithAuth("/api/picnic_market/photo", { method: "POST", body });
            if (!resp.ok) throw new Error((await resp.json().catch(() => ({}))).message || resp.statusText);
            let photo = await resp.json();
            if (scope !== this._scope) return;
            let result = await this._hass.callWS({
              type: "call_service",
              domain: "picnic_market",
              service: "pantry_scan",
              return_response: !0,
              service_data: {
                ...this._config.entry_id ? { config_entry_id: this._config.entry_id } : {},
                photo: { media_content_id: photo.media_content_id, media_content_type: photo.media_content_type },
                replace,
                ...where.location ? { location: where.location } : {},
                ...where.compartment ? { compartment: where.compartment } : {}
              }
            });
            if (scope !== this._scope) return;
            this.toast(this.t("scan_done", { n: (result?.response?.found || []).length }));
          } catch (err) {
            if (scope !== this._scope) return;
            this.toast(this.t("failed", { error: err?.message || err }), { error: !0 });
          }
        });
      });
    }
  };

  // frontend/src/search-card.js
  var CSS2 = `
  .box { min-height:320px; }
  .tabs { display:flex; gap:6px; padding:8px 12px 0; flex-wrap:wrap; }
  .tab { border:none; border-radius:999px; padding:7px 14px; cursor:pointer; background:rgba(0,0,0,.07); font-weight:600; }
  .tab.on { background:var(--primary-color,#03a9f4); color:#fff; }
  .tab .count { opacity:.8; font-weight:500; }
  .grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(112px, 1fr)); gap:12px 10px; padding:12px 12px 112px; }
  .grid .p { width:auto; }
  .stand { font-size:12px; opacity:.6; padding:6px 12px 0; }
`, PicnicSearchCard = class extends PicnicBaseCard {
    static defaults() {
      return { title: "", height: "", tabs: ["search", "offers", "staples"] };
    }
    static getConfigElement() {
      return document.createElement("picnic-search-card-editor");
    }
    static getStubConfig() {
      return {};
    }
    getCardSize() {
      return 8;
    }
    getGridOptions() {
      return { columns: "full", rows: "auto", min_rows: 4 };
    }
    _build() {
      this.shadowRoot.innerHTML = `<style>${BASE_CSS}${CSS2}</style>
      <ha-card><div class="box" id="box">
        <div class="head"><span class="title" id="title"></span>
          <form class="search" id="form"><input id="q" type="search" autocomplete="off" enterkeyhint="search"></form></div>
        <div class="tabs" id="tabs"></div>
        <div class="body" id="body"></div>
        <button class="cartbtn" id="cart"><span class="ico">\u{1F6D2}</span><b class="n">\u2013</b><small class="sum"></small></button>
        <div class="toast" id="toast" hidden></div>
        <div class="sheet" id="sheet" hidden></div>
      </div></ha-card>`;
      let $ = (id) => this.shadowRoot.getElementById(id);
      this._box = $("box"), this._tab = null, this._results = null, $("form").addEventListener("submit", (e2) => {
        e2.preventDefault(), this._search($("q").value.trim()), $("q").blur();
      }), $("q").addEventListener("search", () => {
        $("q").value || (this._results = null, this._term = "", this._draw());
      }), $("cart").addEventListener("click", () => this.showCart()), $("tabs").addEventListener("click", (e2) => {
        let b = e2.target.closest("[data-tab]");
        b && (this._tab = b.dataset.tab, this._draw());
      }), $("body").addEventListener("click", (e2) => {
        let x = e2.target.closest("[data-hide]");
        x && (e2.stopPropagation(), this._hide(this._list()[+x.dataset.hide]));
      }), this._drag = new DragController(this._box, {
        items: ".p",
        item: (el) => this._list()[+el.dataset.i],
        visual: (p2) => ({ image: p2.image }),
        targets: () => [{ el: $("cart"), id: "cart", margin: 36 }],
        onTap: (p2, el) => {
          flyTo(this._box, el, $("cart"), p2.image), this.addToCart(p2, el).catch(() => {
          });
        },
        onDrop: (p2, el) => this.addToCart(p2, el).catch(() => {
        })
      });
    }
    _render() {
      if (!this._box || !this._hass) return;
      let $ = (id) => this.shadowRoot.getElementById(id);
      if (this._config.height && (this._box.style.height = this._config.height), $("title").textContent = this._config.title || "\u{1F50D} Picnic", $("q").placeholder = this.t("search_placeholder"), this._missing) {
        $("body").innerHTML = `<div class="notice">${esc(this.t("setup_missing"))}</div>`;
        return;
      }
      this._draw();
    }
    _stateChanged(prev, state) {
      let cart = state.cart || {};
      if (this.shadowRoot.querySelectorAll(".n").forEach((e2) => {
        e2.textContent = cart.count ?? "\u2013";
      }), this.shadowRoot.querySelectorAll(".sum").forEach((e2) => {
        e2.textContent = this.money(cart.total);
      }), prev && prev.cart?.count !== cart.count) {
        let c2 = this.shadowRoot.getElementById("cart");
        c2.classList.remove("bounce"), c2.offsetWidth, c2.classList.add("bounce");
      }
      (!prev || prev.offers !== state.offers || prev.offers_failed !== state.offers_failed || prev.staples !== state.staples) && this._draw();
    }
    _tabs() {
      return (this._config.tabs || []).filter((x) => ["search", "offers", "staples"].includes(x));
    }
    _list() {
      let st = this._state || {};
      return this._tab === "offers" ? (st.offers || []).map((o) => ({ ...o, promo: !0 })) : this._tab === "staples" ? st.staples || [] : this._results || [];
    }
    async _search(term) {
      if (this._term = term, !term)
        return this._results = null, this._draw();
      this._tab = "search", this._results = void 0, this._draw();
      try {
        this._results = await this._hub.search(term, 24);
      } catch {
        this._results = [], this.toast(this.t("picnic_silent"), { error: !0 });
      }
      this._term === term && this._draw();
    }
    async _hide(p2) {
      if (!p2) return;
      let id = p2.id;
      await this.run(this._hub.call("exclude", { product_id: id, excluded: !0 })).catch(() => {
      }), this.toast(this.t("hidden", { name: p2.name }), {
        action: () => this._hub.call("exclude", { product_id: id, excluded: !1 }),
        actionLabel: this.t("undo")
      });
    }
    _draw() {
      if (!this._box || !this._hass) return;
      let $ = (id) => this.shadowRoot.getElementById(id), tabs = this._tabs();
      (!this._tab || !tabs.includes(this._tab)) && (this._tab = tabs[0] || "search");
      let st = this._state || {}, n = { offers: (st.offers || []).length, staples: (st.staples || []).length };
      $("tabs").innerHTML = tabs.length > 1 ? tabs.map((k) => `<button class="tab${this._tab === k ? " on" : ""}" data-tab="${k}">${esc(this.t(`tab_${k}`))}${n[k] != null ? ` <span class="count">${n[k]}</span>` : ""}</button>`).join("") : "";
      let list = this._list(), money2 = (v) => this.money(v), html;
      if (this._tab === "search" && this._results === void 0) html = `<div class="grid">${placeholderTiles(6)}</div>`;
      else if (this._tab === "search" && this._results === null) html = `<div class="empty">${esc(this.t("type_to_search"))}</div>`;
      else if (!list.length) html = `<div class="empty">${esc(this.t(this._tab === "offers" ? "no_offers" : this._tab === "staples" ? "no_staples" : "shelf_empty"))}</div>`;
      else {
        let removable = this._tab !== "search", staples = new Set((st.staples || []).flatMap((s) => [s.id, s.product_id]).filter(Boolean));
        html = `<div class="grid">${list.map((p2, i) => tileHtml({ p: p2, i, list: this._tab, money: money2, removable, staple: staples.has(p2.id), hideLabel: this.t("hide") })).join("")}</div>`;
      }
      this._tab === "offers" && st.offers_failed && (html = `<div class="notice" role="status">${esc(this.t("personal_offers_stale"))}</div>${html}`), $("body").innerHTML = html;
    }
  };

  // frontend/src/index.js
  var CARDS = [
    ["picnic-market-card", PicnicMarketCard, "Picnic Market", "The supermarket seen from above \u2013 tap a department, drag products into the cart."],
    ["picnic-search-card", PicnicSearchCard, "Picnic Search", "Search, matching offers and staples in one card."],
    ["picnic-pantry-card", PicnicPantryCard, "Picnic Pantry", "Fridge, freezer and cupboard with compartments \u2013 drag to move, sort out or reorder."]
  ];
  CARDS.forEach(([type, cls]) => {
    customElements.get(type) || customElements.define(type, cls);
  });
  registerEditors();
  window.customCards = window.customCards || [];
  CARDS.forEach(([type, , name, description]) => {
    window.customCards.some((c2) => c2.type === type) || window.customCards.push({ type, name, description, preview: !0, documentationURL: "https://github.com/Flakigel/ha-picnic-market" });
  });
  console.info(
    `%c PICNIC MARKET %c ${VERSION} %c ${COPYRIGHT} \xB7 ${ORIGIN}`,
    "background:#2e7d32;color:#fff;border-radius:3px 0 0 3px;padding:2px 4px",
    "background:#444;color:#fff;border-radius:0 3px 3px 0;padding:2px 4px",
    "color:inherit"
  );
})();
