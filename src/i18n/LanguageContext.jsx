import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const entries = {
  en: {
    home: "Home", menu: "Menu", create: "Create my pizza", story: "Our story", account: "My account", signIn: "Log in / Sign up", language: "Language",
    "Notre menu": "Menu", "Accueil": "Home", "Notre histoire": "Our story", "Créer ma pizza": "Create my pizza", "Mon compte": "My account",
    "THE ART OF REAL PIZZA": "THE ART OF REAL PIZZA", "NOT JUST": "NOT JUST", "PIZZA.": "PIZZA.", "PASSION.": "PASSION.",
    "Des ingrédients frais. Une pâte artisanale. Une expérience qui se déguste avec les yeux.": "Fresh ingredients. Handmade dough. An experience that delights the eyes.",
    "DÉCOUVRIR LE MENU": "DISCOVER THE MENU", "CRÉER MA PIZZA": "CREATE MY PIZZA", "FRESHLY MADE · EVERY DAY": "FRESHLY MADE · EVERY DAY",
    "MADE WITH PASSION — SINCE DAY ONE": "MADE WITH PASSION — SINCE DAY ONE", "SCROLL TO EXPLORE": "SCROLL TO EXPLORE",
    "FRESH INGREDIENTS ✳": "FRESH INGREDIENTS ✳", "ITALIAN PASSION ✳": "ITALIAN PASSION ✳", "REAL TASTE ✳": "REAL TASTE ✳",
    "OUR PHILOSOPHY": "OUR PHILOSOPHY", "THE SECRET": "THE SECRET", "IS IN THE": "IS IN THE", "DETAILS.": "DETAILS.",
    "Chaque ingrédient a son importance. Nous sélectionnons des produits frais pour créer des pizzas généreuses, gourmandes et pleines de caractère.": "Every ingredient matters. We choose fresh produce to make generous, delicious pizzas full of character.",
    "EXPLORE OUR MENU": "EXPLORE OUR MENU", "01 / FRESHNESS": "01 / FRESHNESS", "FRESHNESS IN MOTION": "FRESHNESS IN MOTION",
    "REAL FOOD.": "REAL FOOD.", "REAL MAGIC.": "REAL MAGIC.", "La fraîcheur prend vie, ingrédient après ingrédient.": "Freshness comes to life, one ingredient at a time.",
    "FRESH TOMATO": "FRESH TOMATO", "100% PASSION": "100% PASSION", "01 — SELECT": "01 — SELECT", "02 — PREPARE": "02 — PREPARE", "03 — ENJOY": "03 — ENJOY",
    "THE GOOD STUFF": "THE GOOD STUFF", "MADE TO": "MADE TO", "MAKE YOU SMILE.": "MAKE YOU SMILE.", "VIEW FULL MENU ↗": "VIEW FULL MENU ↗",
    "Margherita": "Margherita", "Tomate · Mozzarella · Basilic": "Tomato · Mozzarella · Basil", "Capricciosa": "Capricciosa",
    "Une combinaison généreuse et savoureuse.": "A generous and delicious combination.", "Berry Fizz": "Berry Fizz", "Une touche fruitée et rafraîchissante.": "A fruity, refreshing touch.",
    "YOUR NEXT FAVORITE": "YOUR NEXT FAVORITE", "HUNGRY FOR MORE?": "HUNGRY FOR MORE?", "LET'S ORDER": "LET'S ORDER",
    "GOOD PIZZA. GOOD MOOD.": "GOOD PIZZA. GOOD MOOD.", "© 2026": "© 2026", "Notre menu": "Menu",
    "IL NOSTRO MENU": "OUR MENU", "DISCOVER OUR": "DISCOVER OUR", "DELICIOUS WORLD.": "DELICIOUS WORLD.",
    "Choisissez votre prochaine expérience gourmande.": "Choose your next delicious experience.", "THE": "THE",
    "TOUT": "ALL", "PIZZAS": "PIZZAS", "DRINKS": "DRINKS", "EXTRAS": "EXTRAS", "DESSERTS": "DESSERTS", "OFFERS": "OFFERS",
    "OUR SIGNATURES": "OUR SIGNATURES", "La vera passione italiana.": "True Italian passion.", "FRESH MOMENTS": "FRESH MOMENTS",
    "Une touche de fraîcheur.": "A refreshing touch.", "EXTRA LOVE": "EXTRA LOVE", "La petite touche en plus.": "A little something extra.",
    "SWEET MOMENTS": "SWEET MOMENTS", "Une fin délicieusement italienne.": "A deliciously Italian finish.", "SPECIAL EXPERIENCES": "SPECIAL EXPERIENCES",
    "Plus de plaisir à partager.": "More joy to share.", "IL NOSTRO MENU": "OUR MENU", "TASTE": "TASTE", "THE MAGIC.": "THE MAGIC.",
    "YOUR ITALIAN MOMENT STARTS HERE": "YOUR ITALIAN MOMENT STARTS HERE", "GOOD FOOD.": "GOOD FOOD.", "GOOD MOOD.": "GOOD MOOD.",
    "ORDER YOUR FAVORITE ↗": "ORDER YOUR FAVORITE ↗", "Aucun produit trouvé.": "No products found.", "Rechercher un produit...": "Search products...",
    "Ajouter aux favoris": "Add to favorites", "Retirer des favoris": "Remove from favorites", "Favoris": "Favorites", "Tous les produits": "All products",
    "Afficher mes favoris": "Show my favorites", "Panier": "Cart", "Ouvrir le panier": "Open cart", "Fermer le panier": "Close cart",
    "Vider le panier": "Clear cart", "Continuer ma commande": "Continue shopping", "Votre panier est vide": "Your cart is empty",
    "Ajoutez vos créations préférées !": "Add your favorite creations!", "Total produits": "Items total", "Sous-total": "Subtotal", "Livraison": "Delivery",
    "Mon panier": "My cart", "ORDER NOW  →": "ORDER NOW  →", "ORDER NOW →": "ORDER NOW →", "Ajouter": "Add", "unité": "unit",
    "Pizza Creator": "Pizza Creator", "Build a pizza that is uniquely yours.": "Build a pizza that is uniquely yours.", "Reset": "Reset",
    "YOUR CREATION": "YOUR CREATION", "● LIVE PREVIEW": "● LIVE PREVIEW", "Add your ingredients": "Add your ingredients",
    "Pick your favorite toppings.": "Pick your favorite toppings.", "YOUR TOTAL": "YOUR TOTAL", "ADD TO CART →": "ADD TO CART →",
    "Create Your Perfect Pizza": "Create Your Perfect Pizza", "Choose your dough, your sauce and your favorite ingredients. Your pizza, your rules.": "Choose your dough, your sauce and your favorite ingredients. Your pizza, your rules.",
    "START CREATING": "START CREATING", "Choose your size": "Choose your size", "Select your pizza size.": "Select your pizza size.",
    "Choose your dough": "Choose your dough", "Start with your favorite base.": "Start with your favorite base.", "Choose your sauce": "Choose your sauce",
    "Add the flavor you love.": "Add the flavor you love.", "Included": "Included", "Tomato": "Tomato", "Cream": "Cream", "Pesto": "Pesto",
    "Small": "Small", "Medium": "Medium", "Large": "Large", "Classic": "Classic", "Thin": "Thin", "Cheese crust": "Cheese crust",
    "Sign in / Create account": "Log in / Sign up", "AUTHENTIC ITALIAN EXPERIENCE": "AUTHENTIC ITALIAN EXPERIENCE",
    "Good food.": "Good food.", "Great moments.": "Great moments.", "Discover the taste of Italy, where every pizza tells a story and every moment becomes special.": "Discover the taste of Italy, where every pizza tells a story and every moment becomes special.",
    "Fresh Ingredients": "Fresh Ingredients", "Quality in every bite": "Quality in every bite", "Authentic Recipes": "Authentic Recipes",
    "Inspired by Italian tradition": "Inspired by Italian tradition", "MADE WITH PASSION": "MADE WITH PASSION", "EST. ITALIAN STYLE": "EST. ITALIAN STYLE",
    "YOUR TABLE IS WAITING": "YOUR TABLE IS WAITING", "Join": "Join", "us.": "us.", "Welcome": "Welcome", "back.": "back.",
    "Create your account and enjoy the experience.": "Create your account and enjoy the experience.", "Sign in to continue your experience.": "Sign in to continue your experience.",
    "Email address": "Email address", "Password": "Password", "Remember me": "Remember me", "Forgot password?": "Forgot password?",
    "Sign In": "Sign In", "OR": "OR", "New to Pizza Pete's?": "New to Pizza Pete's?", "Create an account": "Create an account",
    "Already have an account?": "Already have an account?", "Full name": "Full name", "Confirm password": "Confirm password", "Create Account": "Create Account",
    "your@email.com": "your@email.com", "Enter your password": "Enter your password", "Your full name": "Your full name",
    "Minimum 6 characters": "Minimum 6 characters", "Confirm your password": "Confirm your password",
    "Back to home": "Back to home", "← Back": "← Back", "Mon espace client": "My account", "Bienvenue chez Pizza Pete's !": "Welcome to Pizza Pete's!",
    "Votre navigateur ne supporte pas la vidéo.": "Your browser does not support video.", "English": "English", "Français": "Français", "العربية": "العربية",
    "Dark theme": "Dark theme", "Light theme": "Light theme", "Close navigation": "Close navigation", "Open navigation": "Open navigation",
    "Produit retiré des favoris": "Removed from favorites", "Ajouté à vos favoris !": "Added to your favorites!", "Tous les produits": "All products",
    "Diminuer la quantité": "Decrease quantity", "Augmenter la quantité": "Increase quantity", "Search products...": "Search products...",
    "pizza dough": "pizza dough", " sauce": " sauce", "Échec": "Failed",
    "THE CLASSIC": "THE CLASSIC", "THE ORIGINAL": "THE ORIGINAL", "THE REFRESHER": "THE REFRESHER",
    "AUTHENTIC ITALIAN TASTE": "AUTHENTIC ITALIAN TASTE", "YOUR ITALIAN SELECTION": "YOUR ITALIAN SELECTION",
    "Continuer ma commande": "Continue shopping", "CONTINUER MA COMMANDE": "CONTINUE SHOPPING",
    "Vider le panier": "Clear cart", "YOUR CART": "YOUR CART", "Ajouter ": "Add ", " au panier": " to cart",
    " ajouté au panier !": " added to cart!", "Produit supprimé du panier": "Item removed from cart",
    "Image indisponible : ": "Image unavailable: ", "Choose the flavor you love.": "Choose the flavor you love.",
    "Ajouter aux favoris": "Add to favorites", "Retirer des favoris": "Remove from favorites", "Ajouter": "Add", "Remove": "Remove",
    "THE PIZZAS.": "THE PIZZAS.", "THE DRINKS.": "THE DRINKS.", "THE EXTRAS.": "THE EXTRAS.", "THE DESSERTS.": "THE DESSERTS.", "THE OFFERS.": "THE OFFERS.",
    "THE SECRET\nIS IN THE\n": "THE SECRET\nIS IN THE\n", "PIZZA PETE'S  ·  GOOD PIZZA. GOOD MOOD.  ·  © 2026": "PIZZA PETE'S  ·  GOOD PIZZA. GOOD MOOD.  ·  © 2026",
    "Create a pizza that is uniquely yours.": "Create a pizza that is uniquely yours.",
    "Tomate, mozzarella, basilic frais et huile d'olive.": "Tomato, mozzarella, fresh basil and olive oil.",
    "Mozzarella, sauce tomate et salami épicé.": "Mozzarella, tomato sauce and spicy salami.",
    "Burrata crémeuse, tomates et basilic frais.": "Creamy burrata, tomatoes and fresh basil.",
    "Champignons, jambon, olives et mozzarella.": "Mushrooms, ham, olives and mozzarella.",
    "Une combinaison généreuse de quatre fromages.": "A generous blend of four cheeses.", "Tomate, anchois, câpres et olives.": "Tomato, anchovies, capers and olives.",
    "Une pizza raffinée aux saveurs délicates de truffe.": "A refined pizza with delicate truffle flavors.",
    "Une boisson pétillante aux fruits rouges.": "A sparkling red berry drink.", "Une boisson rafraîchissante à l'orange rouge.": "A refreshing blood orange drink.",
    "Une limonade fraîche au citron et au basilic.": "Fresh lemon and basil lemonade.", "Une boisson délicate à la pêche et au romarin.": "A delicate peach and rosemary drink.",
    "Une portion supplémentaire de mozzarella.": "An extra serving of mozzarella.", "Olives savoureuses.": "Tasty olives.", "Champignons frais.": "Fresh mushrooms.",
    "Le célèbre dessert italien au café et mascarpone.": "The famous Italian coffee and mascarpone dessert.",
    "Pâtisserie italienne croustillante et crémeuse.": "Crisp and creamy Italian pastry.", "Glace italienne onctueuse.": "Smooth Italian gelato.",
    "Produit ajouté !": "Item added!", "Afficher mes favoris": "Show favorites", "PIZZA PETE'S": "PIZZA PETE'S",
    "Loading menu items from the database…": "Loading menu items from the database…",
    "The menu server returned an error. Start the IntelliJ backend on port 8080.": "The menu server returned an error. Start the IntelliJ backend on port 8080.",
    "The PostgreSQL menu is empty. Restart the IntelliJ backend to seed the menu.": "The PostgreSQL menu is empty. Restart the IntelliJ backend to seed the menu.",
    "The database menu items have unsupported categories.": "The database menu items have unsupported categories.",
    "Could not reach the menu database. Start the IntelliJ backend on port 8080 and make sure PostgreSQL is running.": "Could not reach the menu database. Start the IntelliJ backend on port 8080 and make sure PostgreSQL is running.",
  },
  fr: {
    home: "Accueil", menu: "Notre menu", create: "Créer ma pizza", story: "Notre histoire", account: "Mon compte", signIn: "Connexion / Inscription", language: "Langue",
    "Welcome": "Bienvenue", "Great moments.": "De grands moments.", "Good food.": "De bons plats.",
    "Discover the taste of Italy, where every pizza tells a story and every moment becomes special.": "Découvrez le goût de l’Italie, où chaque pizza raconte une histoire et chaque instant devient spécial.",
    "Fresh Ingredients": "Ingrédients frais", "Quality in every bite": "La qualité à chaque bouchée", "Authentic Recipes": "Recettes authentiques",
    "Inspired by Italian tradition": "Inspirées de la tradition italienne", "YOUR TABLE IS WAITING": "VOTRE TABLE VOUS ATTEND",
    "Join": "Rejoignez", "us.": "nous.", "back.": "à nouveau.", "Create your account and enjoy the experience.": "Créez votre compte et profitez de l’expérience.",
    "Sign in to continue your experience.": "Connectez-vous pour continuer.", "Email address": "Adresse e-mail", "Password": "Mot de passe",
    "Remember me": "Se souvenir de moi", "Forgot password?": "Mot de passe oublié ?", "Sign In": "Se connecter", "OR": "OU",
    "New to Pizza Pete's?": "Nouveau chez Pizza Pete's ?", "Create an account": "Créer un compte", "Already have an account?": "Vous avez déjà un compte ?",
    "Full name": "Nom complet", "Confirm password": "Confirmer le mot de passe", "Create Account": "Créer mon compte",
    "your@email.com": "votre@email.com", "Enter your password": "Saisissez votre mot de passe", "Your full name": "Votre nom complet",
    "Minimum 6 characters": "6 caractères minimum", "Confirm your password": "Confirmez votre mot de passe",
    "Back to home": "Retour à l’accueil", "Mon espace client": "Mon espace client", "Bienvenue chez Pizza Pete's !": "Bienvenue chez Pizza Pete's !",
    "THE ART OF REAL PIZZA": "L’ART DE LA VRAIE PIZZA", "NOT JUST": "PAS SEULEMENT", "PASSION.": "DE LA PASSION.",
    "FRESHLY MADE · EVERY DAY": "FAIT FRAIS · CHAQUE JOUR", "SCROLL TO EXPLORE": "DÉFILER POUR EXPLORER", "MADE WITH PASSION — SINCE DAY ONE": "FAIT AVEC PASSION — DEPUIS LE PREMIER JOUR",
    "FRESH INGREDIENTS ✳": "INGRÉDIENTS FRAIS ✳", "ITALIAN PASSION ✳": "PASSION ITALIENNE ✳", "REAL TASTE ✳": "VRAI GOÛT ✳",
    "OUR PHILOSOPHY": "NOTRE PHILOSOPHIE", "THE SECRET": "LE SECRET", "IS IN THE": "EST DANS LES", "DETAILS.": "DÉTAILS.",
    "EXPLORE OUR MENU": "DÉCOUVRIR LE MENU", "FRESHNESS IN MOTION": "LA FRAÎCHEUR EN MOUVEMENT", "REAL FOOD.": "DE VRAIS PRODUITS.",
    "REAL MAGIC.": "DE LA VRAIE MAGIE.", "FRESH TOMATO": "TOMATE FRAÎCHE", "100% PASSION": "100 % PASSION",
    "THE GOOD STUFF": "LES BONNES CHOSES", "MADE TO": "FAIT POUR", "MAKE YOU SMILE.": "VOUS FAIRE SOURIRE.", "VIEW FULL MENU ↗": "VOIR TOUT LE MENU ↗",
    "YOUR NEXT FAVORITE": "VOTRE PROCHAIN COUP DE CŒUR", "HUNGRY FOR MORE?": "ENVIE D’ENCORE ?", "LET'S ORDER": "COMMANDER",
    "GOOD FOOD.": "DE BONS PLATS.", "GOOD MOOD.": "LA BONNE HUMEUR.", "Ajouter aux favoris": "Ajouter aux favoris", "Retirer des favoris": "Retirer des favoris",
    "Tous les produits": "Tous les produits", "Aucun produit trouvé.": "Aucun produit trouvé.", "Search products...": "Rechercher un produit...",
    "Your cart is empty.": "Votre panier est vide.", "Add your favorite creations!": "Ajoutez vos créations préférées !",
    "Items total": "Total produits", "Subtotal": "Sous-total", "Delivery": "Livraison", "unit": "unité",
    "YOUR CREATION": "VOTRE CRÉATION", "● LIVE PREVIEW": "● APERÇU EN DIRECT", "Add your ingredients": "Ajoutez vos ingrédients",
    "Pick your favorite toppings.": "Choisissez vos garnitures préférées.", "YOUR TOTAL": "VOTRE TOTAL", "ADD TO CART →": "AJOUTER AU PANIER →",
    "Create Your Perfect Pizza": "Créez votre pizza idéale", "Choose your dough, your sauce and your favorite ingredients. Your pizza, your rules.": "Choisissez votre pâte, votre sauce et vos ingrédients préférés. Votre pizza, vos règles.",
    "START CREATING": "COMMENCER", "Choose your size": "Choisissez la taille", "Select your pizza size.": "Sélectionnez la taille de votre pizza.",
    "Choose your dough": "Choisissez votre pâte", "Start with your favorite base.": "Commencez par votre base préférée.",
    "Choose your sauce": "Choisissez votre sauce", "Add the flavor you love.": "Ajoutez la saveur que vous aimez.", "Included": "Inclus",
    "Dark theme": "Thème sombre", "Light theme": "Thème clair", "Open navigation": "Ouvrir le menu", "Close navigation": "Fermer le menu",
    "Close cart": "Fermer le panier", "Clear cart": "Vider le panier", "Continue shopping": "Continuer mes achats",
    "THE CLASSIC": "LA CLASSIQUE", "THE ORIGINAL": "L’ORIGINALE", "THE REFRESHER": "LA RAFRAÎCHISSANTE",
    "AUTHENTIC ITALIAN TASTE": "SAVEUR ITALIENNE AUTHENTIQUE", "YOUR ITALIAN SELECTION": "VOTRE SÉLECTION ITALIENNE",
    "Continuer ma commande": "Continuer mes achats", "CONTINUER MA COMMANDE": "CONTINUER MES ACHATS",
    "Vider le panier": "Vider le panier", "YOUR CART": "VOTRE PANIER", "Ajouter ": "Ajouter ", " au panier": " au panier",
    " ajouté au panier !": " ajouté au panier !", "Produit supprimé du panier": "Produit retiré du panier",
    "Image indisponible : ": "Image indisponible : ", "Ajouter aux favoris": "Ajouter aux favoris", "Retirer des favoris": "Retirer des favoris", "Ajouter": "Ajouter", "Remove": "Retirer",
    "THE PIZZAS.": "LES PIZZAS.", "THE DRINKS.": "LES BOISSONS.", "THE EXTRAS.": "LES SUPPLÉMENTS.", "THE DESSERTS.": "LES DESSERTS.", "THE OFFERS.": "LES OFFRES.",
    "THE SECRET\nIS IN THE\n": "LE SECRET\nEST DANS LES\n", "PIZZA PETE'S  ·  GOOD PIZZA. GOOD MOOD.  ·  © 2026": "PIZZA PETE'S  ·  BONNE PIZZA. BONNE HUMEUR.  ·  © 2026",
    "Item added!": "Produit ajouté !", "Removed from favorites": "Retiré des favoris", "Added to your favorites!": "Ajouté à vos favoris !",
    "Decrease quantity": "Diminuer la quantité", "Increase quantity": "Augmenter la quantité", "Your browser does not support video.": "Votre navigateur ne supporte pas la vidéo.",
    "Loading menu items from the database…": "Chargement des plats depuis la base de données…",
    "The menu server returned an error. Start the IntelliJ backend on port 8080.": "Le serveur du menu a renvoyé une erreur. Démarrez le backend IntelliJ sur le port 8080.",
    "The PostgreSQL menu is empty. Restart the IntelliJ backend to seed the menu.": "Le menu PostgreSQL est vide. Redémarrez le backend IntelliJ pour ajouter les plats.",
    "The database menu items have unsupported categories.": "Les catégories des plats en base ne sont pas reconnues.",
    "Could not reach the menu database. Start the IntelliJ backend on port 8080 and make sure PostgreSQL is running.": "Base de données inaccessible. Démarrez le backend IntelliJ sur le port 8080 et vérifiez PostgreSQL.",
  },
  ar: {
    home: "الرئيسية", menu: "قائمة الطعام", create: "اصنع البيتزا", story: "قصتنا", account: "حسابي", signIn: "دخول / إنشاء حساب", language: "اللغة",
    "THE ART OF REAL PIZZA": "فن البيتزا الأصلية", "NOT JUST": "ليست مجرد", "PIZZA.": "بيتزا.", "PASSION.": "بل شغف.",
    "Des ingrédients frais. Une pâte artisanale. Une expérience qui se déguste avec les yeux.": "مكونات طازجة وعجين يدوي وتجربة تُمتع العين قبل المذاق.",
    "DÉCOUVRIR LE MENU": "اكتشف القائمة", "CRÉER MA PIZZA": "اصنع البيتزا", "FRESHLY MADE · EVERY DAY": "طازجة كل يوم",
    "MADE WITH PASSION — SINCE DAY ONE": "صُنعت بشغف منذ اليوم الأول", "SCROLL TO EXPLORE": "مرر للاستكشاف",
    "FRESH INGREDIENTS ✳": "مكونات طازجة ✳", "ITALIAN PASSION ✳": "شغف إيطالي ✳", "REAL TASTE ✳": "مذاق أصيل ✳",
    "OUR PHILOSOPHY": "فلسفتنا", "THE SECRET": "السر", "IS IN THE": "يكمن في", "DETAILS.": "التفاصيل.",
    "Chaque ingrédient a son importance. Nous sélectionnons des produits frais pour créer des pizzas généreuses, gourmandes et pleines de caractère.": "لكل مكون أهميته. نختار منتجات طازجة لنصنع بيتزا سخية ولذيذة وغنية بالنكهة.",
    "EXPLORE OUR MENU": "استكشف قائمتنا", "01 / FRESHNESS": "٠١ / الطزاجة", "FRESHNESS IN MOTION": "الطزاجة في حركة",
    "REAL FOOD.": "مكونات حقيقية.", "REAL MAGIC.": "سحر حقيقي.", "La fraîcheur prend vie, ingrédient après ingrédient.": "تنبض الطزاجة بالحياة مع كل مكون.",
    "FRESH TOMATO": "طماطم طازجة", "100% PASSION": "شغف ١٠٠٪", "01 — SELECT": "٠١ — اختر", "02 — PREPARE": "٠٢ — حضّر", "03 — ENJOY": "٠٣ — استمتع",
    "THE GOOD STUFF": "ألذ الاختيارات", "MADE TO": "صُنعت كي", "MAKE YOU SMILE.": "ترسم ابتسامتك.", "VIEW FULL MENU ↗": "عرض القائمة كاملة ↗",
    "Margherita": "مارغريتا", "Tomate · Mozzarella · Basilic": "طماطم · موزاريلا · ريحان", "Capricciosa": "كابريتشوزا",
    "Une combinaison généreuse et savoureuse.": "مزيج غني وشهي.", "Berry Fizz": "بيري فيز", "Une touche fruitée et rafraîchissante.": "لمسة فاكهية منعشة.",
    "YOUR NEXT FAVORITE": "اختيارك المفضل القادم", "HUNGRY FOR MORE?": "هل ترغب بالمزيد؟", "LET'S ORDER": "اطلب الآن",
    "GOOD FOOD.": "طعام شهي.", "GOOD MOOD.": "مزاج رائع.", "IL NOSTRO MENU": "قائمتنا", "DISCOVER OUR": "اكتشف", "DELICIOUS WORLD.": "عالمنا الشهي.",
    "Choisissez votre prochaine expérience gourmande.": "اختر تجربتك الشهية القادمة.", "THE": "قسم", "TOUT": "الكل", "PIZZAS": "بيتزا",
    "DRINKS": "مشروبات", "EXTRAS": "إضافات", "DESSERTS": "حلويات", "OFFERS": "عروض", "OUR SIGNATURES": "أطباقنا المميزة",
    "La vera passione italiana.": "الشغف الإيطالي الأصيل.", "FRESH MOMENTS": "لحظات منعشة", "Une touche de fraîcheur.": "لمسة من الانتعاش.",
    "EXTRA LOVE": "إضافات بحب", "La petite touche en plus.": "لمسة إضافية صغيرة.", "SWEET MOMENTS": "لحظات حلوة",
    "Une fin délicieusement italienne.": "ختام إيطالي شهي.", "SPECIAL EXPERIENCES": "تجارب مميزة", "Plus de plaisir à partager.": "متعة أكبر للمشاركة.",
    "TASTE": "تذوق", "THE MAGIC.": "السحر.", "YOUR ITALIAN MOMENT STARTS HERE": "لحظتك الإيطالية تبدأ هنا",
    "ORDER YOUR FAVORITE ↗": "اطلب طبقك المفضل ↗", "Aucun produit trouvé.": "لم يتم العثور على منتجات.", "Rechercher un produit...": "ابحث عن منتج...",
    "Ajouter aux favoris": "أضف إلى المفضلة", "Retirer des favoris": "أزل من المفضلة", "Favoris": "المفضلة", "Tous les produits": "كل المنتجات",
    "Afficher mes favoris": "عرض المفضلة", "Panier": "السلة", "Ouvrir le panier": "افتح السلة", "Fermer le panier": "أغلق السلة",
    "Vider le panier": "إفراغ السلة", "Continuer ma commande": "متابعة التسوق", "Votre panier est vide": "سلتك فارغة",
    "Ajoutez vos créations préférées !": "أضف اختياراتك المفضلة!", "Total produits": "مجموع المنتجات", "Sous-total": "المجموع الفرعي", "Livraison": "التوصيل",
    "Mon panier": "سلتي", "ORDER NOW  →": "اطلب الآن ←", "unité": "للوحدة", "Pizza Creator": "صانع البيتزا",
    "Build a pizza that is uniquely yours.": "اصنع بيتزا تناسب ذوقك.", "Reset": "إعادة ضبط", "YOUR CREATION": "ابتكارك",
    "● LIVE PREVIEW": "● معاينة مباشرة", "Add your ingredients": "أضف مكوناتك", "Pick your favorite toppings.": "اختر الإضافات التي تحبها.",
    "YOUR TOTAL": "الإجمالي", "ADD TO CART →": "أضف إلى السلة ←", "Create Your Perfect Pizza": "اصنع البيتزا المثالية",
    "Choose your dough, your sauce and your favorite ingredients. Your pizza, your rules.": "اختر العجين والصلصة ومكوناتك المفضلة. بيتزتك على طريقتك.",
    "START CREATING": "ابدأ التحضير", "Choose your size": "اختر الحجم", "Select your pizza size.": "حدد حجم البيتزا.",
    "Choose your dough": "اختر العجين", "Start with your favorite base.": "ابدأ بالقاعدة التي تفضلها.", "Choose your sauce": "اختر الصلصة",
    "Add the flavor you love.": "أضف النكهة التي تحبها.", "Included": "مشمول", "Small": "صغير", "Medium": "متوسط", "Large": "كبير",
    "Classic": "كلاسيكي", "Thin": "رقيق", "Cheese crust": "حواف محشوة بالجبن", "Tomato": "طماطم", "Cream": "كريمة", "Pesto": "بيستو",
    "AUTHENTIC ITALIAN EXPERIENCE": "تجربة إيطالية أصيلة", "Good food.": "طعام شهي.", "Great moments.": "لحظات رائعة.",
    "Discover the taste of Italy, where every pizza tells a story and every moment becomes special.": "اكتشف مذاق إيطاليا، حيث تحكي كل بيتزا قصة وتصبح كل لحظة مميزة.",
    "Fresh Ingredients": "مكونات طازجة", "Quality in every bite": "جودة في كل لقمة", "Authentic Recipes": "وصفات أصيلة",
    "Inspired by Italian tradition": "مستوحاة من التقاليد الإيطالية", "MADE WITH PASSION": "صُنعت بشغف", "EST. ITALIAN STYLE": "بأسلوب إيطالي",
    "YOUR TABLE IS WAITING": "طاولتك بانتظارك", "Join": "انضم", "us.": "إلينا.", "Welcome": "مرحباً", "back.": "بعودتك.",
    "Create your account and enjoy the experience.": "أنشئ حسابك واستمتع بالتجربة.", "Sign in to continue your experience.": "سجل الدخول لمتابعة تجربتك.",
    "Email address": "البريد الإلكتروني", "Password": "كلمة المرور", "Remember me": "تذكرني", "Forgot password?": "نسيت كلمة المرور؟",
    "Sign In": "تسجيل الدخول", "OR": "أو", "New to Pizza Pete's?": "جديد لدى بيتزا بيت؟", "Create an account": "أنشئ حساباً",
    "Already have an account?": "لديك حساب بالفعل؟", "Full name": "الاسم الكامل", "Confirm password": "تأكيد كلمة المرور",
    "Create Account": "إنشاء الحساب", "your@email.com": "بريدك@example.com", "Enter your password": "أدخل كلمة المرور",
    "Your full name": "اسمك الكامل", "Minimum 6 characters": "٦ أحرف على الأقل", "Confirm your password": "أكد كلمة المرور",
    "Back to home": "العودة للرئيسية", "← Back": "← رجوع", "Mon espace client": "حسابي", "Bienvenue chez Pizza Pete's !": "مرحباً بك في بيتزا بيت!",
    "Dark theme": "الوضع الداكن", "Light theme": "الوضع الفاتح", "Open navigation": "افتح القائمة", "Close navigation": "أغلق القائمة",
    "THE CLASSIC": "الكلاسيكية", "THE ORIGINAL": "الأصلية", "THE REFRESHER": "المنعشة",
    "AUTHENTIC ITALIAN TASTE": "مذاق إيطالي أصيل", "YOUR ITALIAN SELECTION": "اختياراتك الإيطالية",
    "Continuer ma commande": "متابعة التسوق", "CONTINUER MA COMMANDE": "متابعة التسوق", "Vider le panier": "إفراغ السلة",
    "YOUR CART": "سلتك", "Ajouter ": "أضف ", " au panier": " إلى السلة", " ajouté au panier !": " أُضيف إلى السلة!",
    "Ajouter aux favoris": "أضف إلى المفضلة", "Retirer des favoris": "أزل من المفضلة", "Ajouter": "أضف", "Remove": "إزالة",
    "THE PIZZAS.": "البيتزا.", "THE DRINKS.": "المشروبات.", "THE EXTRAS.": "الإضافات.", "THE DESSERTS.": "الحلويات.", "THE OFFERS.": "العروض.",
    "THE SECRET\nIS IN THE\n": "السر\nيكمن في\n", "PIZZA PETE'S  ·  GOOD PIZZA. GOOD MOOD.  ·  © 2026": "بيتزا بيت · بيتزا شهية ومزاج رائع · © ٢٠٢٦",
    "Produit supprimé du panier": "تم حذف المنتج من السلة", "Image indisponible : ": "الصورة غير متاحة: ",
    "Close cart": "أغلق السلة", "Clear cart": "إفراغ السلة", "Continue shopping": "متابعة التسوق", "Item added!": "تمت إضافة المنتج!",
    "Removed from favorites": "تمت الإزالة من المفضلة", "Added to your favorites!": "تمت الإضافة إلى المفضلة!",
    "Decrease quantity": "تقليل الكمية", "Increase quantity": "زيادة الكمية", "Your browser does not support video.": "متصفحك لا يدعم الفيديو.",
    "Produit retiré des favoris": "تمت الإزالة من المفضلة", "Ajouté à vos favoris !": "تمت الإضافة إلى المفضلة!",
    "Tomate, mozzarella, basilic frais et huile d'olive.": "طماطم وموزاريلا وريحان طازج وزيت زيتون.",
    "Mozzarella, sauce tomate et salami épicé.": "موزاريلا وصلصة طماطم وسلامي حار.", "Burrata crémeuse, tomates et basilic frais.": "بوراتا كريمية وطماطم وريحان طازج.",
    "Champignons, jambon, olives et mozzarella.": "فطر ولحم وزيتون وموزاريلا.", "Une combinaison généreuse de quatre fromages.": "مزيج غني من أربعة أنواع جبن.",
    "Tomate, anchois, câpres et olives.": "طماطم وأنشوفة وكَبَر وزيتون.", "Une pizza raffinée aux saveurs délicates de truffe.": "بيتزا راقية بنكهة الكمأة الرقيقة.",
    "Une boisson pétillante aux fruits rouges.": "مشروب فوار بالتوت الأحمر.", "Une boisson rafraîchissante à l'orange rouge.": "مشروب منعش بالبرتقال الأحمر.",
    "Une limonade fraîche au citron et au basilic.": "ليمونادة طازجة بالليمون والريحان.", "Une boisson délicate à la pêche et au romarin.": "مشروب خوخ وإكليل الجبل.",
    "Une portion supplémentaire de mozzarella.": "كمية إضافية من الموزاريلا.", "Olives savoureuses.": "زيتون شهي.", "Champignons frais.": "فطر طازج.",
    "Le célèbre dessert italien au café et mascarpone.": "حلوى إيطالية شهيرة بالقهوة والماسكاربوني.",
    "Pâtisserie italienne croustillante et crémeuse.": "معجنات إيطالية مقرمشة وكريمية.", "Glace italienne onctueuse.": "جيلاتو إيطالي ناعم.",
    "English": "English", "Français": "Français", "العربية": "العربية",
    "PIZZA PETE'S EXPERIENCE": "تجربة بيتزا بيت", "Select your pizza size.": "حدد حجم البيتزا",
    "Choose your dough": "اختر العجين", "Choose your sauce": "اختر الصلصة", "Add your ingredients": "أضف مكوناتك",
    "Pick your favorite toppings.": "اختر الإضافات المفضلة", "Build a pizza that is uniquely yours.": "اصنع بيتزا تناسب ذوقك",
    "Reset": "إعادة ضبط", "Start with your favorite base.": "ابدأ بالقاعدة المفضلة", "Add the flavor you love.": "أضف النكهة التي تحبها",
    "Included": "مشمول", "Small": "صغير", "Medium": "متوسط", "Large": "كبير", "Classic": "كلاسيكي", "Thin": "رقيق",
    "Cheese crust": "حواف محشوة بالجبن", "Tomato": "طماطم", "Cream": "كريمة", "Pesto": "بيستو",
    "Full name": "الاسم الكامل", "Confirm password": "تأكيد كلمة المرور", "Minimum 6 characters": "٦ أحرف على الأقل",
    "Confirm your password": "أكد كلمة المرور", "your@email.com": "بريدك@example.com", "Enter your password": "أدخل كلمة المرور",
    "Remember me": "تذكرني", "Forgot password?": "نسيت كلمة المرور؟", "Create Account": "إنشاء الحساب", "Sign In": "تسجيل الدخول",
    "Already have an account?": "لديك حساب بالفعل؟", "New to Pizza Pete's?": "جديد لدى بيتزا بيت؟", "Create an account": "أنشئ حساباً",
    "Discover the taste of Italy, where every pizza tells a story and every moment becomes special.": "اكتشف مذاق إيطاليا، حيث تحكي كل بيتزا قصة وتصبح كل لحظة مميزة.",
    "Fresh Ingredients": "مكونات طازجة", "Quality in every bite": "جودة في كل لقمة", "Authentic Recipes": "وصفات أصيلة",
    "Inspired by Italian tradition": "مستوحاة من التقاليد الإيطالية", "YOUR TABLE IS WAITING": "طاولتك بانتظارك",
    "Sign in to continue your experience.": "سجل الدخول لمتابعة تجربتك.", "Create your account and enjoy the experience.": "أنشئ حسابك واستمتع بالتجربة.",
    "Good food.": "طعام شهي.", "Great moments.": "لحظات رائعة.", "Back to home": "العودة للرئيسية",
    "Your cart is empty.": "سلتك فارغة.", "Add your favorite creations!": "أضف اختياراتك المفضلة!",
    "FRESH TOMATO": "طماطم طازجة", "100% PASSION": "شغف ١٠٠٪", "THE CLASSIC": "الكلاسيكية",
    "THE ORIGINAL": "الأصلية", "THE REFRESHER": "المنعشة", "FRESH INGREDIENTS": "مكونات طازجة",
    "AUTHENTIC ITALIAN TASTE": "مذاق إيطالي أصيل", "YOUR ITALIAN SELECTION": "اختياراتك الإيطالية",
    "Loading menu items from the database…": "جارٍ تحميل أصناف القائمة من قاعدة البيانات…",
    "The menu server returned an error. Start the IntelliJ backend on port 8080.": "حدث خطأ في خادم القائمة. شغّل الخادم من IntelliJ على المنفذ 8080.",
    "The PostgreSQL menu is empty. Restart the IntelliJ backend to seed the menu.": "قائمة PostgreSQL فارغة. أعد تشغيل خادم IntelliJ لإضافة الأصناف.",
    "The database menu items have unsupported categories.": "تصنيفات أصناف القائمة غير معروفة.",
    "Could not reach the menu database. Start the IntelliJ backend on port 8080 and make sure PostgreSQL is running.": "تعذر الاتصال بقاعدة بيانات القائمة. شغّل خادم IntelliJ على المنفذ 8080 وتأكد من تشغيل PostgreSQL.",
  },
};

const accountAndAdminEntries = {
  fr: {
    "FINAL STEP": "DERNIÈRE ÉTAPE", "Delivery details": "Coordonnées de livraison", "Tell us where to deliver your order.": "Indiquez où livrer votre commande.", "Delivery location": "Adresse de livraison", "Street, building, area": "Rue, immeuble, quartier", "Delivery phone": "Téléphone de livraison", "Phone number": "Numéro de téléphone", "Delivery notes (optional)": "Instructions de livraison (facultatif)", "Apartment, floor, or helpful directions": "Appartement, étage ou indications utiles", "Cancel": "Annuler", "Confirm order": "Confirmer la commande", "Enter your delivery location.": "Saisissez l’adresse de livraison.", "Enter a valid phone number.": "Saisissez un numéro de téléphone valide.",    "My account": "Mon compte", "Previous orders": "Commandes précédentes", "orders": "commandes", "No previous orders yet.": "Aucune commande précédente.",
    "Your completed and active orders will appear here.": "Vos commandes en cours et terminées apparaîtront ici.", "Refresh order history": "Actualiser l’historique", "Sign out": "Se déconnecter", "Welcome back": "Bon retour",
    "Admin dashboard": "Tableau de bord administrateur", "Live overview of orders, sales and delivery operations.": "Vue en direct des commandes, ventes et livraisons.", "WORKSPACE": "ESPACE DE TRAVAIL", "Overview": "Vue d’ensemble", "Orders": "Commandes", "Team access": "Accès équipe", "API connected": "API connectée",
    "Gross sales": "Ventes brutes", "Delivered": "Livrées", "Total orders": "Total des commandes", "Average order": "Commande moyenne", "Needs attention": "À traiter", "in kitchen": "en cuisine", "Out for delivery": "En livraison", "delivery users": "livreurs",
    "LAST 7 DAYS": "7 DERNIERS JOURS", "Sales activity": "Activité des ventes", "Revenue over the last seven days": "Revenus des sept derniers jours", "ORDER FLOW": "FLUX DES COMMANDES", "Orders by status": "Commandes par statut", "No orders yet.": "Aucune commande pour le moment.",
    "FULFILMENT": "EXÉCUTION", "Order management": "Gestion des commandes", "Refresh": "Actualiser", "Order": "Commande", "Customer / delivery": "Client / livraison", "Placed": "Passée le", "Total": "Total", "Status": "Statut", "Delivery user": "Livreur", "Unassigned": "Non attribué",
    "ACCESS CONTROL": "GESTION DES ACCÈS", "Customer and delivery accounts": "Comptes clients et livreurs", "customers": "clients", "drivers": "livreurs", "Name": "Nom", "Email": "E-mail", "Phone": "Téléphone", "Role": "Rôle", "Customer": "Client", "Delivery": "Livreur", "Admin": "Admin", "Pizza Pete's operations": "Opérations Pizza Pete’s", "Unable to load the admin dashboard.": "Impossible de charger le tableau de bord.",
    "Retry": "Réessayer", "Sign in / Create account": "Connexion / inscription",
    "Could not verify your saved login.": "Impossible de vérifier votre session enregistrée.",
    "The Pizza Pete server took too long to respond. Start the IntelliJ backend on port 8080.": "Le serveur Pizza Pete tarde à répondre. Démarrez le backend IntelliJ sur le port 8080.",
    "Cannot reach the Pizza Pete server. Check that IntelliJ is running on port 8080.": "Serveur Pizza Pete inaccessible. Vérifiez qu’IntelliJ fonctionne sur le port 8080.",
    "Add profile photo": "Ajouter une photo de profil", "Change profile photo": "Changer la photo de profil", "Profile photo": "Photo de profil", "Uploading…": "Envoi en cours…", "Choose a JPEG, PNG, or WebP image smaller than 5 MB.": "Choisissez une image JPEG, PNG ou WebP de moins de 5 Mo.", "Photo must be under 5 MB.": "La photo doit faire moins de 5 Mo.",
    "Email or password is incorrect.": "Adresse e-mail ou mot de passe incorrect.", "This email is already registered.": "Cette adresse e-mail est déjà inscrite.",
    "Prosciutto e Rucola": "Jambon cru et roquette", "Italian ham, peppery rocket, parmesan and mozzarella.": "Jambon italien, roquette, parmesan et mozzarella.",
    "Ortolana": "Ortolana", "Roasted seasonal vegetables, tomato and mozzarella.": "Légumes de saison rôtis, tomate et mozzarella.", "Marinara": "Marinara", "Tomato, garlic, oregano and extra-virgin olive oil.": "Tomate, ail, origan et huile d’olive vierge extra.",
    "Romana Thin": "Romana fine", "Crisp thin crust with tomato, mozzarella and basil.": "Pâte fine et croustillante, tomate, mozzarella et basilic.", "Salsiccia e Funghi": "Saucisse et champignons", "Italian sausage, mushrooms and melted mozzarella.": "Saucisse italienne, champignons et mozzarella fondue.",
    "Limone e Menta": "Citron et menthe", "Fresh lemon soda with a cool hint of mint.": "Soda citron frais et pointe de menthe.", "Cedrata": "Cedrata", "Bright Italian citrus soda served chilled.": "Soda italien aux agrumes servi frais.", "Acqua Frizzante": "Eau pétillante", "Chilled sparkling mineral water.": "Eau minérale pétillante bien fraîche.",
    "Extra Fresh Basil": "Basilic frais", "A fragrant handful of fresh basil leaves.": "Une poignée parfumée de basilic frais.", "Chili Oil": "Huile pimentée", "A little Italian chili oil for extra warmth.": "Une touche d’huile pimentée italienne.", "Garlic Focaccia": "Focaccia à l’ail", "Warm baked focaccia brushed with garlic oil.": "Focaccia chaude badigeonnée d’huile à l’ail.",
    "Affogato": "Affogato", "Vanilla gelato finished with a shot of espresso.": "Glace vanille nappée d’un espresso.", "Chocolate Fondant": "Fondant au chocolat", "Warm chocolate cake with a soft centre.": "Gâteau au chocolat chaud au cœur fondant.", "Lemon Tart": "Tarte au citron", "A bright lemon tart with a crisp pastry shell.": "Tarte au citron frais et pâte croustillante.",
    "Lunch for Two": "Déjeuner à deux", "Two signature pizzas and two refreshing drinks.": "Deux pizzas signatures et deux boissons fraîches.", "Weekend Feast": "Festin du week-end", "Three pizzas, four drinks and a dessert to share.": "Trois pizzas, quatre boissons et un dessert à partager."
  },
  ar: {
    "FINAL STEP": "الخطوة الأخيرة", "Delivery details": "بيانات التوصيل", "Tell us where to deliver your order.": "أدخل عنوان توصيل طلبك.", "Delivery location": "عنوان التوصيل", "Street, building, area": "الشارع والمبنى والمنطقة", "Delivery phone": "هاتف التوصيل", "Phone number": "رقم الهاتف", "Delivery notes (optional)": "ملاحظات التوصيل (اختياري)", "Apartment, floor, or helpful directions": "الشقة أو الطابق أو إرشادات إضافية", "Cancel": "إلغاء", "Confirm order": "تأكيد الطلب", "Enter your delivery location.": "أدخل عنوان التوصيل.", "Enter a valid phone number.": "أدخل رقم هاتف صحيحاً.",    "My account": "حسابي", "Previous orders": "الطلبات السابقة", "orders": "طلبات", "No previous orders yet.": "لا توجد طلبات سابقة بعد.",
    "Your completed and active orders will appear here.": "ستظهر طلباتك السابقة والحالية هنا.", "Refresh order history": "تحديث سجل الطلبات", "Sign out": "تسجيل الخروج", "Welcome back": "مرحباً بعودتك",
    "Admin dashboard": "لوحة تحكم الإدارة", "Live overview of orders, sales and delivery operations.": "متابعة مباشرة للطلبات والمبيعات والتوصيل.", "WORKSPACE": "مساحة العمل", "Overview": "نظرة عامة", "Orders": "الطلبات", "Team access": "إدارة الفريق", "API connected": "واجهة API متصلة",
    "Gross sales": "إجمالي المبيعات", "Delivered": "تم تسليمها", "Total orders": "إجمالي الطلبات", "Average order": "متوسط قيمة الطلب", "Needs attention": "تحتاج إلى متابعة", "in kitchen": "في المطبخ", "Out for delivery": "قيد التوصيل", "delivery users": "مندوبي التوصيل",
    "LAST 7 DAYS": "آخر ٧ أيام", "Sales activity": "نشاط المبيعات", "Revenue over the last seven days": "الإيرادات خلال آخر سبعة أيام", "ORDER FLOW": "حالة الطلبات", "Orders by status": "الطلبات حسب الحالة", "No orders yet.": "لا توجد طلبات بعد.",
    "FULFILMENT": "تنفيذ الطلبات", "Order management": "إدارة الطلبات", "Refresh": "تحديث", "Order": "الطلب", "Customer / delivery": "العميل / التوصيل", "Placed": "تاريخ الطلب", "Total": "الإجمالي", "Status": "الحالة", "Delivery user": "مندوب التوصيل", "Unassigned": "غير مسند",
    "ACCESS CONTROL": "إدارة الوصول", "Customer and delivery accounts": "حسابات العملاء والتوصيل", "customers": "عملاء", "drivers": "مندوبو توصيل", "Name": "الاسم", "Email": "البريد الإلكتروني", "Phone": "الهاتف", "Role": "الدور", "Customer": "عميل", "Delivery": "مندوب توصيل", "Admin": "مشرف", "Pizza Pete's operations": "عمليات بيتزا بيت", "Unable to load the admin dashboard.": "تعذر تحميل لوحة الإدارة.",
    "Retry": "إعادة المحاولة", "Sign in / Create account": "تسجيل الدخول / إنشاء حساب",
    "Could not verify your saved login.": "تعذر التحقق من تسجيل دخولك المحفوظ.",
    "The Pizza Pete server took too long to respond. Start the IntelliJ backend on port 8080.": "استغرق خادم بيتزا بيت وقتاً طويلاً. شغّل الخادم الخلفي في IntelliJ على المنفذ 8080.",
    "Cannot reach the Pizza Pete server. Check that IntelliJ is running on port 8080.": "تعذر الاتصال بخادم بيتزا بيت. تأكد من تشغيل IntelliJ على المنفذ 8080.",
    "Add profile photo": "أضف صورة للملف الشخصي", "Change profile photo": "غيّر صورة الملف الشخصي", "Profile photo": "صورة الملف الشخصي", "Uploading…": "جارٍ الرفع…", "Choose a JPEG, PNG, or WebP image smaller than 5 MB.": "اختر صورة JPEG أو PNG أو WebP بحجم أقل من 5 ميغابايت.", "Photo must be under 5 MB.": "يجب أن يكون حجم الصورة أقل من 5 ميغابايت.",
    "Email or password is incorrect.": "البريد الإلكتروني أو كلمة المرور غير صحيحة.", "This email is already registered.": "هذا البريد الإلكتروني مسجل بالفعل.",
    "Prosciutto e Rucola": "بروسكيوتو وجرجير", "Italian ham, peppery rocket, parmesan and mozzarella.": "لحم إيطالي مقدد وجرجير وبارميزان وموزاريلا.",
    "Ortolana": "أورتولانا", "Roasted seasonal vegetables, tomato and mozzarella.": "خضروات موسمية مشوية وطماطم وموزاريلا.", "Marinara": "مارينارا", "Tomato, garlic, oregano and extra-virgin olive oil.": "طماطم وثوم وأوريغانو وزيت زيتون بكر ممتاز.",
    "Romana Thin": "رومانا رقيقة", "Crisp thin crust with tomato, mozzarella and basil.": "عجينة رقيقة مقرمشة مع الطماطم والموزاريلا والريحان.", "Salsiccia e Funghi": "سجق وفطر", "Italian sausage, mushrooms and melted mozzarella.": "سجق إيطالي وفطر وموزاريلا ذائبة.",
    "Limone e Menta": "ليمون ونعناع", "Fresh lemon soda with a cool hint of mint.": "مشروب ليمون منعش بلمسة نعناع.", "Cedrata": "سيدراتا", "Bright Italian citrus soda served chilled.": "مشروب إيطالي منعش بنكهة الحمضيات.", "Acqua Frizzante": "مياه غازية", "Chilled sparkling mineral water.": "مياه معدنية غازية باردة.",
    "Extra Fresh Basil": "ريحان طازج", "A fragrant handful of fresh basil leaves.": "حفنة عطرية من أوراق الريحان الطازجة.", "Chili Oil": "زيت الفلفل الحار", "A little Italian chili oil for extra warmth.": "قليل من زيت الفلفل الإيطالي الحار.", "Garlic Focaccia": "فوكاتشا بالثوم", "Warm baked focaccia brushed with garlic oil.": "فوكاتشا دافئة مدهونة بزيت الثوم.",
    "Affogato": "أفوغاتو", "Vanilla gelato finished with a shot of espresso.": "جيلاتو الفانيليا مع جرعة إسبريسو.", "Chocolate Fondant": "فوندان الشوكولاتة", "Warm chocolate cake with a soft centre.": "كعكة شوكولاتة دافئة بقلب طري.", "Lemon Tart": "تارت الليمون", "A bright lemon tart with a crisp pastry shell.": "تارت ليمون منعش بقشرة مقرمشة.",
    "Lunch for Two": "غداء لشخصين", "Two signature pizzas and two refreshing drinks.": "بيتزتان مميزتان ومشروبان منعشان.", "Weekend Feast": "وليمة نهاية الأسبوع", "Three pizzas, four drinks and a dessert to share.": "ثلاث بيتزات وأربعة مشروبات وحلوى للمشاركة."
  }
};

const LanguageContext = createContext(null);
const attrNames = new Set(["aria-label", "title", "placeholder", "alt"]);

function localizeNode(node, translate) {
  if (typeof node === "string") return translate(node);
  if (Array.isArray(node)) return node.map((child) => localizeNode(child, translate));
  if (!React.isValidElement(node)) return node;
  const props = {};
  for (const [key, value] of Object.entries(node.props)) {
    if (key === "children") props.children = localizeNode(value, translate);
    else if (attrNames.has(key) && typeof value === "string") props[key] = translate(value);
    else if (React.isValidElement(value) || Array.isArray(value)) props[key] = localizeNode(value, translate);
    else props[key] = value;
  }
  return React.cloneElement(node, props);
}

function LocalizedTree({ children }) {
  const { t } = useLanguage();
  return localizeNode(children, t);
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem("pizza-language") || "fr");
  const translate = (value) => {
    if (typeof value !== "string") return value;
    const trimmed = value.trim();
    const dictionary = { ...entries[language], ...accountAndAdminEntries[language] };
    const exact = dictionary[trimmed];
    if (exact) return value.replace(trimmed, exact);
    const phrases = Object.keys(dictionary).filter((key) => key.length > 3).sort((a, b) => b.length - a.length);
    let translated = value;
    for (const source of phrases) translated = translated.replaceAll(source, dictionary[source]);
    return translated;
  };
  window.pizzaTranslate = translate;
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    localStorage.setItem("pizza-language", language);
    window.dispatchEvent(new CustomEvent("pizza-language-change", { detail: language }));
  }, [language]);
  const value = useMemo(() => ({ language, setLanguage, t: translate }), [language]);
  return <LanguageContext.Provider value={value}><LocalizedTree>{children}</LocalizedTree></LanguageContext.Provider>;
}

export function useLanguage() { return useContext(LanguageContext); }

export function LanguageSwitcher({ className = "" }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <label className={`language-switcher ${className}`}>
      <span className="language-icon" aria-hidden="true">◎</span>
      <span className="language-label">{t("language")}</span>
      <select aria-label={t("language")} value={language} onChange={(event) => setLanguage(event.target.value)}>
        <option value="en">EN</option><option value="fr">FR</option><option value="ar">عربي</option>
      </select>
    </label>
  );
}

