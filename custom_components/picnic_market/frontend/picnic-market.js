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
  ], departmentOf = (name, hidden = []) => MATCH_ORDER.find((id) => !hidden.includes(id) && DEPARTMENTS[id].re.test(String(name || ""))) || null, P = (id, box, look = "", aisle = 0) => ({ id, box, look, aisle }), FLOOR = {
    wide: {
      items: [
        P("bread", [0.6, 0.8, 15, 17]),
        P("meat", [17, 0.8, 21, 11.5], "back"),
        P("fish", [38.6, 0.8, 19, 11.5], "back"),
        P("cheese", [58.2, 0.8, 25, 11.5], "back"),
        P("dairy", [84.6, 0.8, 14.8, 40], "side", 5),
        P("drinks", [84.6, 42.5, 14.8, 29.5], "", 5),
        P("veg", [1.6, 21.5, 12.5, 24], "", 1),
        P("fruit", [1.6, 47.5, 12.5, 24], "", 1),
        P("breakfast", [19.5, 17, 11, 24], "top", 2),
        P("baking", [19.5, 47, 11, 24], "end", 2),
        P("pasta", [35.6, 17, 11, 24], "top", 3),
        P("cans", [35.6, 47, 11, 24], "end", 3),
        P("sweets", [51.7, 17, 11, 24], "top", 4),
        P("snacks", [51.7, 47, 11, 24], "end", 4),
        P("household", [67.8, 17, 11, 24], "top", 5),
        P("pets", [67.8, 47, 11, 24], "end", 5),
        P("frozen", [19.5, 75.5, 59.3, 8.5]),
        P("promo", [2.5, 74.5, 13, 16.5]),
        P("checkout", [30, 87.5, 50, 11.5]),
        P("wishes", [17.5, 88, 10.5, 10.5]),
        P("recipes", [84.6, 74.5, 14.8, 9.5])
      ],
      aisles: [[16.8, 44], [33, 44], [49.2, 44], [65.3, 44], [81.7, 44]],
      walk: [15, 44, 72.5],
      start: [16.8, 80],
      route: ["fruit", "veg", "bread", "meat", "fish", "cheese", "breakfast", "baking", "cans", "pasta", "sweets", "snacks", "pets", "household", "dairy", "drinks", "frozen"],
      doors: { entrance: [3, 12], exit: [85, 12] }
    },
    narrow: {
      items: [
        P("meat", [0.8, 0.6, 32, 8.5], "back"),
        P("fish", [34, 0.6, 32, 8.5], "back"),
        P("cheese", [67.2, 0.6, 32, 8.5], "back"),
        P("bread", [0.8, 10.5, 22, 13], "", 1),
        P("veg", [2, 26, 20.5, 17], "", 1),
        P("fruit", [2, 44.5, 20.5, 17], "", 1),
        P("dairy", [77.2, 10.5, 22, 25], "side", 3),
        P("drinks", [77.2, 37, 22, 24.5], "", 3),
        P("breakfast", [28, 12, 20, 11.5], "top", 2),
        P("baking", [28, 24, 20, 11.5], "end", 2),
        P("pasta", [28, 39.5, 20, 11.5], "top", 2),
        P("cans", [28, 51.5, 20, 11.5], "end", 2),
        P("sweets", [53, 12, 20, 11.5], "top", 3),
        P("snacks", [53, 24, 20, 11.5], "end", 3),
        P("household", [53, 39.5, 20, 11.5], "top", 3),
        P("pets", [53, 51.5, 20, 11.5], "end", 3),
        P("frozen", [6, 66.5, 88, 7.5]),
        P("promo", [4, 77.5, 24, 15.5]),
        P("checkout", [46, 80.5, 51, 17]),
        P("recipes", [31, 78, 12, 7.5]),
        P("wishes", [31, 87.5, 12, 7.5])
      ],
      aisles: [[25.2, 37.5], [50.5, 37.5], [75, 37.5]],
      walk: [10.5, 37.5, 64.5],
      start: [3, 75.6],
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
      search_placeholder: "What are you looking for?",
      back: "Market",
      close: "Close",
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
      pantry: "Pantry",
      bin: "Sort out",
      reorder: "Reorder",
      add_item: "Add",
      unsorted: "No compartment",
      moved: "{name} \u2192 {place}",
      removed: "{name} sorted out",
      low_n: "{n} running low",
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
      scan_hint: "Take a photo of the shelf \u2013 the AI updates this place.",
      scan_replace: "Mark items that are not on the photo as empty",
      scanning: "Looking at the photo \u2026",
      scan_done: "{n} products recognised",
      drag_hint: "Hold to move, sort out or reorder \xB7 swipe \u2192 one less \xB7 swipe \u2190 into the cart",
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
      search_placeholder: "Was suchst du?",
      back: "Markt",
      close: "Schlie\xDFen",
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
      pantry: "Vorrat",
      bin: "Aussortieren",
      reorder: "Nachbestellen",
      add_item: "Dazu",
      unsorted: "Ohne Fach",
      moved: "{name} \u2192 {place}",
      removed: "{name} aussortiert",
      low_n: "{n} gehen zur Neige",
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
      scan_hint: "Fach fotografieren \u2013 die KI gleicht diesen Platz ab.",
      scan_replace: "Was nicht auf dem Foto ist, als leer markieren",
      scanning: "Sehe mir das Foto an \u2026",
      scan_done: "{n} Produkte erkannt",
      drag_hint: "Festhalten: umr\xE4umen, aussortieren, nachbestellen \xB7 wischen \u2192 eins weniger \xB7 wischen \u2190 in den Wagen",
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
  var VERSION = "0.8.0", ORIGIN = "pm-95c3ba3f1ee9", COPYRIGHT = "\xA9 2026 Flakigel, alle Rechte vorbehalten \xB7 Picnic Market for Home Assistant \xB7 github.com/Flakigel/ha-picnic-market";

  // frontend/src/shared.js
  var DOMAIN = "picnic_market", esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), lang = (hass) => {
    let l = String(hass && (hass.locale?.language || hass.language) || "en").slice(0, 2);
    return STRINGS[l] ? l : "en";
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
  }, SIGN_SECONDS = 7 * 86400, SIGN_REUSE_MS = 5 * 864e5, SIGNED_KEY = "picnic-market:signed", signed = null, signing = /* @__PURE__ */ new Map(), signedPath = (hass, path, onReady) => {
    if (!signed) {
      signed = readJSON(SIGNED_KEY) || {};
      let now = Date.now();
      Object.keys(signed).forEach((p) => {
        now - signed[p].t < SIGN_REUSE_MS || delete signed[p];
      });
    }
    let hit = signed[path];
    return hit ? hit.url : (signing.has(path) || signing.set(path, hass.callWS({ type: "auth/sign_path", path, expires: SIGN_SECONDS }).then((r) => (signed[path] = { url: r.path, t: Date.now() }, writeJSON(SIGNED_KEY, signed), r.path)).finally(() => signing.delete(path))), signing.get(path).then(() => onReady && onReady(), () => {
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
          this.cards.forEach((c) => c.picnicError && c.picnicError(err));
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
      this.state = state, this.cards.forEach((c) => c.picnicState(state)), update.hashes && this._save();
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
  }, clean = (value) => JSON.parse(JSON.stringify(value ?? {}, (k, v) => /token|passw|secret|auth|cookie/i.test(k) ? "***" : typeof v == "string" ? v.replace(/(access_token|authSig|token|password)=[^&\s"']+/gi, "$1=***").replace(/eyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]+/g, "***") : v)), report = (quelle, stufe, text, details = {}, art = "fehler") => {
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
        art,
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
  window.__picnicMarketReports || (window.__picnicMarketReports = !0, window.addEventListener("error", (e) => {
    let stack = String(e.error?.stack || "");
    !OURS.test(e.filename || "") && !OURS.test(stack) || report("karte", "fehler", e.message || String(e.error), { where: `${(e.filename || "").split("/").pop().split("?")[0]}:${e.lineno}:${e.colno}`, stack: stack.slice(0, 600) });
  }), window.addEventListener("unhandledrejection", (e) => {
    let stack = String(e.reason?.stack || "");
    OURS.test(stack) && report("karte", "fehler", e.reason?.message || String(e.reason), { promise: !0, stack: stack.slice(0, 600) });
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
      el.innerHTML = `<div class="sheet-in" role="dialog"><button class="sheet-x" aria-label="${esc(this.t("close"))}">\u2715</button>${html}</div>`, el.hidden = !1, el.onclick = (e) => {
        (e.target === el || e.target.closest(".sheet-x")) && this.closeSheet();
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
        let cart = this._state?.cart || { lines: [] }, rows = (cart.lines || []).map((l) => `
        <div class="cart-row">
          ${l.image ? `<img src="${esc(l.image)}" alt="" loading="lazy">` : '<span class="cart-ph">\u{1F6CD}\uFE0F</span>'}
          <div class="cart-name">${esc(l.name)}<small>${esc(l.unit || "")}</small></div>
          ${this._config?.wish_mode ? `<b>\xD7 ${esc(l.count)}</b>` : `<div class="stepper"><button data-minus="${esc(l.id)}" aria-label="${esc(this.t("less"))}">\u2212</button><b>${esc(l.count)}</b><button data-plus="${esc(l.id)}" aria-label="${esc(this.t("more"))}">+</button></div>`}
          <span class="cart-price">${this.money(l.price)}</span>
        </div>`).join("");
        return `<h3>${esc(this.t("cart"))} <span class="muted">${cart.count ?? "\u2013"} \xB7 ${this.money(cart.total)}</span></h3>
        <div class="cart-list">${rows || `<p class="muted">${esc(this.t("cart_empty"))}</p>`}</div>
        <p class="muted small">${esc(this.t(this._config?.wish_mode ? "wish_cart_hint" : "checkout_hint"))}</p>`;
      };
      this.sheet(draw(), (root) => {
        this._config?.wish_mode || root.addEventListener("click", async (e) => {
          if (this._config?.wish_mode) return;
          let minus = e.target.closest("[data-minus]"), plus = e.target.closest("[data-plus]");
          if (!minus && !plus) return;
          e.stopPropagation();
          let id = (minus || plus).dataset.minus || (minus || plus).dataset.plus;
          await this.run(minus ? this._hub.call("cart/remove", { product_id: id }) : this._hub.call("cart/add", { product_id: id })).catch(() => {
          }), root.innerHTML = `<button class="sheet-x">\u2715</button>${draw()}`;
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
      !this._hass || !this._config || (this._form || (this._form = document.createElement("ha-form"), this._form.computeLabel = (s) => t(this._hass, s.label_key || s.name), this._form.addEventListener("value-changed", (e) => {
        let config = { ...e.detail.value };
        Object.keys(config).forEach((k) => {
          (config[k] === "" || Array.isArray(config[k]) && !config[k].length) && delete config[k];
        }), this._config = config, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: !0, composed: !0 }));
      }), this.appendChild(this._form)), this._form.hass = this._hass, this._form.schema = this._schema(), this._form.data = this._config);
    }
  }, ENTRY = { name: "entry_id", label_key: "ed_entry", selector: { config_entry: { integration: "picnic_market" } } }, MarketEditor = class extends BaseEditor {
    _schema() {
      let l = lang(this._hass);
      return [
        { name: "title", label_key: "ed_title", selector: { text: {} } },
        { name: "height", label_key: "ed_height", selector: { text: {} } },
        { name: "per_shelf", label_key: "ed_per_shelf", selector: { number: { min: 2, max: 20, mode: "box" } } },
        { name: "animations", label_key: "ed_animations", selector: { boolean: {} } },
        { name: "budget", label_key: "ed_budget", selector: { text: {} } },
        { name: "wish_mode", label_key: "ed_wish_mode", selector: { boolean: {} } },
        { name: "hidden", label_key: "ed_hidden", selector: { select: {
          multiple: !0,
          mode: "list",
          options: Object.entries(DEPARTMENTS).map(([value, d]) => ({ value, label: `${d.emoji} ${d.label[l] || d.label.en}` }))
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
      let locations = (hub(this._config?.entry_id).state?.locations || []).map((l) => l.name);
      return [
        { name: "title", label_key: "ed_title", selector: { text: {} } },
        { name: "locations", label_key: "ed_locations", selector: locations.length ? { select: { options: locations, multiple: !0, custom_value: !0, mode: "list" } } : { text: { multiple: !0 } } },
        { name: "height", label_key: "ed_height", selector: { text: {} } },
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
      this.root = root, this.o = opts, this.down = null, this.drag = null, root.addEventListener("pointerdown", (e) => this._down(e)), root.addEventListener("pointermove", (e) => this._move(e)), root.addEventListener("pointerup", (e) => this._up(e)), root.addEventListener("pointercancel", () => this.cancel()), root.addEventListener("touchmove", (e) => {
        (this.drag || this.swipe) && e.preventDefault();
      }, { passive: !1 }), root.addEventListener("contextmenu", (e) => {
        e.target.closest(this.o.items) && e.preventDefault();
      });
    }
    get active() {
      return !!this.drag;
    }
    _down(e) {
      let el = e.target.closest(this.o.items);
      if (!el || el.classList.contains("placeholder") || e.button && e.button > 0 || e.target.closest("button:not([data-drag])")) return;
      this.cancel();
      let mouse = e.pointerType === "mouse";
      this.down = { el, x: e.clientX, y: e.clientY, id: e.pointerId, t: Date.now(), mouse }, mouse || (this.down.timer = setTimeout(() => this._pick(), HOLD_MS)), el.classList.add("pressed");
    }
    _move(e) {
      let d = this.down;
      if (!(!d || e.pointerId !== d.id)) {
        if (this.swipe) {
          this._swipeMove(e.clientX - d.x);
          return;
        }
        if (!this.drag) {
          let dx = e.clientX - d.x, dy = e.clientY - d.y, dist = Math.hypot(dx, dy);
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
        this._place(e.clientX, e.clientY), this._hover(this._targetAt(e.clientX, e.clientY));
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
      let r = this.root.getBoundingClientRect();
      this.ghost.style.transform = `translate(${x - r.left - 40}px, ${y - r.top - 40}px)`;
    }
    _targetAt(x, y) {
      let best = null;
      for (let target of this.o.targets()) {
        if (!target.el || target.el.offsetParent === null) continue;
        let r = target.el.getBoundingClientRect(), m = target.margin ?? MARGIN;
        x > r.left - m && x < r.right + m && y > r.top - m && y < r.bottom + m && (!best || r.width * r.height < best.area) && (best = { ...target, area: r.width * r.height });
      }
      return best;
    }
    _hover(target) {
      let prev = this.drag.target;
      prev && (!target || prev.el !== target.el) && prev.el.classList.remove("drop-hover"), target && target.el.classList.add("drop-hover"), this.drag.target = target;
    }
    _up(e) {
      let d = this.down;
      if (!d || e.pointerId !== d.id) return;
      if (clearTimeout(d.timer), d.el.classList.remove("pressed"), this.swipe) {
        let dx = this._endSwipe();
        if (this.down = null, Math.abs(dx) > SWIPE_MIN) {
          let item = this.o.item(d.el);
          item && this.o.onSwipe(item, d.el, dx > 0 ? "right" : "left");
        }
        return;
      }
      if (this.drag) {
        let { item, el } = this.drag, target = this._targetAt(e.clientX, e.clientY);
        this._finish(target), target && this.o.onDrop(item, el, target);
        return;
      }
      if (this.down = null, Date.now() - d.t < TAP_MS && Math.hypot(e.clientX - d.x, e.clientY - d.y) < SLOP_TOUCH && this.o.onTap) {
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
          let r = this.root.getBoundingClientRect(), t2 = target.el.getBoundingClientRect();
          ghost.classList.add("fly"), ghost.style.transform = `translate(${t2.left - r.left + t2.width / 2 - 40}px, ${t2.top - r.top + t2.height / 2 - 40}px) scale(.25)`, ghost.style.opacity = "0", setTimeout(() => ghost.remove(), 450);
        } else ghost.remove();
      el.classList.remove("lifted"), this.root.classList.remove("dragging"), this.drag = null, this.down = null;
    }
    cancel() {
      let d = this.down;
      d && (clearTimeout(d.timer), d.el.classList.remove("pressed"), this.swipe && this._endSwipe(), this.drag && this._finish(null), this.down = null);
    }
  }, flyTo = (root, fromEl, toEl, image, emoji = "\u{1F6CD}\uFE0F") => {
    if (!toEl || toEl.offsetParent === null) return;
    let r = root.getBoundingClientRect(), a = fromEl.getBoundingClientRect(), z = toEl.getBoundingClientRect(), g = document.createElement("div");
    g.className = "ghost", g.innerHTML = image ? `<img src="${esc(image)}" alt="">` : `<span>${esc(emoji)}</span>`, g.style.transform = `translate(${a.left - r.left + a.width / 2 - 40}px, ${a.top - r.top + 10}px)`, root.appendChild(g), requestAnimationFrame(() => requestAnimationFrame(() => {
      g.classList.add("fly"), g.style.transform = `translate(${z.left - r.left + z.width / 2 - 40}px, ${z.top - r.top + z.height / 2 - 40}px) scale(.2)`, g.style.opacity = "0";
    })), setTimeout(() => g.remove(), 500);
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
      this._io = new IntersectionObserver((entries) => entries.forEach((e) => {
        let el = e.target, i = +el.dataset.secI;
        clearTimeout(a.wait[i]), e.isIntersecting ? a.shown.has(i) || (a.wait[i] = setTimeout(() => {
          token === this._token && this._all === a && this._allFill(a, i, el, token);
        }, 120)) : a.shown.has(i) && (a.wait[i] = setTimeout(() => {
          token !== this._token || this._all !== a || !a.shown.has(i) || (a.shown.delete(i), el.style.minHeight = `${el.offsetHeight}px`, this._rowIo && el.querySelectorAll("[data-vrow]").forEach((r) => this._rowIo.unobserve(r)), el.innerHTML = empty(a.sections.find((x) => x.i === i)));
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
        let meta = a.sections.find((x) => x.i === i), hidden = new Set(this._state?.excluded || []), single = () => this._hub.call("catalog/page", { ...a.offers ? { dept: meta.key, promo: !0 } : { dept: a.id, section: i }, offset: 0, limit: 2e3 }).then((page) => page.products.filter((p) => !p.excluded), () => (delete a.data[i], null));
        a.data[i] = a.offers ? single() : this._bundle(a.id, a.updated).then((b) => b && b.sections[i] ? b.sections[i].products.filter((p) => !hidden.has(p.id)) : single());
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
                fresh && fresh.sections && fresh.sections.length && await deviceSet(key2, fresh), await new Promise((r) => setTimeout(r, 400));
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
  }, small = (url) => smallOk ? String(url).replace(/\/medium\.png$/, "/small.png") : url, tileHtml = ({ p, i, list, money: money2, removable = !1, staple = !1, hideLabel = "", fav, favLabel = "" }) => {
    let promo = !!p.promo, price = promo && p.promo_price != null ? `<span class="z"><b>${money2(p.promo_price)}</b><s>${money2(p.regular_price)}</s></span>` : `<span class="z"><b>${money2(p.price) || "&nbsp;"}</b></span>`, e = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    return `<div class="p${promo ? " promo" : ""}" data-list="${e(list)}" data-i="${i}" title="${e(p.name)}">
    <div class="img">${p.image ? `<img draggable="false" loading="lazy" decoding="async" width="104" height="104" src="${e(small(p.image))}" data-full="${e(p.image)}" alt="">` : '<span class="emo">\u{1F6CD}\uFE0F</span>'}</div>
    ${promo ? `<span class="flag">${e((p.promo_label || "%").slice(0, 18))}</span>` : ""}
    ${removable ? `<button class="x" data-hide="${i}" aria-label="${e(hideLabel)}">\u2715</button>` : fav !== void 0 ? `<button class="fav${fav ? " on" : ""}" data-fav="${i}" aria-label="${e(favLabel)}" aria-pressed="${fav ? "true" : "false"}">\u2665</button>` : staple ? '<span class="star">\u2605</span>' : ""}
    <div class="name">${e(p.name)}</div>
    <div class="tag${promo ? " promo" : ""}">${price}<small>${e(p.unit || "")}</small></div></div>`;
  }, placeholderTiles = (n = 5) => Array.from({ length: n }, () => '<div class="p placeholder"><div class="img"></div><div class="name">&nbsp;</div><div class="tag"><b>&nbsp;</b></div></div>').join("");

  // frontend/src/market-rows.js
  var ROW_MAX = 14, ROWS_AT_ONCE = 3, MarketRows = class {
    _boardHtml(b, i) {
      return this._rowsHtml(b, i).join("");
    }
    // A board as its parts: the rail with the name, then one piece of HTML per shelf.
    _rowsHtml(b, i) {
      let rail = `<div class="rail"><span>${esc(b.label)}</span></div>`;
      if (!b.items) return [`${rail}<div class="shelfrow">${placeholderTiles()}</div>`];
      if (!b.items.length) return [`${rail}<div class="shelfrow"><div class="empty">${esc(b.error ? this.t("picnic_silent") : b.hint || this.t("shelf_empty"))}</div></div>`];
      let key = `b${i}`;
      this._lists[key] = b.items;
      let staples = new Set((this._state?.staples || []).flatMap((s) => [s.id, s.product_id]).filter(Boolean)), favs = this._favs(), hearts = !this._config.wish_mode && !b.plain, tiles = (from, to) => b.items.slice(from, to).map((p, k) => tileHtml({
        p,
        i: from + k,
        list: key,
        money: (v) => this.money(v),
        staple: b.staple || staples.has(p.id),
        fav: hearts ? !!(p.pinned || favs.has(p.id)) : void 0,
        favLabel: this.t("favourite")
      })).join("");
      if (!b.wrap && b.items.length <= ROW_MAX) return [`${rail}<div class="shelfrow">${tiles(0, b.items.length)}</div>`];
      let width = (this.shadowRoot.getElementById("body").clientWidth || 360) - 20, per = Math.max(2, Math.floor((width - 10) / 122)), count = Math.ceil(b.items.length / per), rows = [rail];
      if (count <= ROWS_AT_ONCE) {
        for (let s = 0; s < b.items.length; s += per) rows.push(`<div class="shelfrow w${s ? " next" : ""}">${tiles(s, s + per)}</div>`);
        return rows;
      }
      this._rowMake = this._rowMake || {}, this._rowMake[key] = (k) => tiles(k * per, k * per + per);
      for (let k = 0; k < count; k++) rows.push(`<div class="shelfrow w vrow${k ? " next" : ""}" data-vrow="${key}:${k}"></div>`);
      return rows;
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
      this._rowIo || (this._rowWait = /* @__PURE__ */ new WeakMap(), this._rowIo = new IntersectionObserver((entries) => entries.forEach((e) => {
        let el = e.target;
        clearTimeout(this._rowWait.get(el)), e.isIntersecting ? fill(el) : el.firstChild && this._rowWait.set(el, setTimeout(() => {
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
      results.forEach((r) => (r || []).forEach((p) => {
        !seen.has(p.id) && !p.excluded && (seen.add(p.id), items.push(p));
      })), b.items = items.slice(0, b.limit || 16), b.error = results.every((r) => r === null);
      let section = this.shadowRoot.querySelector(`.board[data-board="${i}"]`);
      section && (section.innerHTML = this._boardHtml(b, i));
    }
  };

  // frontend/src/market-card.js
  var TINT = {
    breakfast: ["#8d5a3b", "#f2c94c", "#e8e1d3"],
    baking: ["#f3efe6", "#e2b23c", "#9bbf5d"],
    pasta: ["#f2c94c", "#d9482b", "#f6e7b4"],
    cans: ["#c0392b", "#7fa650", "#d9d9d9"],
    sweets: ["#7b4a2d", "#e84f8a", "#f4c430"],
    snacks: ["#e8a33d", "#d9482b", "#3f7fbf"],
    household: ["#6fc3df", "#ffffff", "#b58be0"],
    pets: ["#e07a3f", "#5b8fd9", "#f1e2c4"]
  }, CSS = `
  .box { container-type:inline-size; }
  .plan { padding:10px 12px 14px; height:calc(100% - 34px); min-height:440px; box-sizing:border-box; }
  .floor { position:relative; height:100%; box-sizing:border-box; border:8px solid #40454d; border-radius:14px;
    background-color:#efeae0; background-image:radial-gradient(ellipse at 50% 38%, rgba(255,255,255,.75), rgba(255,255,255,0) 70%),
      linear-gradient(rgba(0,0,0,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.045) 1px, transparent 1px);
    background-size:auto, 32px 32px, 32px 32px; box-shadow:inset 0 10px 14px -6px rgba(0,0,0,.35), inset 0 0 0 2px rgba(0,0,0,.12), 0 8px 20px rgba(0,0,0,.22); }
  .box.dark .floor { background-color:#34373c; border-color:#17191c; background-image:radial-gradient(ellipse at 50% 38%, rgba(255,255,255,.1), rgba(255,255,255,0) 70%),
      linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px); }
  .dept, .checkout { position:absolute; box-sizing:border-box; margin:0; padding:0; border:none; font:inherit; cursor:pointer; -webkit-tap-highlight-color:transparent; }
  .dept { --h:7px; --side:#7d6645; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; border-radius:7px; color:#2b2b2b;
    box-shadow:0 var(--h) 0 var(--side), 0 calc(var(--h) + 9px) 14px rgba(0,0,0,.3); transition:transform .13s ease, box-shadow .13s ease, filter .13s ease; }
  .dept:hover { filter:brightness(1.06); }
  .dept:active, .dept.go { transform:translateY(calc(var(--h) - 2px)); box-shadow:0 2px 0 var(--side), 0 4px 6px rgba(0,0,0,.3); }
  .plan.intro .dept, .plan.intro .checkout { animation:rise .45s cubic-bezier(.2,.9,.3,1.25) backwards; animation-delay:calc(var(--i) * 28ms); }
  @keyframes rise { from { opacity:0; transform:translateY(-16px) scale(.92); } }
  .dept .emo { display:flex; align-items:center; justify-content:center; width:1.75em; height:1.75em; border-radius:50%; background:rgba(255,255,255,.95);
    font-size:clamp(15px, 2.1vw, 24px); line-height:1; box-shadow:0 2px 0 rgba(0,0,0,.18), 0 4px 8px rgba(0,0,0,.25); }
  .dept .nm { font-weight:700; font-size:clamp(10.5px, 1.2vw, 13.5px); line-height:1.13; text-align:center; max-width:calc(100% - 8px); box-sizing:border-box;
    background:rgba(255,255,255,.93); border-radius:9px; padding:2px 8px; box-shadow:0 1px 3px rgba(0,0,0,.25); }
  .dept .mini { position:absolute; top:-8px; right:-5px; display:flex; gap:3px; z-index:2; }
  .mini b { font-size:11px; line-height:1; padding:3px 7px; border-radius:999px; box-shadow:0 1px 3px rgba(0,0,0,.35); white-space:nowrap; }
  .b-light { background:#fff; color:#333; }
  .b-red { background:#e2231a; color:#fff; }
  .b-need { background:#ffcf24; color:#2b2b2b; animation:need 1.8s ease-in-out infinite; }
  @keyframes need { 50% { transform:scale(1.12); box-shadow:0 0 0 5px rgba(255,207,36,.35), 0 1px 3px rgba(0,0,0,.35); } }
  .dept.flash { animation:flash .5s ease-in-out 4; z-index:3; }
  @keyframes flash { 50% { filter:brightness(1.25); box-shadow:0 var(--h) 0 var(--side), 0 0 0 7px rgba(255,207,36,.85), 0 calc(var(--h) + 9px) 14px rgba(0,0,0,.3); } }
  /* Rows of shelves: two shelf sides back to back, products seen from above */
  .dept.shelf { --side:#8a7150; border-radius:4px; background:
    linear-gradient(90deg, #d7c4a2 0 6%, transparent 6% 44%, #a38661 44% 56%, transparent 56% 94%, #d7c4a2 94%),
    repeating-linear-gradient(0deg, rgba(255,255,255,.38) 0 9px, rgba(255,255,255,.1) 9px 10px),
    repeating-linear-gradient(0deg, var(--c1) 0 10px, var(--c2) 10px 20px, var(--c3) 20px 30px, #efe4cf 30px 33px); }
  .dept.shelf.top { border-radius:16px 16px 4px 4px; border-top:8px solid #d7c4a2; }
  .dept.shelf.end { border-radius:4px 4px 16px 16px; border-bottom:8px solid #d7c4a2; }
  .dept.shelf.offer.top { border-top-color:#e2231a; } .dept.shelf.offer.end { border-bottom-color:#e2231a; }
  /* Cooling counters at the wall with their glass front towards the aisle */
  .dept.cool, .dept.frozen { --side:#1d5f8c; }
  .dept.cool { border-radius:4px; background:linear-gradient(160deg, #9bd6f5, #3f97d0); 
    box-shadow:0 var(--h) 0 var(--side), 0 calc(var(--h) + 9px) 14px rgba(0,0,0,.3), 0 0 22px rgba(120,205,255,.55); }
  .dept.cool.back { border-bottom:6px solid rgba(255,255,255,.8); } .dept.cool.side { border-left:6px solid rgba(255,255,255,.8); }
  .dept.cool::before, .dept.frozen::before { content:''; position:absolute; inset:0; border-radius:inherit; pointer-events:none;
    background:linear-gradient(115deg, transparent 30%, rgba(255,255,255,.42) 45%, transparent 60%); background-size:260% 100%; animation:shine 6s linear infinite; }
  @keyframes shine { from { background-position:130% 0; } to { background-position:-130% 0; } }
  .dept.frozen { --side:#1a4566; flex-direction:row; gap:8px; border:4px solid #2f6f9c; border-radius:9px;
    background:repeating-linear-gradient(90deg, #bfe4f6 0 11.9%, #6fb3d9 11.9% 12.5%); }
  .dept.frozen .nm { background:rgba(26,69,102,.88); color:#fff; }
  /* Market stalls: crates with fruit and vegetables */
  .dept.fresh { --h:5px; --side:#5f4526; border:4px solid #8a6a43; border-radius:8px; background-color:#4a9451; background-size:18px 18px, 18px 18px, 50% 50%, 50% 50%;
    background-image:radial-gradient(circle at 30% 30%, var(--c1) 0 3px, transparent 4px), radial-gradient(circle at 78% 74%, var(--c2) 0 3px, transparent 4px),
      linear-gradient(rgba(0,0,0,.22) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,.22) 2px, transparent 2px); }
  .dept.bakery { --side:#6d4420; border:4px solid #7a4e24; border-radius:5px; background-size:30px 22px, auto;
    background-image:radial-gradient(ellipse at 50% 50%, #e9bd7c 0 7px, transparent 8px), repeating-linear-gradient(135deg, #c98a4b 0 12px, #bd7f41 12px 24px);
    box-shadow:0 var(--h) 0 var(--side), 0 calc(var(--h) + 9px) 14px rgba(0,0,0,.3), 0 0 20px rgba(255,190,90,.45); }
  .dept.drinks { --side:#40366e; border-radius:4px; background-color:#6a5ba5; background-size:20px 20px, 33.4% 20%, 33.4% 20%;
    background-image:radial-gradient(circle at 50% 50%, rgba(255,255,255,.5) 0 3px, transparent 4px),
      linear-gradient(rgba(0,0,0,.22) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,.22) 2px, transparent 2px); }
  .dept.promo { --side:#8f140c; border-radius:50%; background:radial-gradient(circle at 35% 30%, #ff7a5c, #d42a1c 60%, #b81a10); color:#fff; }
  .dept.promo::before { content:''; position:absolute; inset:5px; border-radius:50%; border:2px dashed rgba(255,255,255,.7); animation:spin 28s linear infinite; }
  @keyframes spin { to { transform:rotate(360deg); } }
  .dept.promo .nm { background:none; box-shadow:none; color:#fff; text-shadow:0 1px 2px rgba(0,0,0,.45); font-size:clamp(12px, 1.4vw, 15px); padding:0; }
  .dept.promo .emo { background:none; box-shadow:none; width:auto; height:auto; font-size:clamp(18px, 2.6vw, 28px); }
  .dept.promo .mini { position:static; flex-wrap:wrap; justify-content:center; }
  /* Checkouts with running belts */
  .checkout { display:flex; align-items:stretch; gap:5%; }
  .checkout .till { flex:1; position:relative; border-radius:6px; background:linear-gradient(180deg, #6a7078, #555b62); box-shadow:0 6px 0 #33373c, 0 14px 14px rgba(0,0,0,.28); }
  .checkout .till::before { content:''; position:absolute; left:14%; width:34%; top:8%; bottom:8%; border-radius:3px;
    background:repeating-linear-gradient(0deg, #1d1f22 0 5px, #3d4146 5px 10px); background-size:100% 10px; animation:belt .7s linear infinite; }
  @keyframes belt { to { background-position:0 10px; } }
  .checkout .till::after { content:''; position:absolute; right:12%; width:26%; top:28%; height:38%; border-radius:3px; background:#9aa1a9; box-shadow:inset 0 -3px 0 rgba(0,0,0,.2); }
  .checkout .total { position:absolute; left:50%; top:50%; transform:translate(-50%, -50%); white-space:nowrap; z-index:2; font-size:clamp(14px, 1.7vw, 19px); font-weight:800;
    color:#fff; background:rgba(18,20,23,.86); padding:5px 13px; border-radius:999px; box-shadow:0 3px 10px rgba(0,0,0,.4); }
  .checkout .total small { font-weight:600; }
  .checkout.bounce { animation:none; } .checkout.bounce .total { animation:pop .5s ease; }
  @keyframes pop { 40% { transform:translate(-50%, -50%) scale(1.22); } }
  /* Aisle signs, doors and the cart that drives to the department you tap */
  .sign { position:absolute; transform:translate(-50%, -50%); min-width:22px; height:22px; box-sizing:border-box; padding:0 4px; border-radius:11px; background:#ffcf24; color:#2b2b2b;
    font-size:11.5px; font-weight:800; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 0 #b8900a, 0 4px 6px rgba(0,0,0,.3); pointer-events:none; }
  .door { position:absolute; bottom:-8px; height:8px; background:linear-gradient(90deg, #8fd3ff, #d9f1ff, #8fd3ff); pointer-events:none; }
  .door::before { content:''; position:absolute; left:8%; right:8%; bottom:8px; height:16px; border-radius:3px 3px 0 0; opacity:.5;
    background:repeating-linear-gradient(90deg, #5a6068 0 3px, #747a82 3px 6px); }
  .door span { position:absolute; bottom:26px; left:50%; transform:translateX(-50%); white-space:nowrap; font-size:10px; font-weight:800; letter-spacing:.07em; text-transform:uppercase; opacity:.6; }
  .me { position:absolute; z-index:4; transform:translate(-50%, -50%); width:30px; height:30px; border-radius:50%; background:#fff; display:flex; align-items:center; justify-content:center;
    font-size:17px; box-shadow:0 0 0 3px var(--accent), 0 5px 10px rgba(0,0,0,.4); pointer-events:none; transition:left .42s cubic-bezier(.5,0,.2,1), top .42s cubic-bezier(.5,0,.2,1); }
  .me::after { content:''; position:absolute; inset:-3px; border-radius:50%; border:3px solid var(--accent); animation:ping 2.2s ease-out infinite; }
  @keyframes ping { from { transform:scale(1); opacity:.7; } to { transform:scale(2); opacity:0; } }
  .me.drive { transition:left .26s cubic-bezier(.5,0,.3,1), top .26s cubic-bezier(.5,0,.3,1) .2s; }
  .me.drive span { animation:wobble .23s ease-in-out 2; }
  .me span { display:block; }
  @keyframes wobble { 25% { transform:rotate(-14deg); } 75% { transform:rotate(10deg); } }
  /* Walking into a department: the floor zooms towards it */
  .floor { transition:transform .26s ease-in, opacity .26s ease-in; }
  .floor.zoom { transform:scale(1.7); opacity:0; }
  .plan { overflow:hidden; }
  /* Life in the market: the signs float, customers stroll, doors slide, the bakery steams */
  .live .dept .emo { animation:bob 3.4s ease-in-out infinite; animation-delay:calc(var(--i) * -410ms); }
  @keyframes bob { 50% { transform:translateY(-4px); box-shadow:0 6px 0 rgba(0,0,0,.1), 0 9px 12px rgba(0,0,0,.22); } }
  .live .dept.promo .emo { animation:wiggle 2.6s ease-in-out infinite; }
  @keyframes wiggle { 0%, 60%, 100% { transform:rotate(0); } 70% { transform:rotate(-16deg) scale(1.15); } 85% { transform:rotate(12deg) scale(1.15); } }
  .walker { position:absolute; inset:0; pointer-events:none; z-index:1; animation:stroll var(--t, 30s) linear infinite; animation-delay:var(--d, 0s); }
  .walker i { position:absolute; left:-8px; top:-5px; width:16px; height:10px; border-radius:50%; background:var(--c, #3f7fbf); box-shadow:0 3px 4px rgba(0,0,0,.35); }
  .walker i::after { content:''; position:absolute; left:4px; top:1px; width:8px; height:8px; border-radius:50%; background:var(--hair, #5a3b22); }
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
  /* Shopping route, budget and delivery slot */
  .routebar { display:flex; justify-content:center; padding:0 10px 8px; }
  .routebtn { border:none; border-radius:999px; padding:9px 18px; font:inherit; font-weight:700; font-size:14px; cursor:pointer; color:#2b2b2b; background:#ffcf24;
    box-shadow:0 3px 0 #b8900a, 0 6px 12px rgba(0,0,0,.25); }
  .routebtn:active { transform:translateY(2px); box-shadow:0 1px 0 #b8900a; }
  .plan.has-route { height:calc(100% - 50px); }
  .path { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:1; overflow:visible; }
  .path polyline { fill:none; stroke:#1e88e5; stroke-width:4; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:2 11; vector-effect:non-scaling-stroke; opacity:.85; }
  .live .path polyline { animation:march 1s linear infinite; }
  @keyframes march { to { stroke-dashoffset:-13; } }
  .stopno { position:absolute; top:-9px; left:-7px; z-index:3; min-width:22px; height:22px; box-sizing:border-box; padding:0 5px; border-radius:11px; background:#1e88e5; color:#fff;
    font-size:12px; font-weight:800; display:flex; align-items:center; justify-content:center; box-shadow:0 0 0 2px #fff, 0 3px 6px rgba(0,0,0,.35); }
  .dept.stop-next { z-index:2; } .live .dept.stop-next .stopno { animation:need 1.1s ease-in-out infinite; }
  .dept.stop-done .stopno { background:#2e9d5b; }
  #next { background:#1e88e5; white-space:nowrap; }
  .checkout .total { display:flex; flex-direction:column; align-items:center; gap:3px; }
  .checkout .bar { display:block; width:100%; min-width:120px; height:7px; border-radius:4px; background:rgba(255,255,255,.22); overflow:hidden; }
  .checkout .bar i { display:block; height:100%; border-radius:4px; background:#43c169; transition:width .5s ease, background-color .3s; }
  .checkout .bar.over i { background:#ff9f1a; }
  .checkout .of { font-size:10.5px; font-weight:600; opacity:.85; }
  .checkout .bar.over + .of { color:#ffb84d; opacity:1; }
  /* The order deadline gets its own line. Long dates must never cover shelves or run off the card. */
  .slot { align-self:center; flex:none; box-sizing:border-box; max-width:calc(100% - 24px); margin:7px 0 0;
    text-align:center; text-wrap:balance; overflow-wrap:anywhere; font-size:12px; line-height:1.35; font-weight:700;
    padding:4px 12px; border-radius:14px; background:rgba(255,255,255,.94); color:#2b2b2b; box-shadow:0 1px 4px rgba(0,0,0,.15); }
  .slot.soon { background:#ba1b15; color:#fff; }
  .in-aisle .slot { display:none; }
  /* Products ride the belt of the first checkout */
  .ware { position:absolute; left:4.2%; width:10.2%; top:8%; bottom:8%; overflow:hidden; pointer-events:none; }
  .ware img { position:absolute; left:15%; width:70%; aspect-ratio:1; object-fit:contain; border-radius:3px; background:#fff; animation:ride 4.5s linear infinite; animation-delay:calc(var(--k) * -1.5s); }
  @keyframes ride { from { top:-40%; } to { top:110%; } }
  /* In the evening the light in the market turns warm */
  .floor.evening::after { content:''; position:absolute; inset:0; pointer-events:none; z-index:5; border-radius:6px; mix-blend-mode:multiply;
    background:radial-gradient(ellipse at 50% 40%, rgba(255,214,150,.2), rgba(120,80,140,.34)); }
  /* Stands: recipes and the wish box of the household */
  .dept.kiosk { --h:6px; --side:#8a5a2b; border:3px solid #a8672c; border-radius:11px; background:repeating-linear-gradient(90deg, #fff7ea 0 12px, #f2a03d 12px 24px); }
  .dept.kiosk.wishes { --side:#a13a63; border-color:#c2577f; background:repeating-linear-gradient(90deg, #fff4f8 0 12px, #f06292 12px 24px); }
  .narrow .dept.kiosk .nm { display:none; }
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
  /* The card may sit in a narrow dashboard column even on a large screen. */
  @container (max-width:860px) {
    .dept:not(.promo) .mini .b-light { display:none; }
    .dept .nm { max-width:calc(100% - 2px); padding:1px 3px; }
  }
  .narrow .plan { padding:8px 8px 12px; min-height:465px; }
  .narrow .dept { gap:1px; }
  .narrow .dept .emo { font-size:12px; }
  .narrow .dept .nm { max-width:100%; font-size:10px; padding:1px 2px; border-radius:7px; line-height:1.04; }
  .narrow .dept.shelf .nm { padding:1px; }
  .narrow .dept.shelf.top { border-top-width:5px; } .narrow .dept.shelf.end { border-bottom-width:5px; }
  .narrow .dept.shelf .emo, .narrow .dept.cool.back .emo { font-size:11px; }
  .narrow .mini .b-light, .narrow .door.exit span { display:none; }
  .narrow .mini b { font-size:9px; padding:2px 3px; }
  .narrow .dept .mini { right:-3px; }
  .narrow .checkout .bar { min-width:90px; }
  .narrow .sign { min-width:14px; height:14px; font-size:9px; }
  @container (max-width:350px) {
    .narrow .head .search { flex-basis:51%; }
    .narrow .search input { font-size:13px; padding:8px; }
    .narrow .title { font-size:15px; }
    .narrow .dept .nm { font-size:9px; }
    .narrow .dept.promo .mini b { padding:2px; }
  }
  .narrow .me { width:24px; height:24px; font-size:14px; }
  @media (prefers-reduced-motion: reduce) { .dept, .dept *, .checkout, .aisle, .b-need, .me, .me *, .me::after, .dept::before, .checkout .till::before, .checkout .total, .floor, .door i { animation:none !important; transition:none !important; } .walker, .steam, .snow, .ware { display:none; } }
  .aisle { padding:4px 0 0; }
  .jump { display:block; margin:6px auto 0; border:none; border-radius:999px; padding:8px 14px; background:rgba(0,0,0,.08); cursor:pointer; font-weight:600; }
  .pill.back { min-height:46px; padding:10px 18px 10px 14px; font-size:16px; border-radius:14px; box-shadow:0 2px 6px rgba(0,0,0,.25); }
  .backbtn { position:absolute; left:14px; bottom:calc(14px + var(--lift, 0px)); z-index:5; width:56px; height:56px; opacity:0; pointer-events:none; transition:opacity .2s; border-radius:50%; border:none; cursor:pointer; font-size:34px; line-height:1; padding:0 4px 6px 0;
    background:var(--primary-color,#03a9f4); color:#fff; box-shadow:0 4px 12px rgba(0,0,0,.35); }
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
  .rail span { font-size:13px; font-weight:700; background:#f4c430; color:#2b2b2b; padding:3px 10px; border-radius:6px 6px 0 0; }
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
  .ver { text-align:center; font-size:10px; opacity:.35; padding:2px 0 6px; }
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
  .aisle .p .tag { box-shadow:0 -1px 0 rgba(0,0,0,.12), 0 1px 0 rgba(0,0,0,.2); }
  .spacer { height:110px; }
  .narrow.in-aisle .search { display:none; }
  .narrow .search { flex:0 1 150px; }
`, COUNTERS = ["meat", "fish", "cheese"], PicnicMarketCard = class extends PicnicBaseCard {
    static defaults() {
      return { title: "", height: "calc(100dvh - 120px)", hidden: [], per_shelf: 6, animations: !0, history_back: !0, budget: "", wish_mode: !1, persons: 4 };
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
      let changed = this._config && !!this._config.wish_mode != !!config?.wish_mode;
      super.setConfig(config), changed && this._box && this._hass && (this._sheetOpen() && this.closeSheet(), this._route = null, this._showMarket());
    }
    _build() {
      this.shadowRoot.innerHTML = `<style>${BASE_CSS}${CSS}</style>
      <ha-card><div class="box" id="box">
        <div class="head">
          <button class="pill back" id="back" hidden></button>
          <button class="pill" id="next" hidden></button>
          <span class="title" id="title"></span>
          <form class="search" id="form"><input id="q" type="search" autocomplete="off" enterkeyhint="search"></form>
        </div>
        <div class="slot" id="slot" hidden></div>
        <div class="body" id="body"></div>
        <button class="backbtn" id="back2" hidden>\u2039</button>
        <button class="cartbtn" id="cart" hidden><span class="ico">\u{1F6D2}</span><b class="n">\u2013</b><small class="sum"></small></button>
        <div class="toast" id="toast" hidden></div>
        <div class="sheet" id="sheet" hidden></div>
      </div></ha-card>`;
      let $ = (id) => this.shadowRoot.getElementById(id);
      this._box = $("box"), this._lists = {}, this._nav = this._nav || [], this.shadowRoot.addEventListener("error", (e) => {
        let img = e.target;
        img && img.tagName === "IMG" && img.dataset.full && img.src !== img.dataset.full && (noSmallPictures(), img.src = img.dataset.full);
      }, !0), typeof MutationObserver < "u" && new MutationObserver(() => this._watchRows()).observe($("body"), { childList: !0, subtree: !0 }), $("back").addEventListener("click", () => this._back()), $("back2").addEventListener("click", () => this._back()), this.addEventListener("keydown", (e) => {
        e.key === "Escape" && (this._nav.length || this._sheetOpen()) && (e.stopPropagation(), this._back());
      }), $("body").addEventListener("scroll", () => this._box.classList.toggle("scrolled", $("body").scrollTop > 160), { passive: !0 }), $("next").addEventListener("click", () => this._routeNext()), $("form").addEventListener("submit", (e) => {
        e.preventDefault();
        let q = $("q").value.trim();
        q && ($("q").blur(), this._showSearch(q));
      }), $("cart").addEventListener("click", () => this.showCart()), $("body").addEventListener("click", (e) => {
        let d = e.target.closest("[data-dept]");
        if (d) return this._walkTo(d);
        if (e.target.closest(".checkout")) return this.showCart();
        if (e.target.closest(".routebtn")) return this._routeStart();
        let k = e.target.closest("[data-kiosk]");
        if (k) return k.dataset.kiosk === "recipes" ? this._showRecipes() : this._showWishes();
        let j = e.target.closest("[data-jump]");
        if (j) return this._showDept(j.dataset.jump);
        let sec = e.target.closest("[data-sec]");
        if (sec && this._all) return this._allSection(+sec.dataset.sec);
        if (e.target.closest("[data-offers]")) return this._showOffers();
        let f = e.target.closest("[data-fav]");
        if (f) return this._toggleFav(f);
      }), this._drag = new DragController(this._box, {
        items: ".p",
        item: (el) => (this._lists[el.dataset.list] || [])[+el.dataset.i],
        visual: (p) => ({ image: p.image }),
        targets: () => [{ el: $("cart"), id: "cart", margin: 36 }],
        onTap: (p, el) => {
          flyTo(this._box, el, $("cart"), p.image), this._take(p, el).catch(() => {
          });
        },
        onDrop: (p, el) => this._take(p, el).catch(() => {
        })
      }), window.ResizeObserver && new ResizeObserver(() => {
        let narrow = this._box.clientWidth < 640;
        this._box.classList.toggle("narrow", narrow), narrow !== this._narrow && (this._narrow = narrow, this._view === "market" && this._showMarket());
      }).observe(this._box);
    }
    _render() {
      if (!this._box || !this._hass) return;
      let $ = (id) => this.shadowRoot.getElementById(id);
      if (this._box.style.height = this._config.height, $("q").placeholder = this.t("search_placeholder"), this._backLabel(this._nav[this._nav.length - 2]?.title || this.t("back")), this._missing) {
        $("body").innerHTML = `<div class="notice">${esc(this.t("setup_missing"))}</div>`;
        return;
      }
      this._view || this._showMarket();
    }
    _stateChanged(prev, state) {
      this._prepareCatalog();
      let $ = (id) => this.shadowRoot.getElementById(id), cart = state.cart || {};
      this.shadowRoot.querySelectorAll(".n").forEach((e) => {
        e.textContent = cart.count ?? "\u2013";
      }), this.shadowRoot.querySelectorAll(".sum").forEach((e) => {
        e.textContent = this.money(cart.total);
      }), prev && prev.cart?.count !== cart.count && [$("cart"), this.shadowRoot.querySelector(".checkout")].forEach((e) => {
        e && (e.classList.remove("bounce"), e.offsetWidth, e.classList.add("bounce"));
      });
      let listsChanged = !prev || prev.staples !== state.staples || prev.offers !== state.offers || prev.country !== state.country || prev.pantry !== state.pantry || prev.wishes !== state.wishes || prev.can_scan !== state.can_scan;
      this._view === "market" && listsChanged && !this._walking && !this._routing && this._showMarket(), this._view || this._render(), this._sheetKind === "wishes" && (!prev || prev.wishes !== state.wishes) && this._drawWishes();
    }
    connectedCallback() {
      super.connectedCallback(), this._box && this._view === "market" && this._drawSlot(this._slot()), this._pop = this._pop || (() => this._onPop()), window.addEventListener("popstate", this._pop), this._pin = this._pin || (() => {
        this._pinRaf || (this._pinRaf = requestAnimationFrame(() => {
          this._pinRaf = 0, this._pinNow();
        }));
      }), window.addEventListener("scroll", this._pin, { capture: !0, passive: !0 }), window.addEventListener("resize", this._pin, { passive: !0 }), window.visualViewport?.addEventListener("resize", this._pin), window.visualViewport?.addEventListener("scroll", this._pin), this._pin();
    }
    _pinNow() {
      let box = this._box;
      if (!box || !this.isConnected) return;
      let r = box.getBoundingClientRect(), vv = window.visualViewport, bottom = vv ? vv.offsetTop + vv.height : window.innerHeight, lift = Math.max(0, Math.min(Math.round(r.bottom - bottom), r.height - 150));
      lift !== this._lift && (this._lift = lift, box.style.setProperty("--lift", `${lift}px`));
    }
    disconnectedCallback() {
      super.disconnectedCallback(), clearInterval(this._tick), this._tick = null, window.removeEventListener("popstate", this._pop), this._hist = !1, window.removeEventListener("scroll", this._pin, { capture: !0 }), window.removeEventListener("resize", this._pin), window.visualViewport?.removeEventListener("resize", this._pin), window.visualViewport?.removeEventListener("scroll", this._pin);
    }
    // A product from the shelf goes into the cart; something missing from the pantry is reordered (and marked as ordered there).
    _take(p, el) {
      return this._config.wish_mode ? (el && el.classList.add("busy"), this.run(
        this._hub.call("wish/add", { name: p.name, product_id: p.uid || String(p.id || "").startsWith("name:") ? null : p.id, image: p.image || null, price: p.promo_price ?? p.price ?? null }),
        this.t("wished", { name: p.name })
      ).finally(() => {
        el && (el.classList.remove("busy"), el.classList.add("ok"), setTimeout(() => el.classList.remove("ok"), 1400));
      })) : p.uid ? (el && el.classList.add("busy"), this.run(this._hub.call("pantry/reorder", { uid: p.uid }), this.t("added", { name: p.name })).finally(() => {
        el && (el.classList.remove("busy"), el.classList.add("ok"), setTimeout(() => el.classList.remove("ok"), 1400));
      })) : this.addToCart(p, el);
    }
    /** Pantry items that run low or are used up, per department. */
    _needs() {
      let need = {};
      return (this._state?.pantry || []).forEach((p) => {
        if (p.status !== "low" && p.status !== "empty") return;
        let d = departmentOf(p.name, this._hidden);
        d && (need[d] = need[d] || []).push(p);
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
        let id = option && this._config[option] || Object.keys(reg).find((e) => reg[e].platform === "picnic" && reg[e].translation_key === key);
        return id ? hass.states?.[id]?.state : void 0;
      }, date = (key, option) => {
        let v = state(key, option), d = v ? new Date(v) : null;
        return d && !Number.isNaN(d.getTime()) ? d : null;
      }, now = Date.now(), fmt = (d) => new Intl.DateTimeFormat(hass.locale?.language || hass.language || "en", { weekday: "short", hour: "2-digit", minute: "2-digit" }).format(d), deadline = date("selected_slot_max_order_time", "deadline_entity"), start = date("selected_slot_start", "slot_entity"), minimum = parseFloat(state("selected_slot_min_order_value")) || 0;
      if (deadline && deadline.getTime() > now) {
        let min = Math.floor((deadline.getTime() - now) / 6e4), left = min >= 2880 ? `${Math.floor(min / 1440)} d` : min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`;
        return { text: `\u{1F69A} ${start ? `${fmt(start)} \xB7 ` : ""}${this.t("order_by", { time: fmt(deadline), left })}`, soon: min < 180, minimum };
      }
      let next = date("next_delivery_eta_start") || date("next_delivery_slot_start");
      return next && next.getTime() > now ? { text: `\u{1F69A} ${this.t("delivery", { time: fmt(next) })}`, soon: !1, minimum: 0 } : state("selected_slot_start") !== void 0 ? { text: `\u{1F69A} ${this.t("no_slot")}`, soon: !1, minimum } : null;
    }
    // ------------------------------------------------------------------ wishes and recipes
    closeSheet() {
      super.closeSheet(), this._sheetKind = null, this._histSync();
    }
    sheet(html, onReady) {
      super.sheet(html, onReady), this._histSync();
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
      ${!mine && wishes.length > 1 ? `<div class="row"><button class="btn primary" id="w-all">\u{1F6D2} ${esc(this.t("wish_all"))}</button></div>` : ""}`, root.querySelector("#w-name").value = typed, root.querySelector("#w-form").onsubmit = (e) => {
        e.preventDefault();
        let input = root.querySelector("#w-name"), name = input.value.trim();
        if (!name) {
          input.focus();
          return;
        }
        input.value = "", this.run(this._hub.call("wish/add", { name }), this.t("wished", { name })).catch(() => {
        });
      }, root.querySelectorAll("[data-yes]").forEach((b) => {
        b.onclick = () => {
          b.disabled = !0, this.run(this._hub.call("wish/accept", { uid: b.dataset.yes })).then((r) => this.toast(this.t("added", { name: r.name }))).catch(() => {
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
      <div class="chips" style="margin-top:10px">${recent.map((r) => `<button class="chip" data-dish="${esc(r.dish)}" data-persons="${r.persons || 4}">${esc(r.dish)}</button>`).join("")}</div>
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
          let add = out.querySelector("#r-add"), picked = () => [...out.querySelectorAll("input:checked")].map((c) => res.ingredients[+c.dataset.k].name), label = () => {
            add.textContent = `\u{1F6D2} ${this.t("recipe_add", { n: picked().length })}`, add.disabled = !picked().length;
          };
          out.onchange = label, label(), add.onclick = async () => {
            if (!this._config.wish_mode) {
              add.disabled = !0, add.textContent = this.t("loading");
              try {
                let r = await this.run(this._hub.call("recipe/add", { names: picked() }));
                this.closeSheet(), this.toast(r.failed.length ? this.t("recipe_partly", { n: r.added.length, failed: r.failed.join(", ") }) : this.t("recipe_done", { n: r.added.length }), { error: !r.added.length });
              } catch {
                label();
              }
            }
          };
        };
        root.querySelector("#r-form").onsubmit = (e) => {
          e.preventDefault();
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
      stops.length && (this._route = { stops, i: 0 }, this._routeGo());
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
    _showMarket() {
      this._view = "market", this._trailReport(), this._trail(null), this._nav = [], this._histSync(), this._token = (this._token || 0) + 1;
      let $ = (id) => this.shadowRoot.getElementById(id);
      this._box.classList.remove("in-aisle"), $("back").hidden = !0, $("back2").hidden = !0, $("next").hidden = !0, $("cart").hidden = !0, $("title").textContent = `\u{1F6D2} ${this._config.title || this.t("market")}`;
      let plan = floorPlan(this._narrow, this._hidden), st = this._state || {}, staples = {}, offers = {}, need = {}, route = this._route, stopsNow = route ? route.stops : [];
      (st.staples || []).forEach((s) => {
        let d = departmentOf(s.name, this._hidden);
        d && (staples[d] = (staples[d] || 0) + 1);
      }), (st.offers || []).forEach((o) => {
        let d = departmentOf(o.name, this._hidden) || departmentOf(o.matches, this._hidden);
        d && (offers[d] = (offers[d] || 0) + 1);
      }), Object.entries(this._needs()).forEach(([d, items]) => {
        need[d] = items.length;
      });
      let live = this._live, extras = { bakery: '<span class="steam"><i></i><i></i><i></i></span>', frozen: '<span class="snow"><i>\u2744</i><i>\u2744</i><i>\u2744</i><i>\u2744</i></span>' }, slot = this._slot(), place = ([x, y, w, h], i) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%;--i:${i}`, cells = plan.items.map(({ id, box, look }, i) => {
        if (id === "promo") {
          let nO = (st.offers || []).length, nS = (st.staples || []).length;
          return `<button class="dept promo" style="${place(box, i)}" data-dept="promo">
          <span class="emo">\u{1F3F7}\uFE0F</span><span class="nm">${esc(this.t("for_you"))}</span>
          <span class="mini">${nO ? `<b class="b-red">% ${esc(this.t("offers_n", { n: nO }))}</b>` : ""}${nS ? `<b class="b-light">\u2605 ${nS}</b>` : ""}</span></button>`;
        }
        if (id === "checkout") {
          let budget = this._budget(), total = Number(st.cart?.total) || 0, minimum = slot?.minimum || 0, bar = budget > 0 ? `<i class="bar${total >= budget ? " over" : ""}"><i style="width:${Math.min(100, Math.round(total / budget * 100))}%"></i></i>
          <span class="of">${esc(this.t("budget_of", { budget: this.money(budget) }))}</span>` : minimum > total ? `<span class="of">${esc(this.t("min_left", { amount: this.money(minimum - total) }))}</span>` : "", ware = live ? `<span class="ware">${(st.cart?.lines || []).filter((l) => l.image).slice(0, 3).map((l, k) => `<img style="--k:${k}" src="${esc(l.image)}" alt="">`).join("")}</span>` : "";
          return `<div class="checkout" style="${place(box, i)}" role="button" title="${esc(this.t("checkout"))}"><i class="till"></i><i class="till"></i><i class="till"></i>${ware}
          <span class="total"><span>\u{1F6D2} <b class="n">${esc(st.cart?.count ?? "\u2013")}</b> <small class="sum">${esc(this.money(st.cart?.total))}</small></span>${bar}</span></div>`;
        }
        if (id === "recipes" || id === "wishes") {
          if (id === "recipes" && (!st.can_scan || this._config.wish_mode)) return "";
          let n = id === "wishes" ? (st.wishes || []).length : 0;
          return `<button class="dept kiosk ${id}" style="${place(box, i)}" data-kiosk="${id}">
          <span class="emo">${id === "recipes" ? "\u{1F469}\u200D\u{1F373}" : "\u{1F49D}"}</span><span class="nm">${esc(this.t(id))}</span>
          <span class="mini">${n ? `<b class="b-red">${n}</b>` : ""}</span></button>`;
        }
        let d = this._dept(id), tint = TINT[id] || (id === "fruit" ? ["#f0553f", "#f6d04d"] : id === "veg" ? ["#f0553f", "#bfe58a"] : []), badges = `${need[id] ? `<b class="b-need">${esc(this.t("missing_n", { n: need[id] }))}</b>` : ""}${staples[id] ? `<b class="b-light">\u2605 ${staples[id]}</b>` : ""}${offers[id] ? `<b class="b-red">% ${offers[id]}</b>` : ""}`, stop = stopsNow.indexOf(id), stopCls = stop < 0 ? "" : stop < route.i ? " stop-done" : stop === route.i ? " stop-next" : "", stopNo = stop < 0 ? "" : `<span class="stopno">${stop < route.i ? "\u2713" : stop + 1}</span>`;
        return `<button class="dept ${d.kind} ${look}${offers[id] ? " offer" : ""}${this._flash === id ? " flash" : ""}${stopCls}" data-dept="${id}"
        style="${place(box, i)}${tint.map((c, k) => `;--c${k + 1}:${c}`).join("")}">
        <span class="emo">${d.emoji}</span><span class="nm">${esc(this._label(d))}</span><span class="mini">${badges}</span>${stopNo}${live && extras[d.kind] || ""}</button>`;
      }).join(""), signs = plan.aisles.map(([x, y], i) => `<span class="sign" style="left:${x}%;top:${y}%" title="${esc(this.t("aisle", { n: i + 1 }))}">${i + 1}</span>`).join(""), doors = Object.entries(plan.doors).map(([key, [x, w]]) => `<span class="door ${key}" style="left:${x}%;width:${w}%"><i></i><i></i><span>${esc(this.t(key))} ${key === "exit" ? "\u2B07" : "\u2B06"}</span></span>`).join(""), me = this._me || plan.start, intro = !this._seen;
      this._seen = !0, this._flash = null;
      let a = plan.aisles, ys = plan.walk, walkers = live ? [[a[1], a[2], "#3f7fbf", "#5a3b22", 34, 0], [a[a.length - 1], a[a.length - 2], "#d9603f", "#e8c36a", 41, -17]].map(([p, q, c, hair, t2, d]) => `<span class="walker" style="--x1:${p[0]}%;--x2:${q[0]}%;--y1:${ys[0]}%;--y2:${ys[1]}%;--y3:${ys[2]}%;--c:${c};--hair:${hair};--t:${t2}s;--d:${d}s"><i></i></span>`).join("") : "", path = "";
      if (route) {
        let at = (id) => {
          let it = plan.items.find((x) => x.id === id);
          return it ? [it.box[0] + it.box[2] / 2, id === "checkout" ? it.box[1] - 3 : Math.min(97, it.box[1] + it.box[3] + 2.5)] : null;
        }, stopsAt = [me, ...route.stops.slice(route.i).map(at), at("checkout")].filter(Boolean), pts = [stopsAt[0]];
        stopsAt.slice(1).forEach((q) => {
          let from = pts[pts.length - 1];
          if (Math.abs(from[1] - q[1]) > 3) {
            let mid = (from[0] + q[0]) / 2, ax = plan.aisles.map(([x]) => x).reduce((best, x) => Math.abs(x - mid) < Math.abs(best - mid) ? x : best);
            pts.push([ax, from[1]], [ax, q[1]]);
          }
          pts.push(q);
        }), path = `<svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts.map((q) => q.join(",")).join(" ")}"/></svg>`;
      }
      let stops = route ? [] : this._routeStops(), evening = this._hass.states?.["sun.sun"]?.state === "below_horizon";
      $("body").innerHTML = `<div class="plan${intro ? " intro" : ""}${live ? " live" : ""}${stops.length ? " has-route" : ""}"><div class="floor${evening ? " evening" : ""}">${cells}${signs}${doors}${walkers}${path}
      <span class="me" style="left:${me[0]}%;top:${me[1]}%"><span>\u{1F6D2}</span></span></div></div>
      ${stops.length ? `<div class="routebar"><button class="routebtn">\u25B6 ${esc(this.t("route_start", { n: stops.length }))}</button></div>` : `<div class="hint">${esc(this.t("market_hint"))}</div>`}<div class="ver">v${VERSION}</div>`, this._drawSlot(slot);
    }
    _drawSlot(slot) {
      this.isConnected && !this._tick && (this._tick = setInterval(() => {
        this._view === "market" && this._drawSlot(this._slot());
      }, 3e4));
      let chip = this.shadowRoot.getElementById("slot");
      chip.hidden = !slot, chip.textContent = slot?.text || "", chip.classList.toggle("soon", !!slot?.soon);
    }
    // The cart drives to the department, then its shelves open.
    _walkTo(el) {
      let id = el.dataset.dept, me = this.shadowRoot.querySelector(".me");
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
      let country = (this._state?.country || "de").toLowerCase(), staples = (this._state?.staples || []).filter((s) => departmentOf(s.name, this._hidden) === id), boards = [], missing = (this._needs()[id] || []).map((p) => ({ uid: p.uid, id: p.product_id || `name:${p.name}`, name: p.name, image: p.image, unit: p.location || "" }));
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
      let r = this._route;
      if (r && r.stops[r.i] === id) {
        let next = r.stops[r.i + 1], nd = next && this._dept(next), btn = this.shadowRoot.getElementById("next");
        btn.textContent = `${r.i + 1}/${r.stops.length} \xB7 ${nd ? this.t("next_stop", { dept: this._narrow ? nd.emoji : `${nd.emoji} ${this._label(nd)}` }) : this.t("to_checkout")}`, btn.hidden = !1;
      } else r && (this._route = null);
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
      let el = btn.closest(".p"), p = el && (this._lists[el.dataset.list] || [])[+el.dataset.i];
      if (!p) return;
      let on = !btn.classList.contains("on");
      btn.classList.toggle("on", on), btn.classList.add("pop"), btn.setAttribute("aria-pressed", String(on));
      let generic = String(p.id || "").startsWith("name:");
      return this.run(this._hub.call("pin", {
        name: p.name,
        product_id: generic ? p.product_id || null : p.id,
        image: p.image || null,
        price: p.promo_price ?? p.price ?? null,
        unit: p.unit || null,
        pinned: on
      }), this.t(on ? "favourite_added" : "favourite_removed", { name: p.name })).catch(() => btn.classList.toggle("on", !on));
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
    _showAisle(title, nav, boards, kind, extra = "", after = "") {
      this._view = "aisle";
      let top = this._nav[this._nav.length - 1];
      (!top || top.kind !== nav.kind || top.id !== nav.id) && this._nav.push({ ...nav, title }), this._nav.length > 12 && this._nav.shift(), this._histSync(), this._all = null;
      let token = this._token = (this._token || 0) + 1, $ = (id) => this.shadowRoot.getElementById(id);
      this._box.classList.add("in-aisle"), $("back").hidden = !1, $("back2").hidden = !1;
      let from = this._nav[this._nav.length - 2];
      this._backLabel(from ? from.title : this.t("back")), $("next").hidden = !0, $("cart").hidden = !1, $("title").textContent = title, this._lists = {}, this._boards = boards, $("body").innerHTML = `<div class="aisle ${kind}"><div class="hint">${esc(this.t(this._config.wish_mode ? "wish_hint" : "shelf_hint"))}</div>${extra}
      ${boards.map((b, i) => `<section class="board" data-board="${i}">${this._boardHtml(b, i)}</section>`).join("")}${after}<div class="spacer"></div></div>`, $("body").scrollTop = 0, boards.forEach((b, i) => {
        b.items || this._fill(b, i, token);
      });
    }
  };
  for (let part of [MarketCatalog, MarketRows])
    for (let name of Object.getOwnPropertyNames(part.prototype))
      name !== "constructor" && Object.defineProperty(PicnicMarketCard.prototype, name, Object.getOwnPropertyDescriptor(part.prototype, name));

  // frontend/src/pantry-card.js
  var RE_DOOR = /(tür|door|deur|porte)/i, RE_FRIDGE = /(kühl|fridge|koelkast|frigo|réfrig)/i, RE_FRIDGE_PART = /(gemüse|vegetable|groente|légume|zero|crisper)/i, RE_FREEZER = /(gefrier|tiefkühl|freezer|vriez|congél)/i, LOW = /* @__PURE__ */ new Set(["low", "empty"]), CSS2 = `
  .box { min-height:420px; }
  .head .tools { display:flex; gap:6px; flex:0 0 auto; }
  .iconbtn { border:none; width:40px; height:40px; border-radius:12px; background:rgba(0,0,0,.07); cursor:pointer; font-size:19px; }
  .box.dark .iconbtn { background:rgba(255,255,255,.1); }
  .filters { display:flex; gap:6px; padding:10px 12px 0; flex-wrap:wrap; }
  /* signs like the ones above the shelves in the market */
  .filters .chip { border:none; border-radius:6px 6px 0 0; padding:7px 12px; font-weight:700; font-size:13px; background:rgba(0,0,0,.1); color:inherit; box-shadow:0 2px 0 rgba(0,0,0,.18); }
  .box.dark .filters .chip { background:rgba(255,255,255,.12); }
  .filters .chip.on { background:#f4c430; color:#2b2b2b; }
  .filters .chip.alert { background:#ffe0cc; color:#c43e00; }
  .filters .chip.alert.on { background:#e65100; color:#fff; }
  .rooms { display:flex; flex-direction:column; gap:26px; padding:14px 12px 128px; }
  /* A cupboard is built like a shelf unit in the market: a sign on top, uprights left and right, boards with a front edge. */
  .cab { --up:#8a6a43; --plank:#b08a5c; --edge:#7b5d3c; --sign:#f4c430; --signink:#2b2b2b;
    position:relative; margin-top:24px; padding:12px 10px 10px; border:solid var(--up); border-width:0 7px 9px; border-radius:0 8px 6px 6px;
    background:linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,0) 12px), repeating-linear-gradient(90deg, rgba(90,60,20,.07) 0 2px, transparent 2px 66px), linear-gradient(180deg, rgba(190,150,95,.14), rgba(150,105,55,.26));
    box-shadow:0 9px 14px rgba(0,0,0,.2); }
  .cab::before { content:attr(data-name); position:absolute; top:-24px; left:-7px; height:24px; box-sizing:border-box; padding:3px 12px; font-weight:700; font-size:13px;
    background:var(--sign); color:var(--signink); border-radius:6px 6px 0 0; }
  /* fridge: white enamel, light strip on top, glass boards */
  .cab.fridge { --up:#dfe9ef; --plank:#e9f1f5; --edge:#8fb4cc; --sign:#cfe9f7; border-radius:0 14px 10px 10px;
    background:linear-gradient(180deg, rgba(255,255,255,.95), rgba(255,255,255,0) 10px), repeating-linear-gradient(180deg, rgba(255,255,255,.12) 0 1px, transparent 1px 9px), linear-gradient(180deg, rgba(150,210,245,.18), rgba(90,170,225,.32)); }
  /* freezer: dark frame, frosted drawers */
  .cab.freezer { --up:#2f6f9c; --plank:#2f6f9c; --edge:#1a4566; --sign:#cfe9f7; border-radius:0 10px 8px 8px;
    background:linear-gradient(180deg, rgba(255,255,255,.7), rgba(255,255,255,0) 12px), radial-gradient(circle, rgba(255,255,255,.5) 0 1px, transparent 2px) 0 0/23px 19px, linear-gradient(180deg, rgba(200,235,250,.38), rgba(120,190,230,.46)); }
  .inside { display:flex; gap:10px; align-items:stretch; }
  .main { flex:1; display:flex; flex-direction:column; gap:10px; min-width:0; }
  .doorcol { flex:0 0 31%; display:flex; flex-direction:column; gap:10px; border-left:5px solid var(--up); padding-left:9px; box-shadow:-2px 0 0 rgba(0,0,0,.08); }
  .comp { position:relative; min-height:88px; padding:24px 8px 8px; transition:box-shadow .15s ease, transform .15s ease;
    border-bottom:11px solid var(--plank); box-shadow:inset 0 -2px 0 rgba(255,255,255,.28), 0 3px 0 var(--edge), 0 7px 9px rgba(0,0,0,.14); }
  .cab.fridge .comp { border-bottom-width:6px; border-bottom-color:rgba(190,225,245,.95); background:linear-gradient(180deg, rgba(255,255,255,.32), rgba(255,255,255,.08));
    box-shadow:inset 0 -1px 0 rgba(255,255,255,.9), 0 2px 0 var(--edge), 0 6px 8px rgba(40,100,150,.14); }
  .cab.freezer .comp { border:2px solid rgba(255,255,255,.75); border-bottom:9px solid var(--plank); border-radius:8px 8px 3px 3px; background:linear-gradient(118deg, rgba(255,255,255,.3) 0 30%, rgba(255,255,255,.12) 30% 100%);
    box-shadow:0 3px 0 var(--edge), 0 7px 9px rgba(0,0,0,.14); }
  .cab.freezer .comp::after { content:''; position:absolute; top:7px; right:12px; width:46px; height:7px; border-radius:4px; background:rgba(255,255,255,.85); box-shadow:0 1px 2px rgba(0,0,0,.25); }
  .comp .label { position:absolute; top:3px; left:8px; font-size:10.5px; font-weight:800; text-transform:uppercase; letter-spacing:.05em; background:rgba(255,255,255,.82); color:#333; padding:1px 7px; border-radius:4px; }
  .comp.unsorted { background:repeating-linear-gradient(135deg, rgba(0,0,0,.03) 0 10px, rgba(0,0,0,.07) 10px 20px) !important; }
  .comp.drop-hover { transform:none !important; box-shadow:0 0 0 4px var(--primary-color,#03a9f4) !important; }
  .items { display:flex; flex-wrap:wrap; gap:8px; }
  .it { position:relative; width:76px; display:flex; flex-direction:column; align-items:center; cursor:grab; -webkit-user-select:none; user-select:none;
    -webkit-touch-callout:none; touch-action:pan-y; transition:transform .15s ease, opacity .15s ease; }
  .it .pic { position:relative; width:64px; height:64px; border-radius:12px; background:#fff; display:flex; align-items:center; justify-content:center; font-size:36px;
    box-shadow:0 2px 5px rgba(0,0,0,.15); overflow:hidden; }
  .it .pic img { max-width:90%; max-height:90%; object-fit:contain; pointer-events:none; -webkit-user-drag:none; }
  .it .nm { font-size:11px; line-height:1.15; text-align:center; margin-top:4px; max-height:2.3em; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; color:#222; }
  .it .qty { position:absolute; top:-6px; right:2px; min-width:22px; height:22px; padding:0 5px; box-sizing:border-box; border-radius:11px; background:#37474f; color:#fff;
    font-size:12px; font-weight:800; display:flex; align-items:center; justify-content:center; }
  .it.st-low .pic { box-shadow:0 0 0 3px #ffb300, 0 2px 5px rgba(0,0,0,.15); }
  .it.st-empty .pic { box-shadow:0 0 0 3px #e53935; opacity:.55; filter:grayscale(.6); }
  .it.st-ordered .pic::after { content:'\u{1F6D2}'; position:absolute; bottom:2px; left:2px; font-size:16px; }
  .it.pressed { transform:translateY(-3px) scale(1.05); }
  .it.swiping { transition:none; z-index:3; }
  .it.swiping::before { position:absolute; top:18px; z-index:2; font-size:13px; font-weight:800; color:#fff; padding:3px 7px; border-radius:10px; opacity:.35; }
  .it.swiping.sw-right::before, .it.swiping.sw-left::before { opacity:1; }
  .it.swiping.to-right::before { content:'\u22121'; background:#1e88e5; left:-34px; }
  .it.swiping.to-left::before { content:'\u{1F6D2}'; background:#2e7d32; right:-36px; }
  .it.swiping.sw-right .pic { box-shadow:0 0 0 3px #1e88e5; }
  .it.swiping.sw-left .pic { box-shadow:0 0 0 3px #2e7d32; }
  .it.lifted { opacity:.25; }
  .it.ok .pic { box-shadow:0 0 0 3px #2e9d5b; }
  .it.busy { opacity:.5; }
  .dock { position:absolute; left:0; right:0; bottom:0; height:116px; pointer-events:none; z-index:6;
    background:linear-gradient(to top, var(--floor) 58%, rgba(0,0,0,0)); }
  .bin { pointer-events:auto; position:absolute; left:14px; bottom:14px; width:88px; height:88px; border-radius:50%; border:none; cursor:pointer;
    background:radial-gradient(circle at 35% 30%, #8d6e63, #4e342e); color:#fff; display:flex; flex-direction:column; align-items:center; justify-content:center;
    box-shadow:0 6px 18px rgba(0,0,0,.35); transition:transform .15s ease, box-shadow .15s ease, opacity .15s ease; opacity:.6; }
  .bin .ico { font-size:30px; line-height:1; }
  .bin small { font-size:11px; }
  .box.dragging .bin { opacity:1; transform:scale(1.08); }
  .bin.drop-hover { box-shadow:0 0 0 8px rgba(229,57,53,.5), 0 8px 22px rgba(0,0,0,.35) !important; }
  .dock .cartbtn { pointer-events:auto; }
  .draghint { position:absolute; left:50%; bottom:22px; transform:translateX(-50%); font-size:12px; opacity:.6; text-align:center; width:40%; }
  .box.dragging .draghint { opacity:0; }
  .detail-head { display:flex; gap:12px; align-items:center; margin-bottom:6px; }
  .detail-head .pic { width:64px; height:64px; border-radius:12px; background:#fff; display:flex; align-items:center; justify-content:center; font-size:36px;
    box-shadow:0 2px 5px rgba(0,0,0,.15); flex:0 0 64px; }
  .detail-head .pic img { max-width:90%; max-height:90%; object-fit:contain; }
  .detail-head h3 { margin:0; }
  .sugg { display:flex; flex-direction:column; gap:4px; margin-top:6px; max-height:220px; overflow:auto; }
  .sugg button { display:flex; align-items:center; gap:10px; border:1px solid var(--divider-color, rgba(0,0,0,.12)); background:none; border-radius:10px; padding:6px 8px;
    cursor:pointer; text-align:left; }
  .sugg button.on { border-color:var(--primary-color,#03a9f4); box-shadow:0 0 0 2px var(--primary-color,#03a9f4); }
  .sugg img { width:36px; height:36px; object-fit:contain; }
  .sugg small { opacity:.6; display:block; }
  .two { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  .check { display:flex; gap:8px; align-items:center; margin:12px 0; font-size:14px; }
`, PicnicPantryCard = class extends PicnicBaseCard {
    static defaults() {
      return { title: "", location: "", locations: [], height: "" };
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
    _build() {
      this.shadowRoot.innerHTML = `<style>${BASE_CSS}${CSS2}</style>
      <ha-card><div class="box" id="box">
        <div class="head"><span class="title" id="title"></span>
          <div class="tools"><button class="iconbtn" id="scan" hidden>\u{1F4F7}</button><button class="iconbtn" id="add">\uFF0B</button></div></div>
        <div class="filters" id="filters"></div>
        <div class="body" id="body"></div>
        <div class="dock">
          <button class="bin" id="bin"><span class="ico">\u{1F5D1}\uFE0F</span><small id="binlabel"></small></button>
          <div class="draghint" id="draghint"></div>
          <button class="cartbtn" id="cart"><span class="ico">\u{1F6D2}</span><b class="n">\u2013</b><small class="sum"></small></button>
        </div>
        <div class="toast" id="toast" hidden></div>
        <div class="sheet" id="sheet" hidden></div>
      </div></ha-card>`;
      let $ = (id) => this.shadowRoot.getElementById(id);
      this._box = $("box"), this._room = null, this._lowOnly = !1, $("cart").addEventListener("click", () => this.showCart()), $("add").addEventListener("click", () => this._addSheet()), $("scan").addEventListener("click", () => this._scanSheet()), $("filters").addEventListener("click", (e) => {
        let c = e.target.closest("[data-room]");
        c && (this._room = c.dataset.room || null, this._draw()), e.target.closest("[data-low]") && (this._lowOnly = !this._lowOnly, this._draw());
      }), this._drag = new DragController(this._box, {
        items: ".it",
        item: (el) => (this._state?.pantry || []).find((x) => x.uid === el.dataset.uid),
        visual: (it) => ({ image: it.image, emoji: emojiFor(it.name) }),
        targets: () => [
          { el: $("bin"), id: "bin", margin: 30 },
          { el: $("cart"), id: "cart", margin: 30 },
          ...[...this.shadowRoot.querySelectorAll(".comp")].map((el) => ({ el, id: "comp", loc: el.dataset.loc, comp: el.dataset.comp, margin: 0 }))
        ],
        onTap: (it) => this._detail(it.uid),
        onDrop: (it, el, target) => this._drop(it, el, target),
        onSwipe: (it, el, dir) => this._swipe(it, el, dir)
      });
    }
    _render() {
      if (!this._box || !this._hass) return;
      let $ = (id) => this.shadowRoot.getElementById(id);
      if (this._config.height && (this._box.style.height = this._config.height), $("title").textContent = this._config.title || `\u{1F9CA} ${this.t("pantry")}`, $("binlabel").textContent = this.t("bin"), $("draghint").textContent = this.t("drag_hint"), $("add").title = this.t("add_item"), $("scan").title = this.t("scan_title"), this._missing) {
        $("body").innerHTML = `<div class="notice">${esc(this.t("setup_missing"))}</div>`;
        return;
      }
      this._draw();
    }
    _stateChanged(prev, state) {
      let cart = state.cart || {};
      this.shadowRoot.querySelectorAll(".n").forEach((e) => {
        e.textContent = cart.count ?? "\u2013";
      }), this.shadowRoot.querySelectorAll(".sum").forEach((e) => {
        e.textContent = this.money(cart.total);
      }), this._drag?.active ? this._redrawAfterDrag = !0 : this._draw();
    }
    // ------------------------------------------------------------------ data
    _locations() {
      let st = this._state || {}, known = (st.locations || []).map((l) => ({ ...l }));
      (st.pantry || []).forEach((it) => {
        it.location && !known.some((l) => l.name === it.location) && known.push({ name: it.location, compartments: [] });
      }), known.length || known.push({ name: "", compartments: [] });
      let wanted = [...this._config.locations || [], ...this._config.location ? [this._config.location] : []];
      return wanted.length ? known.filter((l) => wanted.includes(l.name)) : known;
    }
    _kind(loc) {
      return RE_FREEZER.test(loc.name) ? "freezer" : RE_FRIDGE.test(loc.name) || loc.compartments.some((c) => RE_DOOR.test(c) || RE_FRIDGE_PART.test(c)) ? "fridge" : "shelf";
    }
    // ------------------------------------------------------------------ drawing
    _draw() {
      if (!this._box || !this._hass || !this._state) return;
      this._redrawAfterDrag = !1;
      let $ = (id) => this.shadowRoot.getElementById(id), st = this._state;
      $("scan").hidden = !st.can_scan;
      let locations = this._locations(), items = st.pantry || [], shownNames = new Set(locations.map((l) => l.name)), lowCount = items.filter((i) => LOW.has(i.status) && shownNames.has(i.location || (st.locations || [])[0]?.name)).length;
      this._room && !locations.some((l) => l.name === this._room) && (this._room = null);
      let rooms = locations.length > 1 ? [
        `<button class="chip${this._room ? "" : " on"}" data-room="">${esc(this.t("all"))}</button>`,
        ...locations.map((l) => `<button class="chip${this._room === l.name ? " on" : ""}" data-room="${esc(l.name)}">${esc(l.name)}</button>`)
      ] : [];
      lowCount && rooms.push(`<button class="chip alert${this._lowOnly ? " on" : ""}" data-low="1">\u26A0 ${esc(this.t("low_n", { n: lowCount }))}</button>`), $("filters").innerHTML = rooms.join("");
      let shown = locations.filter((l) => !this._room || l.name === this._room), visible = (it) => !this._lowOnly || LOW.has(it.status), html = shown.map((loc) => {
        let here = items.filter((i) => (i.location || "") === loc.name || !i.location && loc.name === (st.locations || [])[0]?.name), known = new Set(loc.compartments), comp = (name, unsorted = !1) => {
          let list = here.filter((i) => unsorted ? !known.has(i.compartment || "") : i.compartment === name).filter(visible);
          return unsorted && !list.length ? "" : `<div class="comp${unsorted ? " unsorted" : ""}" data-loc="${esc(loc.name)}" data-comp="${esc(unsorted ? "" : name)}">
          <span class="label">${esc(unsorted ? this.t("unsorted") : name)}</span><div class="items">${list.map((i) => this._itemHtml(i)).join("")}</div></div>`;
        }, doors = loc.compartments.filter((c) => RE_DOOR.test(c)), main = [...loc.compartments.filter((c) => !RE_DOOR.test(c)).map((c) => comp(c)), comp("", !0)].join("") || comp("", !0) || `<div class="comp unsorted" data-loc="${esc(loc.name)}" data-comp=""><span class="label">${esc(this.t("unsorted"))}</span><div class="empty">${esc(this.t("pantry_empty"))}</div></div>`;
        return `<div class="cab ${this._kind(loc)}" data-name="${esc(loc.name || this.t("pantry"))}"><div class="inside">
        <div class="main">${main}</div>${doors.length ? `<div class="doorcol">${doors.map((c) => comp(c)).join("")}</div>` : ""}</div></div>`;
      }).join(""), top = $("body").scrollTop;
      $("body").innerHTML = `<div class="rooms">${html}</div>`, $("body").scrollTop = top;
    }
    _itemHtml(i) {
      let pic = i.image ? `<img src="${esc(this._img(i.image))}" alt="" loading="lazy" draggable="false">` : esc(emojiFor(i.name));
      return `<div class="it st-${esc(i.status || "ok")}" data-uid="${esc(i.uid)}" title="${esc(i.name)}">
      <div class="pic">${pic}</div>${(i.qty ?? 1) !== 1 ? `<span class="qty">${esc(i.qty)}</span>` : ""}<div class="nm">${esc(i.name)}</div></div>`;
    }
    _img(src) {
      return src.startsWith("media:") ? signedPath(this._hass, src.slice(6), () => this._draw()) : src;
    }
    // ------------------------------------------------------------------ actions
    async _drop(item, el, target) {
      let $ = (id) => this.shadowRoot.getElementById(id);
      if (target.id === "bin") {
        el.classList.add("busy");
        let res = await this.run(this._hub.call("pantry/remove", { uid: item.uid })).catch(() => null);
        res && this.toast(this.t("removed", { name: item.name }), { action: () => this._hub.call("pantry/restore", { item: res.item }), actionLabel: this.t("undo") });
      } else target.id === "cart" ? (el.classList.add("busy"), await this.run(this._hub.call("pantry/reorder", { uid: item.uid }), this.t("added", { name: item.name })).catch(() => {
      }), $("cart").classList.remove("bounce"), $("cart").offsetWidth, $("cart").classList.add("bounce")) : target.id === "comp" && (target.loc !== (item.location || "") || target.comp !== (item.compartment || "")) && (el.classList.add("busy"), await this.run(
        this._hub.call("pantry/update", { uid: item.uid, location: target.loc || null, compartment: target.comp || null }),
        this.t("moved", { name: item.name, place: [target.loc, target.comp].filter(Boolean).join(" \xB7 ") || this.t("unsorted") })
      ).catch(() => {
      }));
      this._redrawAfterDrag && this._draw();
    }
    /** Swipe right = one less (0 → empty), swipe left = empty and into the cart. Both can be undone. */
    async _swipe(item, el, dir) {
      let before = { uid: item.uid, qty: item.qty ?? 1, status: item.status || "ok" }, undo = () => this._hub.call("pantry/update", before);
      el.classList.add("busy");
      try {
        if (dir === "right") {
          let qty = Math.max(0, before.qty - 1);
          await this.run(this._hub.call("pantry/update", { uid: item.uid, qty, ...qty === 0 ? { status: "empty" } : {} })), this.toast(
            qty ? this.t("one_less", { name: item.name, n: qty }) : this.t("used_up", { name: item.name }),
            { action: undo, actionLabel: this.t("undo") }
          );
        } else
          await this.run(this._hub.call("pantry/update", { uid: item.uid, qty: 0, status: "empty" })), await this.run(this._hub.call("pantry/reorder", { uid: item.uid })), this.toast(this.t("added", { name: item.name }), { action: undo, actionLabel: this.t("undo") });
      } catch {
      }
      el.classList.remove("busy");
    }
    _placeFields(selLoc, selComp) {
      let locations = this._state?.locations || [], comps = (locations.find((l) => l.name === selLoc) || { compartments: [] }).compartments;
      return `<div class="two">
      <label class="field">${esc(this.t("place"))}<select id="f-loc">${locations.map((l) => `<option${l.name === selLoc ? " selected" : ""}>${esc(l.name)}</option>`).join("")}</select></label>
      <label class="field">${esc(this.t("compartment"))}<select id="f-comp"><option value="">\u2013</option>${comps.map((c) => `<option${c === selComp ? " selected" : ""}>${esc(c)}</option>`).join("")}</select></label></div>`;
    }
    _wirePlace(root) {
      let loc = root.querySelector("#f-loc"), comp = root.querySelector("#f-comp");
      return loc.addEventListener("change", () => {
        let l = (this._state?.locations || []).find((x) => x.name === loc.value) || { compartments: [] };
        comp.innerHTML = `<option value="">\u2013</option>${l.compartments.map((c) => `<option>${esc(c)}</option>`).join("")}`;
      }), () => ({ location: loc.value || null, compartment: comp.value || null });
    }
    _detail(uid) {
      let item = (this._state?.pantry || []).find((x) => x.uid === uid);
      if (!item) return;
      let pic = item.image ? `<img src="${esc(this._img(item.image))}" alt="">` : esc(emojiFor(item.name)), status = ["ok", "low", "empty", "ordered"];
      this.sheet(`<div class="detail-head"><div class="pic">${pic}</div><h3>${esc(item.name)}</h3></div>
      <div class="field">${esc(this.t("qty"))}<div class="stepper"><button data-q="-1">\u2212</button><b id="d-qty">${esc(item.qty ?? 1)}</b><button data-q="1">+</button></div></div>
      <div class="chips">${status.map((s) => `<button class="chip${(item.status || "ok") === s ? " on" : ""}" data-s="${s}">${esc(this.t(`status_${s}`))}</button>`).join("")}</div>
      ${this._placeFields(item.location, item.compartment)}
      <div class="row"><button class="btn primary" id="d-save">${esc(this.t("save"))}</button>
        <button class="btn" id="d-order">\u{1F6D2} ${esc(this.t("reorder"))}</button><button class="btn danger" id="d-del">\u{1F5D1}\uFE0F ${esc(this.t("remove"))}</button></div>`, (root) => {
        let qty = item.qty ?? 1, st = item.status || "ok", place = this._wirePlace(root);
        root.addEventListener("click", async (e) => {
          let q = e.target.closest("[data-q]"), s = e.target.closest("[data-s]");
          if (q && (qty = Math.max(0, qty + Number(q.dataset.q)), root.querySelector("#d-qty").textContent = qty, qty === 0 && (st = "empty")), s && (st = s.dataset.s, root.querySelectorAll("[data-s]").forEach((b) => b.classList.toggle("on", b === s))), e.target.closest("#d-save") && (await this.run(this._hub.call("pantry/update", { uid, qty, status: st, ...place() })).catch(() => {
          }), this.closeSheet()), e.target.closest("#d-order") && (this.closeSheet(), await this.run(this._hub.call("pantry/reorder", { uid }), this.t("added", { name: item.name })).catch(() => {
          })), e.target.closest("#d-del")) {
            this.closeSheet();
            let res = await this.run(this._hub.call("pantry/remove", { uid })).catch(() => null);
            res && this.toast(this.t("removed", { name: item.name }), { action: () => this._hub.call("pantry/restore", { item: res.item }), actionLabel: this.t("undo") });
          }
        });
      });
    }
    _addSheet() {
      let locations = this._state?.locations || [], loc = this._room || this._locations()[0]?.name || locations[0]?.name || "";
      this.sheet(`<h3>${esc(this.t("add_title"))}</h3>
      <label class="field">${esc(this.t("name"))}<input id="a-name" autocomplete="off" enterkeyhint="search"></label>
      <div class="sugg" id="a-sugg"></div>
      ${this._placeFields(loc, "")}
      <div class="field">${esc(this.t("qty"))}<div class="stepper"><button data-q="-1">\u2212</button><b id="a-qty">1</b><button data-q="1">+</button></div></div>
      <div class="row"><button class="btn primary" id="a-save">${esc(this.t("save"))}</button></div>`, (root) => {
        let input = root.querySelector("#a-name"), sugg = root.querySelector("#a-sugg"), qty = 1, picked = null, timer = null, products = [], place = this._wirePlace(root);
        setTimeout(() => input.focus(), 50), input.addEventListener("input", () => {
          picked = null, clearTimeout(timer);
          let term = input.value.trim();
          if (term.length < 3) {
            sugg.innerHTML = "";
            return;
          }
          timer = setTimeout(async () => {
            products = await this._hub.search(term, 6).catch(() => []), input.value.trim() === term && (sugg.innerHTML = products.map((p, i) => `<button data-p="${i}">${p.image ? `<img src="${esc(p.image)}" alt="">` : "\u{1F6CD}\uFE0F"}<span>${esc(p.name)}<small>${esc(p.unit || "")} ${esc(this.money(p.price))}</small></span></button>`).join(""));
          }, 450);
        }), root.addEventListener("click", async (e) => {
          let p = e.target.closest("[data-p]"), q = e.target.closest("[data-q]");
          if (p && (picked = products[+p.dataset.p], sugg.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === p))), q && (qty = Math.max(1, qty + Number(q.dataset.q)), root.querySelector("#a-qty").textContent = qty), e.target.closest("#a-save")) {
            let name = input.value.trim();
            if (!name && !picked) {
              input.focus();
              return;
            }
            let values = picked ? { name: picked.name, product_id: picked.id, image: picked.image } : { name };
            await this.run(this._hub.call("pantry/add", { ...values, qty, ...place() })).catch(() => {
            }), this.closeSheet();
          }
        }), input.addEventListener("keydown", (e) => {
          e.key === "Enter" && root.querySelector("#a-save").click();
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
        root.querySelector("#s-file").addEventListener("change", async (e) => {
          let file = e.target.files && e.target.files[0];
          if (!file) return;
          let where = place(), replace = root.querySelector("#s-replace").checked;
          this.closeSheet(), this.toast(this.t("scanning"));
          try {
            let resp = await this._hass.fetchWithAuth("/api/picnic_market/photo", { method: "POST", body: await shrinkPhoto(file) });
            if (!resp.ok) throw new Error((await resp.json().catch(() => ({}))).message || resp.statusText);
            let photo = await resp.json(), result = await this._hass.callWS({
              type: "call_service",
              domain: "picnic_market",
              service: "pantry_scan",
              return_response: !0,
              service_data: {
                photo: { media_content_id: photo.media_content_id, media_content_type: photo.media_content_type },
                replace,
                ...where.location ? { location: where.location } : {},
                ...where.compartment ? { compartment: where.compartment } : {}
              }
            });
            this.toast(this.t("scan_done", { n: (result?.response?.found || []).length }));
          } catch (err) {
            this.toast(this.t("failed", { error: err?.message || err }), { error: !0 });
          }
        });
      });
    }
  };

  // frontend/src/search-card.js
  var CSS3 = `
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
      this.shadowRoot.innerHTML = `<style>${BASE_CSS}${CSS3}</style>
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
      this._box = $("box"), this._tab = null, this._results = null, $("form").addEventListener("submit", (e) => {
        e.preventDefault(), this._search($("q").value.trim()), $("q").blur();
      }), $("q").addEventListener("search", () => {
        $("q").value || (this._results = null, this._term = "", this._draw());
      }), $("cart").addEventListener("click", () => this.showCart()), $("tabs").addEventListener("click", (e) => {
        let b = e.target.closest("[data-tab]");
        b && (this._tab = b.dataset.tab, this._draw());
      }), $("body").addEventListener("click", (e) => {
        let x = e.target.closest("[data-hide]");
        x && (e.stopPropagation(), this._hide(this._list()[+x.dataset.hide]));
      }), this._drag = new DragController(this._box, {
        items: ".p",
        item: (el) => this._list()[+el.dataset.i],
        visual: (p) => ({ image: p.image }),
        targets: () => [{ el: $("cart"), id: "cart", margin: 36 }],
        onTap: (p, el) => {
          flyTo(this._box, el, $("cart"), p.image), this.addToCart(p, el).catch(() => {
          });
        },
        onDrop: (p, el) => this.addToCart(p, el).catch(() => {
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
      if (this.shadowRoot.querySelectorAll(".n").forEach((e) => {
        e.textContent = cart.count ?? "\u2013";
      }), this.shadowRoot.querySelectorAll(".sum").forEach((e) => {
        e.textContent = this.money(cart.total);
      }), prev && prev.cart?.count !== cart.count) {
        let c = this.shadowRoot.getElementById("cart");
        c.classList.remove("bounce"), c.offsetWidth, c.classList.add("bounce");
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
    async _hide(p) {
      if (!p) return;
      let id = p.id;
      await this.run(this._hub.call("exclude", { product_id: id, excluded: !0 })).catch(() => {
      }), this.toast(this.t("hidden", { name: p.name }), {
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
        html = `<div class="grid">${list.map((p, i) => tileHtml({ p, i, list: this._tab, money: money2, removable, staple: staples.has(p.id), hideLabel: this.t("hide") })).join("")}</div>`;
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
    window.customCards.some((c) => c.type === type) || window.customCards.push({ type, name, description, preview: !0, documentationURL: "https://github.com/Flakigel/ha-picnic-market" });
  });
  console.info(
    `%c PICNIC MARKET %c ${VERSION} %c ${COPYRIGHT} \xB7 ${ORIGIN}`,
    "background:#2e7d32;color:#fff;border-radius:3px 0 0 3px;padding:2px 4px",
    "background:#444;color:#fff;border-radius:0 3px 3px 0;padding:2px 4px",
    "color:inherit"
  );
})();
