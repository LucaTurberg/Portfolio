/**
 * ============================================================
 * FICHIER : Modele_InformationsPersonnelles.js
 * RÔLE : DONNÉES PERSONNELLES ET MOBILITÉ PROFESSIONNELLE
 * Compatible file:// sans localhost
 * ============================================================
 */

(function (globalScope) {
    "use strict";

    // ============================================================
    // RÉCUPÉRATION DES CLASSES
    // ============================================================

    const Classes = globalScope.PortfolioClasses || {};

    const Identite = globalScope.Identite || Classes.Identite;
    const Coordonnees = globalScope.Coordonnees || Classes.Coordonnees;
    const AdresseActuelle = globalScope.AdresseActuelle || Classes.AdresseActuelle;
    const MobiliteProfessionnelle =
        globalScope.MobiliteProfessionnelle || Classes.MobiliteProfessionnelle;
    const Diplomes = globalScope.Diplomes || Classes.Diplomes;
    const Passions = globalScope.Passions || Classes.Passions;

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
    // 1. IDENTITÉ PERSONNELLE
    // ============================================================

    const identite = new Identite(
        "Luca",
        "Turberg",
        "22/09/2004",
        ["Française", "Suisse"]
    );

    // ============================================================
    // 2. COORDONNÉES PERSONNELLES
    // ============================================================

    const coordonnees = new Coordonnees(
        "luca.turberg@outlook.fr",       // À REMPLIR
        "+33 6 59 86 74 72"         // À REMPLIR avec ton numéro
    );

    // ============================================================
    // 3. ADRESSE ACTUELLE
    // ============================================================

    const adresseActuelle = new AdresseActuelle(
        "68260",
        "Kingersheim",
        "France"
    );

    // ============================================================
    // 4. MOBILITÉ PROFESSIONNELLE
    // ============================================================

    const mobilite = new MobiliteProfessionnelle(

        // Lieux de travail acceptés
        [
            "Sur site",
            "Hybride",
            "Télétravail"
        ],

        // Départements autorisés côté français
        [
            "68 - Haut-Rhin"
        ],

        // Régions autorisées
        [
            "Grand Est - Haut-Rhin uniquement",
            "Suisse romande"
        ],

        // Moyens de transport
        [
            "Voiture",
            "Transports en commun",
            "Train"
        ],

        // --------------------------------------------------------
        // ZONES GÉOGRAPHIQUES
        // --------------------------------------------------------

        [
            // ZONE 1
            {
                nom: "Zone 1 - Haut-Rhin",

                centre: "Kingersheim",

                distanceMaxKm: 40,

                type: "rayon",

                paysAutorises: [
                    "France"
                ],

                departementsAutorises: [
                    "68 - Haut-Rhin"
                ],

                regionsAutorisees: [
                    "Grand Est"
                ],

                description:
                    "Rayon de 40 km autour de Kingersheim, " +
                    "dans toutes les directions, limité au Haut-Rhin. " +
            },

            // ZONE 2
            {
                nom: "Zone 2 - Région de Bâle",

                centre: "Centre de Bâle",

                distanceMaxKm: 22,

                type: "rayon",

                paysAutorises: [
                    "Suisse"
                ],

                departementsAutorises: [],

                regionsAutorisees: [
                    "Région de Bâle"
                ],

                description:
                    "Rayon de 22 km autour du centre de Bâle, " +
                    "dans toutes les directions, côté suisse. " +
                    "mais aucune destination n'est imposée."
            },

            // ZONE 3
            {
                nom: "Zone 3 - Suisse romande",

                centre: "Suisse romande",

                distanceMaxKm: 0,

                type: "region",

                paysAutorises: [
                    "Suisse"
                ],

                departementsAutorises: [],

                regionsAutorisees: [
                    "Suisse romande",
                    "Genève",
                    "Vaud",
                    "Neuchâtel",
                    "Fribourg",
                    "Jura",
                    "Valais"
                ],

                description:
                    "Mobilité dans toute la Suisse romande"
            }
        ],

        // Pays autorisés pour la mobilité professionnelle
        [
            "France",
            "Suisse"
        ]
    );

    // ============================================================
    // 5. DIPLÔMES
    // ============================================================

    const diplomes = new Diplomes([
        "BTS SIO — Option SLAM (Solutions Logicielles et Applications Métiers)"
        "Bac Pro Systèmes Numériques — Option C (Réseaux Informatiques et Systèmes Communicants)"
    ]);

    // ============================================================
    // 6. PASSIONS
    // ============================================================

    const passions = new Passions([
        "Développement créatif, jeux vidéo & univers 3D / interactifs",
        "Montage vidéo & création audiovisuelle",
        "Retouche d’images, composition graphique & création visuelle",
        "Musique, rythme & exploration sonore",
        "Nouvelles technologies, architecture logicielle & veille IA"
    ]);

    // ============================================================
    // ASSEMBLAGE DU MODÈLE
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
    // EXPOSITION GLOBALE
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
