```javascript
/**
 * ============================================================
 * FICHIER : Modele_InformationsPersonnelles.js
 * RÔLE : CRÉATION DES OBJETS POO
 * Compatible file:// sans localhost
 * Basé sur Classe_InformationsPersonnelles.js
 * ============================================================
 */

(function (globalScope) {
    "use strict";

    // ============================================================
    // 1. RÉCUPÉRATION DES CLASSES
    // ============================================================

    const Classes = globalScope.PortfolioClasses || {};

    const Identite =
        globalScope.Identite ||
        Classes.Identite ||
        function (prenom, nom, dateNaissance, nationalites) {
            return {
                prenom: prenom || "",
                nom: nom || "",
                dateNaissance: dateNaissance || "",
                nationalites: Array.isArray(nationalites) ? nationalites : []
            };
        };

    const Coordonnees =
        globalScope.Coordonnees ||
        Classes.Coordonnees ||
        function (email, telephone) {
            return {
                email: email || "",
                telephone: telephone || ""
            };
        };

    const AdresseActuelle =
        globalScope.AdresseActuelle ||
        Classes.AdresseActuelle ||
        function (adresse, complement, codePostal, ville, pays) {
            return {
                adresse: adresse || "",
                complement: complement || "",
                codePostal: codePostal || "",
                ville: ville || "",
                pays: pays || ""
            };
        };

    const MobiliteProfessionnelle =
        globalScope.MobiliteProfessionnelle ||
        Classes.MobiliteProfessionnelle ||
        function (
            lieuxDisponibles,
            villes,
            departements,
            regions,
            distanceMaxKm,
            modesDisponibles,
            zonesRayon,
            pays
        ) {
            return {
                lieuxDisponibles: Array.isArray(lieuxDisponibles) ? lieuxDisponibles : [],
                villes: Array.isArray(villes) ? villes : [],
                departements: Array.isArray(departements) ? departements : [],
                regions: Array.isArray(regions) ? regions : [],
                distanceMaxKm: typeof distanceMaxKm === "number" ? distanceMaxKm : 0,
                modesDisponibles: Array.isArray(modesDisponibles) ? modesDisponibles : [],
                zonesRayon: Array.isArray(zonesRayon) ? zonesRayon : [],
                pays: Array.isArray(pays) ? pays : []
            };
        };

    const Diplomes =
        globalScope.Diplomes ||
        Classes.Diplomes ||
        function (liste) {
            return {
                liste: Array.isArray(liste) ? liste : []
            };
        };

    const Passions =
        globalScope.Passions ||
        Classes.Passions ||
        function (liste) {
            return {
                liste: Array.isArray(liste) ? liste : []
            };
        };

    // ============================================================
    // 2. IDENTITÉ PERSONNELLE
    // ============================================================

    const identite = new Identite(
        "",
        "",
        "",
        []
    );

    // ============================================================
    // 3. COORDONNÉES PERSONNELLES
    // ============================================================

    const coordonnees = new Coordonnees(
        "",
        ""
    );

    // ============================================================
    // 4. ADRESSE ACTUELLE
    // ============================================================

    const adresseActuelle = new AdresseActuelle(
        "",
        "",
        "",
        "",
        ""
    );

    // ============================================================
    // 5. MOBILITÉ PROFESSIONNELLE
    // ============================================================

    const mobilite = new MobiliteProfessionnelle(

        // Types de travail acceptés
        [
            "Sur site",
            "Hybride",
            "Télétravail"
        ],

        // Villes couvertes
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

        // Distance générale maximale
        90,

        // Moyens de transport
        [
            "Voiture",
            "Transports en commun",
            "Train"
        ],

        // Zones géographiques indépendantes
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

        // Pays couverts
        [
            "France",
            "Suisse"
        ]
    );

    // ============================================================
    // 6. DIPLÔMES
    // ============================================================

    const diplomes = new Diplomes(
        []
    );

    // ============================================================
    // 7. PASSIONS
    // ============================================================

    const passions = new Passions(
        []
    );

    // ============================================================
    // 8. MODÈLE GLOBAL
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
    // 9. EXPOSITION GLOBALE
    // ============================================================

    globalScope.PortfolioModele = modele;

    globalScope.identite = identite;
    globalScope.coordonnees = coordonnees;
    globalScope.adresseActuelle = adresseActuelle;
    globalScope.mobiliteProfessionnelle = mobilite;
    globalScope.diplomes = diplomes;
    globalScope.passions = passions;

    // Compatibilité CommonJS
    if (typeof module !== "undefined" && module.exports) {
        module.exports = modele;
    }

})(typeof globalThis !== "undefined" ? globalThis : window);
```
