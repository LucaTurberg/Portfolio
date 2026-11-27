/**
 * ============================================================
 * FICHIER : Modele_InformationsPersonnelles.js
 * RÔLE : CRÉATION DES OBJETS POO
 * Compatible file:// sans localhost
 * ============================================================
 */

(function (globalScope) {
    "use strict";

    // ============================================================
    // 1. RÉCUPÉRATION DES CLASSES
    // ============================================================

    const Classes = globalScope.PortfolioClasses || {};

    const Identite = globalScope.Identite || Classes.Identite;
    const Coordonnees = globalScope.Coordonnees || Classes.Coordonnees;
    const AdresseActuelle = globalScope.AdresseActuelle || Classes.AdresseActuelle;
    const MobiliteProfessionnelle = globalScope.MobiliteProfessionnelle || Classes.MobiliteProfessionnelle;
    const Diplomes = globalScope.Diplomes || Classes.Diplomes;
    const Passions = globalScope.Passions || Classes.Passions;

    // ============================================================
    // 2. VÉRIFICATION DES CLASSES
    // ============================================================

    const classesRequises = {
        Identite,
        Coordonnees,
        AdresseActuelle,
        MobiliteProfessionnelle,
        Diplomes,
        Passions
    };

    Object.entries(classesRequises).forEach(([nom, classe]) => {
        if (typeof classe !== "function") {
            throw new Error("Classe introuvable : " + nom);
        }
    });

    // ============================================================
    // 3. IDENTITÉ PERSONNELLE
    // ============================================================

    const identite = new Identite(
        "TON_PRÉNOM",             // À REMPLIR : Prénom
        "TON_NOM",                // À REMPLIR : Nom
        "JJ/MM/AAAA",             // À REMPLIR : Date de naissance
        [
            "Française"            // À REMPLIR : Nationalité(s)
        ]
    );

    // ============================================================
    // 4. COORDONNÉES PERSONNELLES
    // ============================================================

    const coordonnees = new Coordonnees(
        "ton@email.com",          // À REMPLIR : Adresse e-mail
        "+33XXXXXXXXX"            // À REMPLIR : Téléphone avec indicatif
    );

    // ============================================================
    // 5. ADRESSE ACTUELLE
    // ============================================================

    const adresseActuelle = new AdresseActuelle(
        "TON_CODE_POSTAL",        // À REMPLIR : Code postal
        "TA_VILLE",               // À REMPLIR : Ville
        "France"                  // À REMPLIR : Pays
    );

    // ============================================================
    // 6. MOBILITÉ PROFESSIONNELLE
    // ============================================================

    const mobilite = new MobiliteProfessionnelle(

        // Types de travail acceptés
        [
            "Sur site",
            "Hybride",
            "Télétravail"
        ],

        // Villes accessibles
        [
            "Kingersheim",
            "Mulhouse",
            "Colmar",
            "Strasbourg",
            "Bâle",
            "Liesberg",
            "Genève",
            "Lausanne",
            "Neuchâtel",
            "Fribourg",
            "Delémont",
            "Sion"
        ],

        // Départements et territoires
        [
            "68 - Haut-Rhin",
            "67 - Bas-Rhin",
            "Suisse"
        ],

        // Régions
        [
            "Grand Est",
            "Suisse romande"
        ],

        // Distance générale maximale en kilomètres
        90,

        // Moyens de transport
        [
            "Voiture",
            "Transports en commun",
            "Train"
        ],

        // Zones géographiques avec rayons indépendants
        [
            {
                centre: "Kingersheim",
                destination: "Strasbourg",
                distanceMaxKm: 90,
                type: "rayon"
            },
            {
                centre: "Bâle",
                destination: "Liesberg",
                distanceMaxKm: 22,
                type: "rayon"
            }
        ],

        // Pays accessibles
        [
            "France",
            "Suisse"
        ]
    );

    // ============================================================
    // 7. DIPLÔMES
    // ============================================================

    const diplomes = new Diplomes(
        [
            "TON DIPLÔME",          // À REMPLIR : Diplôme obtenu
            // "AUTRE DIPLÔME"      // Ajouter d'autres diplômes si nécessaire
        ]
    );

    // ============================================================
    // 8. PASSIONS
    // ============================================================

    const passions = new Passions(
        [
            "TA PASSION",           // À REMPLIR : Centre d'intérêt
            // "AUTRE PASSION"      // Ajouter d'autres passions si nécessaire
        ]
    );

    // ============================================================
    // 9. CRÉATION DU MODÈLE GLOBAL
    // ============================================================

    const modele = {
        identite,
        coordonnees,
        adresseActuelle,
        mobilite,
        diplomes,
        passions
    };

    // ============================================================
    // 10. EXPOSITION GLOBALE
    // ============================================================

    globalScope.PortfolioModele = modele;

    globalScope.identite = identite;
    globalScope.coordonnees = coordonnees;
    globalScope.adresseActuelle = adresseActuelle;
    globalScope.mobiliteProfessionnelle = mobilite;
    globalScope.diplomes = diplomes;
    globalScope.passions = passions;

    // ============================================================
    // 11. COMPATIBILITÉ COMMONJS
    // ============================================================

    if (typeof module !== "undefined" && module.exports) {
        module.exports = modele;
    }

})(typeof globalThis !== "undefined" ? globalThis : window);
```
