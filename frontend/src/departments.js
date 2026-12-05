// Departments of the market. Each shelf searches Picnic with terms in the language of the
// Picnic country (de / nl / fr); labels follow the interface language. `re` maps staples
// and offers to a department.
const S = (en, de, terms) => ({ label: { en, de }, terms });

export const DEPARTMENTS = {
  fruit: { label: { en: 'Fruit', de: 'Obst' }, emoji: '🍎', kind: 'fresh',
    re: /(apfel|äpfel|appel|pomme|apple|banane|banaan|banana|birne|peer|poire|orange|sinaasappel|mandarine|clementine|zitrone|citroen|citron|lemon|limette|kiwi|traube|druif|raisin|grape|beere|bes|baie|berr|mango|ananas|melone|meloen|pfirsich|perzik|pêche|nektarine|pflaume|pruim|granatapfel|obst|fruit)/i,
    shelves: [
      S('Apples & pears', 'Äpfel & Birnen', { de: ['Äpfel', 'Birnen'], nl: ['Appels', 'Peren'], fr: ['Pommes', 'Poires'] }),
      S('Bananas & exotics', 'Bananen & Exoten', { de: ['Bananen', 'Mango', 'Ananas', 'Kiwi'], nl: ['Bananen', 'Mango', 'Ananas', 'Kiwi'], fr: ['Bananes', 'Mangue', 'Ananas', 'Kiwi'] }),
      S('Berries & grapes', 'Beeren & Trauben', { de: ['Weintrauben', 'Heidelbeeren', 'Himbeeren'], nl: ['Druiven', 'Blauwe bessen', 'Frambozen'], fr: ['Raisin', 'Myrtilles', 'Framboises'] }),
      S('Citrus fruit', 'Zitrusfrüchte', { de: ['Orangen', 'Mandarinen', 'Zitronen'], nl: ['Sinaasappels', 'Mandarijnen', 'Citroenen'], fr: ['Oranges', 'Clémentines', 'Citrons'] }),
    ] },
  veg: { label: { en: 'Vegetables & salad', de: 'Gemüse & Salat' }, emoji: '🥦', kind: 'fresh',
    re: /(tomate|tomaat|tomato|gurke|komkommer|concombre|cucumber|paprika|poivron|pepper|salat|sla|salade|zwiebel|ui\b|oignon|onion|kartoffel|aardappel|pomme de terre|potato|karotte|möhre|wortel|carotte|carrot|knoblauch|knoflook|ail\b|garlic|brokkoli|broccoli|brocoli|blumenkohl|bloemkool|chou|zucchini|courgette|aubergine|champignon|pilz|mushroom|lauch|prei|poireau|kohl|kool|spinat|spinazie|épinard|avocado|avocat|ingwer|gember|gingembre|petersilie|basilikum|schnittlauch|kräuter|kruiden|herbes|radieschen|sellerie|kürbis|pompoen|potiron|rucola|gemüse|groente|légume|vegetable)/i,
    shelves: [
      S('Salad, cucumbers & tomatoes', 'Salat, Gurken & Tomaten', { de: ['Salat', 'Gurke', 'Tomaten'], nl: ['Sla', 'Komkommer', 'Tomaten'], fr: ['Salade', 'Concombre', 'Tomates'] }),
      S('Peppers & more', 'Paprika & Co.', { de: ['Paprika', 'Zucchini', 'Avocado'], nl: ['Paprika', 'Courgette', 'Avocado'], fr: ['Poivron', 'Courgette', 'Avocat'] }),
      S('Potatoes, onions & carrots', 'Kartoffeln, Zwiebeln & Möhren', { de: ['Kartoffeln', 'Zwiebeln', 'Karotten', 'Knoblauch'], nl: ['Aardappelen', 'Uien', 'Wortels', 'Knoflook'], fr: ['Pommes de terre', 'Oignons', 'Carottes', 'Ail'] }),
      S('Cabbage, broccoli & mushrooms', 'Kohl, Brokkoli & Pilze', { de: ['Brokkoli', 'Blumenkohl', 'Champignons'], nl: ['Broccoli', 'Bloemkool', 'Champignons'], fr: ['Brocoli', 'Chou-fleur', 'Champignons'] }),
      S('Fresh herbs', 'Frische Kräuter', { de: ['Petersilie', 'Basilikum', 'Schnittlauch'], nl: ['Peterselie', 'Basilicum', 'Bieslook'], fr: ['Persil', 'Basilic', 'Ciboulette'] }),
    ] },
  bread: { label: { en: 'Bread & bakery', de: 'Brot & Backwaren' }, emoji: '🥖', kind: 'bakery',
    re: /(brot|brood|pain\b|bread|brötchen|broodje|toast|croissant|baguette|kuchen|cake|gâteau|wrap|tortilla|zwieback|beschuit|knäcke|cracker|laugen|bagel|muffin)/i,
    shelves: [
      S('Bread', 'Brot', { de: ['Brot', 'Vollkornbrot'], nl: ['Brood', 'Volkorenbrood'], fr: ['Pain', 'Pain complet'] }),
      S('Rolls & croissants', 'Brötchen & Croissants', { de: ['Brötchen', 'Croissant', 'Laugenbrezel'], nl: ['Broodjes', 'Croissant', 'Pistolets'], fr: ['Petits pains', 'Croissant', 'Baguette'] }),
      S('Toast, wraps & crispbread', 'Toast, Wraps & Knäcke', { de: ['Toast', 'Wraps', 'Knäckebrot'], nl: ['Tosti brood', 'Wraps', 'Crackers'], fr: ['Pain de mie', 'Wraps', 'Biscottes'] }),
      S('Cake & pastries', 'Kuchen & Gebäck', { de: ['Kuchen', 'Muffins'], nl: ['Cake', 'Muffins'], fr: ['Gâteau', 'Muffins'] }),
    ] },
  dairy: { label: { en: 'Milk, yoghurt & eggs', de: 'Milch, Joghurt & Eier' }, emoji: '🥛', kind: 'cool',
    re: /(milch|melk|lait|milk|joghurt|yoghurt|yaourt|yogurt|quark|kwark|butter|boter|beurre|sahne|room|crème|cream|eier|eieren|oeufs|eggs|skyr|kefir|pudding|vla|schmand|margarine|haferdrink|haverdrank)/i,
    shelves: [
      S('Milk & drinks', 'Milch & Drinks', { de: ['Milch', 'Hafermilch'], nl: ['Melk', 'Havermelk'], fr: ['Lait', "Boisson à l'avoine"] }),
      S('Yoghurt & quark', 'Joghurt & Quark', { de: ['Joghurt', 'Quark', 'Skyr'], nl: ['Yoghurt', 'Kwark', 'Skyr'], fr: ['Yaourt', 'Fromage blanc', 'Skyr'] }),
      S('Butter, cream & eggs', 'Butter, Sahne & Eier', { de: ['Butter', 'Sahne', 'Eier'], nl: ['Boter', 'Slagroom', 'Eieren'], fr: ['Beurre', 'Crème', 'Oeufs'] }),
      S('Desserts', 'Pudding & Desserts', { de: ['Pudding', 'Milchreis'], nl: ['Vla', 'Pudding'], fr: ['Crème dessert', 'Riz au lait'] }),
    ] },
  cheese: { label: { en: 'Cheese', de: 'Käse' }, emoji: '🧀', kind: 'cool',
    re: /(käse|kaas|fromage|cheese|gouda|mozzarella|feta|parmesan|parmezaan|emmentaler|camembert|brie|cheddar|halloumi|grana padano|ricotta|mascarpone)/i,
    shelves: [
      S('Slices & blocks', 'Scheiben & Stücke', { de: ['Gouda', 'Käse Scheiben', 'Emmentaler'], nl: ['Goudse kaas', 'Plakken kaas', 'Jong belegen'], fr: ['Emmental', 'Fromage en tranches', 'Comté'] }),
      S('Cream cheese & mozzarella', 'Frischkäse & Mozzarella', { de: ['Frischkäse', 'Mozzarella', 'Feta'], nl: ['Roomkaas', 'Mozzarella', 'Feta'], fr: ['Fromage frais', 'Mozzarella', 'Feta'] }),
      S('Grated & parmesan', 'Reibekäse & Parmesan', { de: ['Reibekäse', 'Parmesan'], nl: ['Geraspte kaas', 'Parmezaan'], fr: ['Fromage râpé', 'Parmesan'] }),
    ] },
  meat: { label: { en: 'Meat & cold cuts', de: 'Fleisch & Wurst' }, emoji: '🥩', kind: 'cool',
    re: /(wurst|worst|saucisse|sausage|salami|schinken|ham\b|jambon|hack|gehakt|haché|mince|hähnchen|kip\b|poulet|chicken|huhn|pute|kalkoen|dinde|turkey|rind|rund|boeuf|beef|schwein|varken|porc|pork|fleisch|vlees|viande|meat|steak|schnitzel|würstchen|bacon|speck|spek|lardons|mett|frikadelle|aufschnitt|beleg)/i,
    shelves: [
      S('Cold cuts', 'Aufschnitt', { de: ['Salami', 'Schinken', 'Aufschnitt'], nl: ['Salami', 'Ham', 'Vleeswaren'], fr: ['Salami', 'Jambon', 'Charcuterie'] }),
      S('Sausages', 'Würstchen', { de: ['Wiener Würstchen', 'Bratwurst'], nl: ['Knakworst', 'Braadworst'], fr: ['Saucisses', 'Merguez'] }),
      S('Fresh meat', 'Frisches Fleisch', { de: ['Hackfleisch', 'Hähnchenbrust', 'Schnitzel'], nl: ['Gehakt', 'Kipfilet', 'Schnitzel'], fr: ['Viande hachée', 'Blanc de poulet', 'Escalope'] }),
    ] },
  fish: { label: { en: 'Fish & deli', de: 'Fisch & Feinkost' }, emoji: '🐟', kind: 'cool',
    re: /(lachs|zalm|saumon|salmon|fisch|vis\b|poisson|fish|hering|haring|garnele|garnalen|crevette|shrimp|hummus|houmous|antipasti|oliven|olijven|olives|feinkost|surimi)/i,
    shelves: [
      S('Fish', 'Fisch', { de: ['Lachs', 'Räucherlachs', 'Hering'], nl: ['Zalm', 'Gerookte zalm', 'Haring'], fr: ['Saumon', 'Saumon fumé', 'Hareng'] }),
      S('Deli & spreads', 'Feinkost & Aufstriche', { de: ['Hummus', 'Oliven', 'Antipasti'], nl: ['Hummus', 'Olijven', 'Tapas'], fr: ['Houmous', 'Olives', 'Tapenade'] }),
    ] },
  frozen: { label: { en: 'Frozen', de: 'Tiefkühl' }, emoji: '🧊', kind: 'frozen',
    re: /(tiefkühl|diepvries|surgelé|frozen|\btk\b|pizza|pommes frites|patat|frites|\beis\b|ijs\b|glace|ice cream|eiscreme|fischstäbchen|vissticks|kroketten|rahmspinat)/i,
    shelves: [
      S('Pizza & snacks', 'Pizza & Snacks', { de: ['Tiefkühlpizza', 'Pizza'], nl: ['Diepvriespizza', 'Pizza'], fr: ['Pizza surgelée', 'Pizza'] }),
      S('Fries & sides', 'Pommes & Beilagen', { de: ['Pommes', 'Kroketten'], nl: ['Friet', 'Kroketten'], fr: ['Frites surgelées', 'Croquettes'] }),
      S('Vegetables & fish', 'Gemüse & Fisch', { de: ['Tiefkühlgemüse', 'Fischstäbchen', 'Rahmspinat'], nl: ['Diepvriesgroente', 'Vissticks', 'Spinazie diepvries'], fr: ['Légumes surgelés', 'Poisson pané', 'Épinards surgelés'] }),
      S('Ice cream', 'Eis', { de: ['Eiscreme', 'Eis am Stiel'], nl: ['Roomijs', 'IJsjes'], fr: ['Glace', 'Bâtonnets glacés'] }),
    ] },
  pasta: { label: { en: 'Pasta, rice & sauces', de: 'Nudeln, Reis & Soßen' }, emoji: '🍝', kind: 'shelf',
    re: /(nudel|spaghetti|penne|fusilli|farfalle|tortellini|lasagne|pasta|pâtes|reis|rijst|riz|rice|couscous|bulgur|quinoa|soße|saus|sauce|pesto)/i,
    shelves: [
      S('Pasta', 'Nudeln', { de: ['Spaghetti', 'Penne', 'Fusilli'], nl: ['Spaghetti', 'Penne', 'Fusilli'], fr: ['Spaghetti', 'Penne', 'Fusilli'] }),
      S('Rice & grains', 'Reis & Getreide', { de: ['Reis', 'Basmati Reis', 'Couscous'], nl: ['Rijst', 'Basmati rijst', 'Couscous'], fr: ['Riz', 'Riz basmati', 'Couscous'] }),
      S('Sauces & pesto', 'Soßen & Pesto', { de: ['Tomatensoße', 'Pesto', 'Bolognese Sauce'], nl: ['Pastasaus', 'Pesto', 'Bolognesesaus'], fr: ['Sauce tomate', 'Pesto', 'Sauce bolognaise'] }),
    ] },
  cans: { label: { en: 'Tins & soups', de: 'Konserven & Suppen' }, emoji: '🥫', kind: 'shelf',
    re: /(suppe|soep|soupe|soup|eintopf|konserve|blik|conserve|\bdose\b|\bmais\b|bohnen|bonen|haricot|beans|linsen|linzen|lentilles|kichererbsen|kikkererwten|pois chiches|thunfisch|tonijn|thon|tuna|ravioli|brühe|bouillon|passierte|passata|tomatenmark|tomatenpuree|sauerkraut|gewürzgurken|augurken)/i,
    shelves: [
      S('Soups & stews', 'Suppen & Eintöpfe', { de: ['Suppe', 'Eintopf', 'Gemüsebrühe'], nl: ['Soep', 'Stoofpot', 'Bouillon'], fr: ['Soupe', 'Plat cuisiné', 'Bouillon'] }),
      S('Vegetables & pulses', 'Gemüse & Hülsenfrüchte', { de: ['Mais Dose', 'Kidneybohnen', 'Kichererbsen'], nl: ['Mais blik', 'Kidneybonen', 'Kikkererwten'], fr: ['Maïs', 'Haricots rouges', 'Pois chiches'] }),
      S('Tinned tomatoes', 'Tomaten aus der Dose', { de: ['Passierte Tomaten', 'Gehackte Tomaten', 'Tomatenmark'], nl: ['Passata', 'Tomatenblokjes', 'Tomatenpuree'], fr: ['Coulis de tomates', 'Tomates concassées', 'Concentré de tomates'] }),
      S('Fish & ready meals', 'Fisch & Fertiges', { de: ['Thunfisch', 'Ravioli'], nl: ['Tonijn', 'Ravioli'], fr: ['Thon', 'Raviolis'] }),
    ] },
  breakfast: { label: { en: 'Breakfast & coffee', de: 'Frühstück & Kaffee' }, emoji: '🥣', kind: 'shelf',
    re: /(müsli|muesli|cornflakes|haferflocken|havermout|flocons d'avoine|nutella|marmelade|konfitüre|jam\b|confiture|honig|honing|miel|honey|kaffee|koffie|café|coffee|espresso|\btee\b|thee|thé|tea\b|kakao|cacao|aufstrich|erdnussbutter|pindakaas|granola|cerealien|hagelslag)/i,
    shelves: [
      S('Cereals & oats', 'Müsli & Flocken', { de: ['Müsli', 'Cornflakes', 'Haferflocken'], nl: ['Muesli', 'Cornflakes', 'Havermout'], fr: ['Muesli', 'Corn flakes', "Flocons d'avoine"] }),
      S('Sweet spreads', 'Süße Aufstriche', { de: ['Nutella', 'Marmelade', 'Honig'], nl: ['Hagelslag', 'Jam', 'Pindakaas'], fr: ['Pâte à tartiner', 'Confiture', 'Miel'] }),
      S('Coffee & tea', 'Kaffee & Tee', { de: ['Kaffee', 'Kaffeebohnen', 'Tee'], nl: ['Koffie', 'Koffiebonen', 'Thee'], fr: ['Café', 'Café en grains', 'Thé'] }),
    ] },
  baking: { label: { en: 'Baking, oil & spices', de: 'Backen, Öl & Würzen' }, emoji: '🧂', kind: 'shelf',
    re: /(mehl|meel|farine|flour|zucker|suiker|sucre|sugar|\böl\b|olie|huile|oil\b|essig|azijn|vinaigre|vinegar|salz|zout|\bsel\b|salt\b|pfeffer|peper|poivre|gewürz|kruiden|épice|paprikapulver|hefe|gist|levure|backpulver|bakpoeder|vanille|senf|mosterd|moutarde|mustard|ketchup|mayo)/i,
    shelves: [
      S('Baking', 'Backzutaten', { de: ['Mehl', 'Zucker', 'Backpulver'], nl: ['Bloem', 'Suiker', 'Bakpoeder'], fr: ['Farine', 'Sucre', 'Levure chimique'] }),
      S('Oil & vinegar', 'Öl & Essig', { de: ['Olivenöl', 'Sonnenblumenöl', 'Essig'], nl: ['Olijfolie', 'Zonnebloemolie', 'Azijn'], fr: ["Huile d'olive", 'Huile de tournesol', 'Vinaigre'] }),
      S('Spices', 'Gewürze', { de: ['Salz', 'Pfeffer', 'Paprikapulver'], nl: ['Zout', 'Peper', 'Paprikapoeder'], fr: ['Sel', 'Poivre', 'Paprika'] }),
      S('Ketchup, mustard & mayo', 'Ketchup, Senf & Mayo', { de: ['Ketchup', 'Senf', 'Mayonnaise'], nl: ['Ketchup', 'Mosterd', 'Mayonaise'], fr: ['Ketchup', 'Moutarde', 'Mayonnaise'] }),
    ] },
  sweets: { label: { en: 'Sweets & snacks', de: 'Süßes & Salziges' }, emoji: '🍫', kind: 'shelf',
    re: /(schoko|chocola|chocolat|keks|koek|biscuit|cookie|gummi|snoep|bonbon|chips|nüsse|noten|noix|nuts|nuss|riegel|reep|haribo|snack|popcorn|salzstangen|praline|lakritz|drop\b|waffel|wafel|gaufre|kaugummi)/i,
    shelves: [
      S('Chocolate', 'Schokolade', { de: ['Schokolade', 'Schokoriegel'], nl: ['Chocolade', 'Chocoladerepen'], fr: ['Chocolat', 'Barres chocolatées'] }),
      S('Biscuits', 'Kekse & Gebäck', { de: ['Kekse', 'Butterkekse'], nl: ['Koekjes', 'Stroopwafels'], fr: ['Biscuits', 'Petit beurre'] }),
      S('Gummies & sweets', 'Fruchtgummi & Bonbons', { de: ['Gummibärchen', 'Bonbons'], nl: ['Snoep', 'Drop'], fr: ['Bonbons', 'Oursons'] }),
      S('Crisps & nuts', 'Chips & Nüsse', { de: ['Chips', 'Erdnüsse', 'Salzstangen'], nl: ['Chips', 'Pinda\'s', 'Zoutjes'], fr: ['Chips', 'Cacahuètes', 'Bretzels'] }),
    ] },
  drinks: { label: { en: 'Drinks', de: 'Getränke' }, emoji: '🥤', kind: 'drinks',
    re: /(wasser|water|eau\b|saft|sap\b|jus\b|juice|cola|limo|limonade|bier|bière|beer|wein|wijn|vin\b|wine|sprudel|spa\b|schorle|eistee|ice tea|smoothie|sekt|energy|spezi|mineral)/i,
    shelves: [
      S('Water', 'Wasser', { de: ['Mineralwasser', 'Wasser still'], nl: ['Mineraalwater', 'Spa blauw'], fr: ['Eau minérale', 'Eau gazeuse'] }),
      S('Juice', 'Saft & Schorle', { de: ['Apfelsaft', 'Orangensaft', 'Apfelschorle'], nl: ['Appelsap', 'Sinaasappelsap', 'Smoothie'], fr: ['Jus de pomme', "Jus d'orange", 'Smoothie'] }),
      S('Soft drinks', 'Softdrinks', { de: ['Cola', 'Limonade', 'Eistee'], nl: ['Cola', 'Frisdrank', 'Ice tea'], fr: ['Cola', 'Limonade', 'Thé glacé'] }),
      S('Beer & wine', 'Bier & Wein', { de: ['Bier', 'Weißwein', 'Rotwein'], nl: ['Bier', 'Witte wijn', 'Rode wijn'], fr: ['Bière', 'Vin blanc', 'Vin rouge'] }),
    ] },
  household: { label: { en: 'Household & care', de: 'Drogerie & Haushalt' }, emoji: '🧴', kind: 'shelf',
    re: /(toilettenpapier|toiletpapier|papier toilette|klopapier|küchenrolle|keukenrol|essuie-tout|spülmittel|afwasmiddel|liquide vaisselle|spülmaschine|vaatwas|lave-vaisselle|waschmittel|wasmiddel|lessive|weichspüler|wasverzachter|duschgel|douchegel|gel douche|shampoo|shampooing|zahnpasta|tandpasta|dentifrice|zahnbürste|seife|zeep|savon|\bdeo|taschentücher|zakdoek|mouchoir|müllbeutel|vuilniszak|sac poubelle|reiniger|schoonmaak|nettoyant|schwamm|spons|éponge|alufolie|aluminiumfolie|backpapier|bakpapier|windel|luier|couche|feuchttücher|billendoek)/i,
    shelves: [
      S('Paper', 'Papier', { de: ['Toilettenpapier', 'Küchenrolle', 'Taschentücher'], nl: ['Toiletpapier', 'Keukenrol', 'Zakdoekjes'], fr: ['Papier toilette', 'Essuie-tout', 'Mouchoirs'] }),
      S('Dishes & laundry', 'Spülen & Waschen', { de: ['Spülmittel', 'Spülmaschinentabs', 'Waschmittel'], nl: ['Afwasmiddel', 'Vaatwastabletten', 'Wasmiddel'], fr: ['Liquide vaisselle', 'Tablettes lave-vaisselle', 'Lessive'] }),
      S('Personal care', 'Körperpflege', { de: ['Duschgel', 'Shampoo', 'Zahnpasta'], nl: ['Douchegel', 'Shampoo', 'Tandpasta'], fr: ['Gel douche', 'Shampooing', 'Dentifrice'] }),
      S('Household', 'Haushalt', { de: ['Müllbeutel', 'Backpapier', 'Alufolie'], nl: ['Vuilniszakken', 'Bakpapier', 'Aluminiumfolie'], fr: ['Sacs poubelle', 'Papier cuisson', 'Papier aluminium'] }),
    ] },
  pets: { label: { en: 'Pets', de: 'Tierbedarf' }, emoji: '🐾', kind: 'shelf',
    re: /(katze|kat\b|chat\b|cat\b|hund|hond|chien|dog\b|tierfutter|dierenvoer|streu|kattenbak|litière|whiskas|felix|sheba|leckerli|snoepjes)/i,
    shelves: [
      S('Cat food', 'Katzenfutter', { de: ['Katzenfutter nass', 'Katzenfutter trocken'], nl: ['Kattenvoer nat', 'Kattenbrokken'], fr: ['Pâtée chat', 'Croquettes chat'] }),
      S('Cat litter & treats', 'Katzenstreu & Snacks', { de: ['Katzenstreu', 'Katzensnacks'], nl: ['Kattenbakvulling', 'Kattensnoepjes'], fr: ['Litière', 'Friandises chat'] }),
      S('Dog', 'Hund', { de: ['Hundefutter', 'Hundesnacks'], nl: ['Hondenvoer', 'Hondensnacks'], fr: ['Croquettes chien', 'Friandises chien'] }),
    ] },
};

// Special departments first (tuna → tins, not fish; ice tea → drinks, not breakfast).
export const MATCH_ORDER = ['household', 'pets', 'drinks', 'breakfast', 'sweets', 'cans', 'pasta', 'baking', 'frozen',
  'cheese', 'meat', 'fish', 'dairy', 'bread', 'veg', 'fruit'];

export const departmentOf = (name, hidden = []) =>
  MATCH_ORDER.find((id) => !hidden.includes(id) && DEPARTMENTS[id].re.test(String(name || ''))) || null;

// Floor plan seen from above: drinks/frozen/meat counter at the back, aisles in the middle,
// fruit & vegetables at the entrance – like most German supermarkets.
export const FLOOR = {
  wide: { cols: 6, rows: 5, areas: [
    'drinks drinks frozen frozen meat fish',
    'bread pasta breakfast sweets household dairy',
    'bread cans baking sweets pets cheese',
    'fruit fruit veg veg veg cheese',
    'promo promo checkout checkout checkout checkout',
  ] },
  narrow: { cols: 3, rows: 8, areas: [
    'drinks frozen frozen',
    'meat fish dairy',
    'pasta breakfast cheese',
    'cans baking cheese',
    'sweets household pets',
    'bread veg veg',
    'bread fruit fruit',
    'promo promo checkout',
  ] },
};

/** Floor plan without hidden departments – their cells stay empty floor. */
export const floorPlan = (narrow, hidden = []) => {
  const plan = narrow ? FLOOR.narrow : FLOOR.wide;
  if (!hidden.length) return plan;
  return { ...plan, areas: plan.areas.map((row) => row.split(' ').map((id) => (hidden.includes(id) ? '.' : id)).join(' ')) };
};

// Emoji for pantry items without a picture.
export const EMOJI = [
  [/milch|melk|lait|milk/i, '🥛'], [/joghurt|yoghurt|yaourt|quark|skyr|pudding|vla/i, '🥣'], [/butter|boter|beurre/i, '🧈'],
  [/käse|kaas|fromage|cheese|gouda|mozzarella|feta/i, '🧀'], [/\beier?\b|eggs|oeufs/i, '🥚'], [/brot|brood|pain|bread|toast/i, '🍞'],
  [/banane|banaan|banana/i, '🍌'], [/apfel|äpfel|appel|pomme|apple/i, '🍎'], [/birne|peer|poire|pear/i, '🍐'],
  [/traube|druif|raisin|grape/i, '🍇'], [/erdbeer|aardbei|fraise|strawberr/i, '🍓'], [/orange|mandarin|clementine/i, '🍊'],
  [/zitrone|citroen|citron|lemon|limette/i, '🍋'], [/tomate|tomaat|tomato/i, '🍅'], [/gurke|komkommer|concombre|cucumber/i, '🥒'],
  [/paprika|poivron|pepper/i, '🫑'], [/karotte|möhre|wortel|carotte|carrot/i, '🥕'], [/kartoffel|aardappel|potato/i, '🥔'],
  [/zwiebel|\bui\b|oignon|onion/i, '🧅'], [/knoblauch|knoflook|garlic|\bail\b/i, '🧄'], [/salat|sla\b|salade|lettuce/i, '🥬'],
  [/brokkoli|broccoli|brocoli/i, '🥦'], [/pilz|champignon|mushroom/i, '🍄'], [/avocado|avocat/i, '🥑'],
  [/wurst|worst|salami|saucisse|sausage/i, '🌭'], [/schinken|ham\b|jambon|bacon|speck/i, '🥓'], [/hähnchen|kip\b|poulet|chicken/i, '🍗'],
  [/fleisch|vlees|viande|meat|hack|steak|schnitzel/i, '🥩'], [/fisch|vis\b|poisson|fish|lachs|zalm|saumon|thunfisch|tonijn|thon/i, '🐟'],
  [/pizza/i, '🍕'], [/nudel|pasta|spaghetti|penne/i, '🍝'], [/reis|rijst|\briz\b|rice/i, '🍚'], [/suppe|soep|soupe|soup/i, '🥣'],
  [/saft|sap\b|jus\b|juice|smoothie/i, '🧃'], [/wasser|water|\beau\b/i, '💧'], [/bier|bière|beer/i, '🍺'], [/wein|wijn|\bvin\b|wine/i, '🍷'],
  [/cola|limo|soda/i, '🥤'], [/kaffee|koffie|café|coffee/i, '☕'], [/\btee\b|thee|thé|\btea\b/i, '🍵'],
  [/schoko|chocola|chocolat/i, '🍫'], [/keks|koek|biscuit|cookie/i, '🍪'], [/eis\b|ijs\b|glace|ice cream/i, '🍨'],
  [/honig|honing|miel|honey/i, '🍯'], [/ketchup|senf|mayo|sauce|soße|saus/i, '🫙'], [/marmelade|jam\b|confiture|nutella/i, '🫙'],
];
export const emojiFor = (name) => (EMOJI.find(([re]) => re.test(String(name || ''))) || [null, '🛍️'])[1];
