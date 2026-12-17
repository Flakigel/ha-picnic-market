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
  veg: { short: { en: 'Veg', de: 'Gemüse' }, label: { en: 'Vegetables & salad', de: 'Gemüse & Salat' }, emoji: '🥦', kind: 'fresh',
    re: /(tomate|tomaat|tomato|gurke|komkommer|concombre|cucumber|paprika|poivron|pepper|salat|sla|salade|zwiebel|ui\b|oignon|onion|kartoffel|aardappel|pomme de terre|potato|karotte|möhre|wortel|carotte|carrot|knoblauch|knoflook|ail\b|garlic|brokkoli|broccoli|brocoli|blumenkohl|bloemkool|chou|zucchini|courgette|aubergine|champignon|pilz|mushroom|lauch|prei|poireau|kohl|kool|spinat|spinazie|épinard|avocado|avocat|ingwer|gember|gingembre|petersilie|basilikum|schnittlauch|kräuter|kruiden|herbes|radieschen|sellerie|kürbis|pompoen|potiron|rucola|gemüse|groente|légume|vegetable)/i,
    shelves: [
      S('Salad, cucumbers & tomatoes', 'Salat, Gurken & Tomaten', { de: ['Salat', 'Gurke', 'Tomaten'], nl: ['Sla', 'Komkommer', 'Tomaten'], fr: ['Salade', 'Concombre', 'Tomates'] }),
      S('Peppers & more', 'Paprika & Co.', { de: ['Paprika', 'Zucchini', 'Avocado'], nl: ['Paprika', 'Courgette', 'Avocado'], fr: ['Poivron', 'Courgette', 'Avocat'] }),
      S('Potatoes, onions & carrots', 'Kartoffeln, Zwiebeln & Möhren', { de: ['Kartoffeln', 'Zwiebeln', 'Karotten', 'Knoblauch'], nl: ['Aardappelen', 'Uien', 'Wortels', 'Knoflook'], fr: ['Pommes de terre', 'Oignons', 'Carottes', 'Ail'] }),
      S('Cabbage, broccoli & mushrooms', 'Kohl, Brokkoli & Pilze', { de: ['Brokkoli', 'Blumenkohl', 'Champignons'], nl: ['Broccoli', 'Bloemkool', 'Champignons'], fr: ['Brocoli', 'Chou-fleur', 'Champignons'] }),
      S('Fresh herbs', 'Frische Kräuter', { de: ['Petersilie', 'Basilikum', 'Schnittlauch'], nl: ['Peterselie', 'Basilicum', 'Bieslook'], fr: ['Persil', 'Basilic', 'Ciboulette'] }),
    ] },
  bread: { short: { en: 'Bakery', de: 'Brot' }, label: { en: 'Bread & bakery', de: 'Brot & Backwaren' }, emoji: '🥖', kind: 'bakery',
    re: /(brot|brood|pain\b|bread|brötchen|broodje|toast|croissant|baguette|kuchen|cake|gâteau|wrap|tortilla|zwieback|beschuit|knäcke|cracker|laugen|bagel|muffin)/i,
    shelves: [
      S('Bread', 'Brot', { de: ['Brot', 'Vollkornbrot'], nl: ['Brood', 'Volkorenbrood'], fr: ['Pain', 'Pain complet'] }),
      S('Rolls & croissants', 'Brötchen & Croissants', { de: ['Brötchen', 'Croissant', 'Laugenbrezel'], nl: ['Broodjes', 'Croissant', 'Pistolets'], fr: ['Petits pains', 'Croissant', 'Baguette'] }),
      S('Toast, wraps & crispbread', 'Toast, Wraps & Knäcke', { de: ['Toast', 'Wraps', 'Knäckebrot'], nl: ['Tosti brood', 'Wraps', 'Crackers'], fr: ['Pain de mie', 'Wraps', 'Biscottes'] }),
      S('Cake & pastries', 'Kuchen & Gebäck', { de: ['Kuchen', 'Muffins'], nl: ['Cake', 'Muffins'], fr: ['Gâteau', 'Muffins'] }),
    ] },
  dairy: { short: { en: 'Dairy', de: 'Milch & Eier' }, label: { en: 'Milk, yoghurt & eggs', de: 'Milch, Joghurt & Eier' }, emoji: '🥛', kind: 'cool',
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
  meat: { short: { en: 'Meat', de: 'Fleisch' }, label: { en: 'Meat & cold cuts', de: 'Fleisch & Wurst' }, emoji: '🥩', kind: 'cool',
    re: /(wurst|worst|saucisse|sausage|salami|schinken|ham\b|jambon|hack|gehakt|haché|mince|hähnchen|kip\b|poulet|chicken|huhn|pute|kalkoen|dinde|turkey|rind|rund|boeuf|beef|schwein|varken|porc|pork|fleisch|vlees|viande|meat|steak|schnitzel|würstchen|bacon|speck|spek|lardons|mett|frikadelle|aufschnitt|beleg)/i,
    shelves: [
      S('Cold cuts', 'Aufschnitt', { de: ['Salami', 'Schinken', 'Aufschnitt'], nl: ['Salami', 'Ham', 'Vleeswaren'], fr: ['Salami', 'Jambon', 'Charcuterie'] }),
      S('Sausages', 'Würstchen', { de: ['Wiener Würstchen', 'Bratwurst'], nl: ['Knakworst', 'Braadworst'], fr: ['Saucisses', 'Merguez'] }),
      S('Fresh meat', 'Frisches Fleisch', { de: ['Hackfleisch', 'Hähnchenbrust', 'Schnitzel'], nl: ['Gehakt', 'Kipfilet', 'Schnitzel'], fr: ['Viande hachée', 'Blanc de poulet', 'Escalope'] }),
    ] },
  fish: { short: { en: 'Fish', de: 'Fisch' }, label: { en: 'Fish & deli', de: 'Fisch & Feinkost' }, emoji: '🐟', kind: 'cool',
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
  pasta: { short: { en: 'Pasta', de: 'Nudeln' }, label: { en: 'Pasta, rice & sauces', de: 'Nudeln, Reis & Soßen' }, emoji: '🍝', kind: 'shelf',
    re: /(nudel|spaghetti|penne|fusilli|farfalle|tortellini|lasagne|pasta|pâtes|reis|rijst|riz|rice|couscous|bulgur|quinoa|soße|saus|sauce|pesto)/i,
    shelves: [
      S('Pasta', 'Nudeln', { de: ['Spaghetti', 'Penne', 'Fusilli'], nl: ['Spaghetti', 'Penne', 'Fusilli'], fr: ['Spaghetti', 'Penne', 'Fusilli'] }),
      S('Rice & grains', 'Reis & Getreide', { de: ['Reis', 'Basmati Reis', 'Couscous'], nl: ['Rijst', 'Basmati rijst', 'Couscous'], fr: ['Riz', 'Riz basmati', 'Couscous'] }),
      S('Sauces & pesto', 'Soßen & Pesto', { de: ['Tomatensoße', 'Pesto', 'Bolognese Sauce'], nl: ['Pastasaus', 'Pesto', 'Bolognesesaus'], fr: ['Sauce tomate', 'Pesto', 'Sauce bolognaise'] }),
    ] },
  cans: { short: { en: 'Tins', de: 'Dosen' }, label: { en: 'Tins & soups', de: 'Konserven & Suppen' }, emoji: '🥫', kind: 'shelf',
    re: /(suppe|soep|soupe|soup|eintopf|konserve|blik|conserve|\bdose\b|\bmais\b|bohnen|bonen|haricot|beans|linsen|linzen|lentilles|kichererbsen|kikkererwten|pois chiches|thunfisch|tonijn|thon|tuna|ravioli|brühe|bouillon|passierte|passata|tomatenmark|tomatenpuree|sauerkraut|gewürzgurken|augurken)/i,
    shelves: [
      S('Soups & stews', 'Suppen & Eintöpfe', { de: ['Suppe', 'Eintopf', 'Gemüsebrühe'], nl: ['Soep', 'Stoofpot', 'Bouillon'], fr: ['Soupe', 'Plat cuisiné', 'Bouillon'] }),
      S('Vegetables & pulses', 'Gemüse & Hülsenfrüchte', { de: ['Mais Dose', 'Kidneybohnen', 'Kichererbsen'], nl: ['Mais blik', 'Kidneybonen', 'Kikkererwten'], fr: ['Maïs', 'Haricots rouges', 'Pois chiches'] }),
      S('Tinned tomatoes', 'Tomaten aus der Dose', { de: ['Passierte Tomaten', 'Gehackte Tomaten', 'Tomatenmark'], nl: ['Passata', 'Tomatenblokjes', 'Tomatenpuree'], fr: ['Coulis de tomates', 'Tomates concassées', 'Concentré de tomates'] }),
      S('Fish & ready meals', 'Fisch & Fertiges', { de: ['Thunfisch', 'Ravioli'], nl: ['Tonijn', 'Ravioli'], fr: ['Thon', 'Raviolis'] }),
    ] },
  breakfast: { short: { en: 'Cereal', de: 'Frühstück' }, label: { en: 'Breakfast & coffee', de: 'Frühstück & Kaffee' }, emoji: '🥣', kind: 'shelf',
    re: /(müsli|muesli|cornflakes|haferflocken|havermout|flocons d'avoine|nutella|marmelade|konfitüre|jam\b|confiture|honig|honing|miel|honey|kaffee|koffie|café|coffee|espresso|\btee\b|thee|thé|tea\b|kakao|cacao|aufstrich|erdnussbutter|pindakaas|granola|cerealien|hagelslag)/i,
    shelves: [
      S('Cereals & oats', 'Müsli & Flocken', { de: ['Müsli', 'Cornflakes', 'Haferflocken'], nl: ['Muesli', 'Cornflakes', 'Havermout'], fr: ['Muesli', 'Corn flakes', "Flocons d'avoine"] }),
      S('Sweet spreads', 'Süße Aufstriche', { de: ['Nutella', 'Marmelade', 'Honig'], nl: ['Hagelslag', 'Jam', 'Pindakaas'], fr: ['Pâte à tartiner', 'Confiture', 'Miel'] }),
      S('Coffee & tea', 'Kaffee & Tee', { de: ['Kaffee', 'Kaffeebohnen', 'Tee'], nl: ['Koffie', 'Koffiebonen', 'Thee'], fr: ['Café', 'Café en grains', 'Thé'] }),
    ] },
  baking: { short: { en: 'Baking', de: 'Backen' }, label: { en: 'Baking, oil & spices', de: 'Backen, Öl & Würzen' }, emoji: '🧂', kind: 'shelf',
    re: /(mehl|meel|farine|flour|zucker|suiker|sucre|sugar|\böl\b|olie|huile|oil\b|essig|azijn|vinaigre|vinegar|salz|zout|\bsel\b|salt\b|pfeffer|peper|poivre|gewürz|kruiden|épice|paprikapulver|hefe|gist|levure|backpulver|bakpoeder|vanille|senf|mosterd|moutarde|mustard|ketchup|mayo)/i,
    shelves: [
      S('Baking', 'Backzutaten', { de: ['Mehl', 'Zucker', 'Backpulver'], nl: ['Bloem', 'Suiker', 'Bakpoeder'], fr: ['Farine', 'Sucre', 'Levure chimique'] }),
      S('Oil & vinegar', 'Öl & Essig', { de: ['Olivenöl', 'Sonnenblumenöl', 'Essig'], nl: ['Olijfolie', 'Zonnebloemolie', 'Azijn'], fr: ["Huile d'olive", 'Huile de tournesol', 'Vinaigre'] }),
      S('Spices', 'Gewürze', { de: ['Salz', 'Pfeffer', 'Paprikapulver'], nl: ['Zout', 'Peper', 'Paprikapoeder'], fr: ['Sel', 'Poivre', 'Paprika'] }),
      S('Ketchup, mustard & mayo', 'Ketchup, Senf & Mayo', { de: ['Ketchup', 'Senf', 'Mayonnaise'], nl: ['Ketchup', 'Mosterd', 'Mayonaise'], fr: ['Ketchup', 'Moutarde', 'Mayonnaise'] }),
    ] },
  sweets: { label: { en: 'Sweets', de: 'Süßes' }, emoji: '🍫', kind: 'shelf',
    re: /(schoko|chocola|chocolat|keks|koek|biscuit|cookie|gummi|snoep|bonbon|riegel|reep|haribo|praline|lakritz|drop\b|waffel|wafel|gaufre|kaugummi)/i,
    shelves: [
      S('Chocolate', 'Schokolade', { de: ['Schokolade', 'Pralinen'], nl: ['Chocolade', 'Bonbons chocolade'], fr: ['Chocolat', 'Pralines'] }),
      S('Bars', 'Riegel', { de: ['Schokoriegel', 'Müsliriegel'], nl: ['Chocoladerepen', 'Mueslirepen'], fr: ['Barres chocolatées', 'Barres de céréales'] }),
      S('Biscuits', 'Kekse & Gebäck', { de: ['Kekse', 'Butterkekse'], nl: ['Koekjes', 'Stroopwafels'], fr: ['Biscuits', 'Petit beurre'] }),
      S('Gummies & sweets', 'Fruchtgummi & Bonbons', { de: ['Gummibärchen', 'Bonbons'], nl: ['Snoep', 'Drop'], fr: ['Bonbons', 'Oursons'] }),
    ] },
  snacks: { short: { en: 'Snacks', de: 'Chips' }, label: { en: 'Crisps & snacks', de: 'Chips & Knabbern' }, emoji: '🥨', kind: 'shelf',
    re: /(chips|nüsse|noten|noix|nuts|nuss|pinda|cacahu|cashew|pistazie|studentenfutter|snack|popcorn|salzstangen|salzbrezel|zoutjes|bretzels|flips|nachos)/i,
    shelves: [
      S('Crisps', 'Chips', { de: ['Chips', 'Tortilla Chips'], nl: ['Chips', 'Tortillachips'], fr: ['Chips', 'Chips tortilla'] }),
      S('Nuts', 'Nüsse', { de: ['Erdnüsse', 'Cashewkerne', 'Studentenfutter'], nl: ['Pinda\'s', 'Cashewnoten', 'Studentenhaver'], fr: ['Cacahuètes', 'Noix de cajou', 'Mélange de noix'] }),
      S('Pretzel sticks & flips', 'Salzstangen & Flips', { de: ['Salzstangen', 'Erdnussflips', 'Popcorn'], nl: ['Zoutjes', 'Pindarotsjes', 'Popcorn'], fr: ['Bretzels', 'Soufflés cacahuète', 'Popcorn'] }),
    ] },
  drinks: { label: { en: 'Drinks', de: 'Getränke' }, emoji: '🥤', kind: 'drinks',
    re: /(wasser|water|eau\b|saft|sap\b|jus\b|juice|cola|limo|limonade|bier|bière|beer|wein|wijn|vin\b|wine|sprudel|spa\b|schorle|eistee|ice tea|smoothie|sekt|energy|spezi|mineral)/i,
    shelves: [
      S('Water', 'Wasser', { de: ['Mineralwasser', 'Wasser still', 'Wasser medium'], nl: ['Mineraalwater', 'Spa blauw', 'Bruiswater'], fr: ['Eau minérale', 'Eau gazeuse', 'Eau plate'] }),
      S('Juice & spritzers', 'Saft & Schorle', { de: ['Apfelsaft', 'Orangensaft', 'Apfelschorle', 'Multivitaminsaft', 'Smoothie'], nl: ['Appelsap', 'Sinaasappelsap', 'Smoothie', 'Multivruchtensap'], fr: ['Jus de pomme', "Jus d'orange", 'Smoothie', 'Jus multifruits'] }),
      S('Cola & lemonade', 'Cola & Limo', { de: ['Cola', 'Limonade', 'Fanta', 'Sprite', 'Spezi'], nl: ['Cola', 'Frisdrank', 'Sinas', '7up'], fr: ['Cola', 'Limonade', 'Soda orange', 'Tonic'] }),
      S('Iced tea, energy & syrup', 'Eistee, Energy & Sirup', { de: ['Eistee', 'Energy Drink', 'Sirup', 'Malzbier'], nl: ['Ice tea', 'Energiedrank', 'Limonadesiroop'], fr: ['Thé glacé', 'Boisson énergisante', 'Sirop'] }),
      S('Beer', 'Bier', { de: ['Bier', 'Pils', 'Weizenbier', 'Radler', 'Alkoholfreies Bier'], nl: ['Bier', 'Pils', 'Witbier', 'Radler', 'Alcoholvrij bier'], fr: ['Bière', 'Bière blonde', 'Bière blanche', 'Bière sans alcool'] }),
      S('Wine & sparkling', 'Wein & Sekt', { de: ['Weißwein', 'Rotwein', 'Rosé', 'Sekt', 'Prosecco'], nl: ['Witte wijn', 'Rode wijn', 'Rosé', 'Prosecco'], fr: ['Vin blanc', 'Vin rouge', 'Rosé', 'Crémant'] }),
    ] },
  household: { short: { en: 'Home', de: 'Haushalt' }, label: { en: 'Household & care', de: 'Drogerie & Haushalt' }, emoji: '🧴', kind: 'shelf',
    re: /(toilettenpapier|toiletpapier|papier toilette|klopapier|küchenrolle|keukenrol|essuie-tout|spülmittel|afwasmiddel|liquide vaisselle|spülmaschine|vaatwas|lave-vaisselle|waschmittel|wasmiddel|lessive|weichspüler|wasverzachter|duschgel|douchegel|gel douche|shampoo|shampooing|zahnpasta|tandpasta|dentifrice|zahnbürste|seife|zeep|savon|\bdeo|taschentücher|zakdoek|mouchoir|müllbeutel|vuilniszak|sac poubelle|reiniger|schoonmaak|nettoyant|schwamm|spons|éponge|alufolie|aluminiumfolie|backpapier|bakpapier|windel|luier|couche|feuchttücher|billendoek)/i,
    shelves: [
      S('Paper', 'Papier', { de: ['Toilettenpapier', 'Küchenrolle', 'Taschentücher'], nl: ['Toiletpapier', 'Keukenrol', 'Zakdoekjes'], fr: ['Papier toilette', 'Essuie-tout', 'Mouchoirs'] }),
      S('Dishes & laundry', 'Spülen & Waschen', { de: ['Spülmittel', 'Spülmaschinentabs', 'Waschmittel'], nl: ['Afwasmiddel', 'Vaatwastabletten', 'Wasmiddel'], fr: ['Liquide vaisselle', 'Tablettes lave-vaisselle', 'Lessive'] }),
      S('Personal care', 'Körperpflege', { de: ['Duschgel', 'Shampoo', 'Zahnpasta'], nl: ['Douchegel', 'Shampoo', 'Tandpasta'], fr: ['Gel douche', 'Shampooing', 'Dentifrice'] }),
      S('Household', 'Haushalt', { de: ['Müllbeutel', 'Backpapier', 'Alufolie'], nl: ['Vuilniszakken', 'Bakpapier', 'Aluminiumfolie'], fr: ['Sacs poubelle', 'Papier cuisson', 'Papier aluminium'] }),
    ] },
  pets: { short: { en: 'Pets', de: 'Tiere' }, label: { en: 'Pets', de: 'Tierbedarf' }, emoji: '🐾', kind: 'shelf',
    re: /(katze|kat\b|chat\b|cat\b|hund|hond|chien|dog\b|tierfutter|dierenvoer|streu|kattenbak|litière|whiskas|felix|sheba|leckerli|snoepjes)/i,
    shelves: [
      S('Cat food', 'Katzenfutter', { de: ['Katzenfutter nass', 'Katzenfutter trocken'], nl: ['Kattenvoer nat', 'Kattenbrokken'], fr: ['Pâtée chat', 'Croquettes chat'] }),
      S('Cat litter & treats', 'Katzenstreu & Snacks', { de: ['Katzenstreu', 'Katzensnacks'], nl: ['Kattenbakvulling', 'Kattensnoepjes'], fr: ['Litière', 'Friandises chat'] }),
      S('Dog', 'Hund', { de: ['Hundefutter', 'Hundesnacks'], nl: ['Hondenvoer', 'Hondensnacks'], fr: ['Croquettes chien', 'Friandises chien'] }),
    ] },
};

// Special departments first (tuna → tins, not fish; ice tea → drinks, not breakfast).
export const MATCH_ORDER = ['household', 'pets', 'drinks', 'breakfast', 'sweets', 'snacks', 'cans', 'pasta', 'baking', 'frozen',
  'cheese', 'meat', 'fish', 'dairy', 'bread', 'veg', 'fruit'];

export const departmentOf = (name, hidden = []) =>
  MATCH_ORDER.find((id) => !hidden.includes(id) && DEPARTMENTS[id].re.test(String(name || ''))) || null;

// Floor plan seen from above, as a real supermarket: walls with entrance and exit, fresh
// produce and bakery at the entrance, cooling counters along the back wall, dairy and drinks
// along the side wall, rows of shelves with numbered aisles in the middle, freezers in front
// of the checkouts. Every entry: [x, y, width, height] in percent of the floor, then the
// look (`back` = counter with its glass front downwards, `side` = towards the left; `top` /
// `end` = rounded head of a row of shelves) and the aisle it stands at.
const P = (id, box, look = '', aisle = 0) => ({ id, box, look, aisle });

export const FLOOR = {
  wide: {
    items: [
      P('bread', [0.6, 0.8, 15, 17]), P('meat', [17, 0.8, 21, 11.5], 'back'), P('fish', [38.6, 0.8, 19, 11.5], 'back'),
      P('cheese', [58.2, 0.8, 25, 11.5], 'back'), P('dairy', [84.6, 0.8, 14.8, 40], 'side', 5), P('drinks', [84.6, 42.5, 14.8, 29.5], '', 5),
      P('veg', [1.6, 21.5, 12.5, 24], '', 1), P('fruit', [1.6, 47.5, 12.5, 24], '', 1),
      P('breakfast', [19.5, 17, 11, 24], 'top', 2), P('baking', [19.5, 47, 11, 24], 'end', 2),
      P('pasta', [35.6, 17, 11, 24], 'top', 3), P('cans', [35.6, 47, 11, 24], 'end', 3),
      P('sweets', [51.7, 17, 11, 24], 'top', 4), P('snacks', [51.7, 47, 11, 24], 'end', 4),
      P('household', [67.8, 17, 11, 24], 'top', 5), P('pets', [67.8, 47, 11, 24], 'end', 5),
      P('frozen', [19.5, 75.5, 59.3, 8.5]), P('promo', [2.5, 74.5, 13, 16.5]), P('checkout', [30, 87.5, 50, 11.5]),
      P('wishes', [17.5, 88, 10.5, 10.5]), P('recipes', [84.6, 74.5, 14.8, 9.5]),
    ],
    aisles: [[16.8, 44], [33, 44], [49.2, 44], [65.3, 44], [81.7, 44]],
    walk: [15, 44, 72.5],
    start: [16.8, 80],
    route: ['fruit', 'veg', 'bread', 'meat', 'fish', 'cheese', 'breakfast', 'baking', 'cans', 'pasta', 'sweets', 'snacks', 'pets', 'household', 'dairy', 'drinks', 'frozen'],
    doors: { entrance: [3, 12], exit: [85, 12] },
  },
  narrow: {
    items: [
      P('meat', [0.8, 0.6, 32, 8.5], 'back'), P('fish', [34, 0.6, 32, 8.5], 'back'), P('cheese', [67.2, 0.6, 32, 8.5], 'back'),
      P('bread', [0.8, 10.5, 22, 13], '', 1), P('veg', [2, 26, 20.5, 17], '', 1), P('fruit', [2, 44.5, 20.5, 17], '', 1),
      P('dairy', [77.2, 10.5, 22, 25], 'side', 3), P('drinks', [77.2, 37, 22, 24.5], '', 3),
      P('breakfast', [28, 12, 20, 10.7], 'top', 2), P('baking', [28, 24, 20, 11.5], 'end', 2),
      P('pasta', [28, 39.5, 20, 10.7], 'top', 2), P('cans', [28, 51.5, 20, 11.5], 'end', 2),
      P('sweets', [53, 12, 20, 10.7], 'top', 3), P('snacks', [53, 24, 20, 11.5], 'end', 3),
      P('household', [53, 39.5, 20, 10.7], 'top', 3), P('pets', [53, 51.5, 20, 11.5], 'end', 3),
      P('frozen', [6, 66.5, 88, 7.5]), P('promo', [4, 77.5, 24, 15.5]), P('checkout', [46, 80.5, 51, 17]),
      P('recipes', [31, 78, 12, 7.5]), P('wishes', [31, 87.5, 12, 7.5]),
    ],
    aisles: [[25.2, 37.5], [50.5, 37.5], [75, 37.5]],
    walk: [10.5, 37.5, 64.5],
    start: [3, 75.6],
    route: ['fruit', 'veg', 'bread', 'meat', 'fish', 'cheese', 'breakfast', 'baking', 'pasta', 'cans', 'pets', 'household', 'snacks', 'sweets', 'dairy', 'drinks', 'frozen'],
    doors: { entrance: [8, 24], exit: [70, 24] },
  },
};

/** Floor plan without hidden departments – their place stays empty floor. */
export const floorPlan = (narrow, hidden = []) => {
  const plan = narrow ? FLOOR.narrow : FLOOR.wide;
  if (!hidden.length) return plan;
  return { ...plan, items: plan.items.filter((it) => !hidden.includes(it.id)) };
};

/** Number of the aisle a department stands at (0 = at a wall without aisle number). */
export const aisleOf = (id, narrow) => ((narrow ? FLOOR.narrow : FLOOR.wide).items.find((it) => it.id === id) || {}).aisle || 0;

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
