(() => {
    'use strict';

    const CATEGORY_LABELS = {
        java: 'Java / JavaFX',
        web: 'Web / API',
        'data-sys': 'BDD & Système',
        gestion: 'Équipe & Gestion'
    };

    const PROJECTS = [
        {
            id: 'projet11',
            title: 'SAE REST',
            category: 'web',
            image: 'images/rest.png',
            imageAlt: "Schéma d'architecture d'une API REST reliant client, API et base de données",
            imageMode: 'contain-ice',
            tags: ['API REST', 'HTTP', 'GitLab', 'Documentation'],
            summary: "Conception d'une API REST dans le cadre d'une SAÉ, structurée autour de GitLab avec une documentation dédiée.",
            description: "SAE REST est un projet consacré à la conception d'une API REST et à l'organisation d'un projet sur GitLab. Il met en œuvre la structuration d'endpoints, la gestion des requêtes HTTP et la documentation des ressources, avec une orientation claire vers un backend REST maintenable.",
            skills: [
                "Conception d'API REST",
                'Architecture client-serveur',
                'Gestion des requêtes HTTP et des ressources',
                'Documentation de projet',
                'Utilisation de GitLab et de Git'
            ],
            strengths: [
                "Création d'un projet SAÉ dédié aux API REST",
                'Organisation et structuration du code',
                'Rédaction de documentation claire',
                "Intégration d'outils de collaboration GitLab"
            ],
            difficulties: [
                'Choix des conventions REST et des endpoints',
                'Gestion des données et des états',
                'Test des routes et des comportements API',
                "Rédaction du README pour un projet d'équipe"
            ],
            improvements: [
                "Ajouter une interface front-end pour tester l'API",
                "Mettre en place l'authentification et la sécurité",
                'Améliorer les tests automatisés',
                'Documenter plus finement chaque endpoint'
            ],
            conclusion: "Projet SAÉ REST fonctionnel, organisé autour d'une API et d'une bonne gestion de projet sur GitLab. Il démontre une capacité à structurer et documenter un projet backend en respectant les bonnes pratiques REST.",
            link: {
                url: 'https://github.com/Antique06/SAE_REST',
                label: 'Voir sur GitHub',
                type: 'github'
            }
        },
        {
            id: 'projet10',
            title: 'Revolver Reaper',
            category: 'web',
            image: 'images/revolver-reaper.png',
            imageAlt: "Capture d'écran du jeu multijoueur Revolver Reaper dans un univers far-west",
            imageMode: 'cover',
            tags: ['JavaScript', 'Node.js', 'Socket.io', 'HTML/CSS'],
            summary: "Jeu multijoueur 2D de type shoot'em up dans un univers far-west, jouable en temps réel avec ses amis.",
            description: "Revolver Reaper est un jeu multijoueur de type 'shoot them up' dans un univers far-west. En 2D, on peut se déplacer au clavier (Z, Q, S, D ou flèches) ou à la souris (clic droit). Le jeu propose plusieurs ennemis aux comportements distincts : les Bandits (tir en ligne droite), Billy The Kid (maintient ses distances et vise) et John Henry (poursuit le joueur au corps à corps). Il inclut des bonus (fers à cheval vert, rouge et doré), un tableau des meilleurs scores et une difficulté dynamique synchronisée en temps réel via Socket.io.",
            skills: [
                'JavaScript / HTML / CSS',
                'Node.js & Socket.io',
                'Développement multijoueur en temps réel',
                'Architecture client-serveur',
                'Game design et direction artistique'
            ],
            strengths: [
                'Mise en place du système multijoueur fonctionnel',
                'Communication client-serveur robuste via Socket.io',
                'Direction artistique et univers far-west',
                'Difficulté dynamique adaptable au score'
            ],
            difficulties: [
                'Configuration initiale du multijoueur avec Socket.io',
                "Gestion des collisions et du redimensionnement d'écran",
                'Équilibrage de la difficulté des ennemis'
            ],
            improvements: [
                'Meilleure gestion des collisions',
                'Interface utilisateur responsive et adaptative',
                'Modes solo et multijoueur sélectionnables',
                "Plus de variété d'ennemis, de boss et de cartes"
            ],
            conclusion: "Jeu multijoueur fonctionnel et attractif doté d'une direction artistique marquante. La communication en temps réel offre une expérience fluide.",
            link: {
                url: 'https://github.com/Antique06/revolver-reaper',
                label: 'Voir sur GitHub',
                type: 'github'
            }
        },
        {
            id: 'projet9',
            title: 'Mad Maze — Labyrinthe JavaFX',
            category: 'java',
            image: 'images/MadMaze.png',
            imageAlt: "Menu des modes bonus du jeu Mad Maze inspiré de Mad Max",
            imageMode: 'cover',
            tags: ['Java', 'JavaFX', 'MVC', 'Algorithmes'],
            summary: "Jeu de parcours et de génération de labyrinthes en JavaFX sur le thème de Mad Max, avec modes Libre, Progression et bonus.",
            description: "Le but de ce projet était de réaliser un jeu en JavaFX dans lequel il fallait terminer des labyrinthes, sur le thème de Mad Max d'où le nom 'Mad Maze'. Le développement s'est déroulé en deux étapes : une première dédiée au labyrinthe aléatoire et aux modes Libre et Progression, puis une seconde ajoutant la génération de labyrinthes parfaits ainsi que de nouveaux modes bonus (Nuit, Essence, Sortie Multiple, Course, Tempête, Mad Max).",
            skills: [
                'Java',
                'JavaFX',
                'Développement efficace',
                'Qualité du développement et patron MVC'
            ],
            strengths: [
                'Programmation Java',
                "Proposition d'idées pour les modes bonus"
            ],
            difficulties: [
                'Répartition du travail dans le temps',
                'Compréhension du patron MVC'
            ],
            improvements: [
                "Ne pas réaliser toutes les idées d'un seul trait",
                "Analyser à l'avance les patrons de conception requis"
            ],
            conclusion: "Jeu soigné et varié auquel notre groupe prend plaisir à jouer.",
            link: {
                url: 'https://github.com/Antique06/Labyrinthe',
                label: 'Voir sur GitHub',
                type: 'github'
            }
        },
        {
            id: 'projet8',
            title: 'Jeu découverte méthode Agile',
            category: 'java',
            image: 'images/projetAgile.png',
            imageAlt: "Capture d'écran du jeu terminal développé en méthode Agile",
            imageMode: 'cover',
            tags: ['Java', 'Agile', 'Scrum Master', 'Travail en équipe'],
            summary: "Jeu développé en Java en 32 heures sur 4 jours en suivant des sprints Agile encadrés par des experts.",
            description: "Ce projet s'est déroulé en groupe de 5 personnes avec l'accompagnement d'experts de la méthode Agile. Les sprints duraient 1 h 30, suivis de 30 minutes de débriefing d'équipe et d'un retour client. La rotation du rôle de Scrum Master à chaque sprint m'a permis d'expérimenter l'animation d'équipe. Le jeu a été codé en Java en mode terminal sur 32 heures (4 jours) puis testé par des étudiants de première année.",
            skills: [
                'Java',
                'Méthode Agile',
                'Animation / rôle de Scrum Master'
            ],
            strengths: [
                'Programmation Java',
                'Recherche de solutions et correction de bugs'
            ],
            difficulties: [
                'Prise en main du rôle de Scrum Master',
                'Gestion du périmètre par sprint'
            ],
            improvements: [
                'Meilleure organisation avant le lancement des sprints',
                "Coordination des équipes lors du rôle de Scrum Master"
            ],
            conclusion: "Projet attrayant qui a plu aux étudiants de première année lors de leur découverte.",
            link: {
                url: 'https://github.com/Antique06/ProjetAgile',
                label: 'Voir sur GitHub',
                type: 'github'
            }
        },
        {
            id: 'projet7',
            title: 'Vidéo de vulgarisation — La 3D dans le jeu vidéo',
            category: 'gestion',
            image: 'images/imageVideo.png',
            imageAlt: "Aperçu de la vidéo de vulgarisation scientifique sur les débuts de la 3D",
            imageMode: 'cover',
            tags: ['Vulgarisation', 'Montage vidéo', 'Travail en équipe'],
            summary: "Vidéo pédagogique réalisée en équipe retraçant les débuts de la 3D dans le jeu vidéo en moins de 6 minutes.",
            description: "En binôme, nous devions produire une vidéo de vulgarisation sur un thème lié à l'informatique, un événement ou une personnalité marquante. Nous avons choisi les débuts de la 3D dans le jeu vidéo : recherches documentaires, rédaction du script, prise de voix et montage dynamique en respectant une durée maximale de 6 minutes.",
            skills: [
                'Recherche et synthèse',
                'Scénarisation et montage vidéo',
                'Narration pédagogique'
            ],
            strengths: [
                'Recherche et structuration',
                'Qualité du montage'
            ],
            difficulties: [
                'Limiter le contenu pour respecter la durée',
                'Qualité de la prise audio'
            ],
            improvements: [
                'Meilleure préparation des sources audio',
                'Tri plus sélectif des extraits pertinents'
            ],
            conclusion: "Vidéo pédagogique et dynamique : un résultat positif et très formateur.",
            link: {
                url: 'https://drive.google.com/file/d/1GSqUZ42soyj3ZIIh71uPCTgs_c82XtSr/view?usp=drive_link',
                label: 'Voir la vidéo',
                type: 'external'
            }
        },
        {
            id: 'projet6',
            title: 'Gestion de projet — DealHunt',
            category: 'gestion',
            image: 'images/accueilProjet.png',
            imageAlt: "Page d'accueil du projet simulé DealHunt",
            imageMode: 'cover',
            tags: ['Gestion de projet', 'Planification', 'Équipe'],
            summary: "Simulation de création d'entreprise (DealHunt) permettant aux utilisateurs de partager et consulter des bons plans.",
            description: "Réalisé en groupe de quatre, ce projet consistait à simuler la création d'une entreprise. Nous avons imaginé DealHunt, une plateforme de publication et de consultation de bons plans. Structuré en jalons hebdomadaires réalisés pendant les heures dédiées, il a exigé une organisation rigoureuse et le respect constant du calendrier.",
            skills: [
                'Gestion de projet',
                'Planification & sprints',
                "Coordination d'équipe"
            ],
            strengths: [
                'Organisation',
                'Respect des délais'
            ],
            difficulties: [
                'Coordination de plusieurs livrables en parallèle'
            ],
            improvements: [
                'Documentation plus systématique des décisions',
                'Répartition encore plus claire des tâches'
            ],
            conclusion: "Projet de gestion réussi, offrant une expérience riche en coordination et en planification.",
            link: {
                url: 'https://docs.google.com/document/d/1p7ydSfDCiwSJgVhtmm0p1mfEVnddS-hlA7MR35LUXnE/edit?usp=sharing',
                label: 'Consulter le dossier',
                type: 'external'
            }
        },
        {
            id: 'projet5',
            title: 'Exploration algorithmique',
            category: 'java',
            image: 'images/appliJava.png',
            imageAlt: "Interface de l'application JavaFX de gestion de séjours linguistiques",
            imageMode: 'cover',
            tags: ['Java', 'POO', 'JavaFX', 'FXML', 'Figma'],
            summary: "Application JavaFX permettant de gérer et d'apparier des séjours linguistiques entre plusieurs établissements.",
            description: "En trinôme, nous devions créer une application de gestion de séjours linguistiques entre plusieurs établissements : conception des classes métier en Java, maquettage de l'interface sous Figma, puis réalisation et intégration graphique via SceneBuilder et FXML dans JavaFX.",
            skills: [
                'Java / POO',
                'JavaFX & FXML',
                'Maquettage (Figma) et SceneBuilder'
            ],
            strengths: [
                'Architecture Java',
                "Conception d'interface"
            ],
            difficulties: [
                'Intégration entre logique métier et interface graphique'
            ],
            improvements: [
                'Ajout de tests et documentation plus complète'
            ],
            conclusion: "Application complète et fonctionnelle qui a renforcé mes compétences en Java et en développement d'interfaces graphiques.",
            link: {
                url: 'https://github.com/Antique06/ExplorationAlgorithmique',
                label: 'Voir sur GitHub',
                type: 'github'
            }
        },
        {
            id: 'projet4',
            title: 'Plateforme de covoiturage en ligne',
            category: 'web',
            image: 'images/covoiturage.png',
            imageAlt: "Aperçu du site web d'éco-mobilité et covoiturage",
            imageMode: 'cover',
            tags: ['HTML', 'CSS', 'UX / UI', 'QuickMockup'],
            summary: "Site web vitrine mettant en avant les initiatives d'éco-mobilité d'une entreprise avec formulaires interactifs.",
            description: "En binôme, nous avons conçu un site web présentant les actions d'éco-mobilité d'une entreprise. Après une phase de maquettage sur QuickMockup pour valider la direction visuelle, nous avons implémenté la navigation, les formulaires d'inscription et les pages de connexion en HTML/CSS.",
            skills: [
                'HTML & CSS',
                'UX / Maquettage (QuickMockup)',
                'Formulaires et pages de connexion'
            ],
            strengths: [
                'Maquettage et prototypage',
                'Développement front-end'
            ],
            difficulties: [
                'Gestion du visuel et cohérence graphique'
            ],
            improvements: [
                'Soigner davantage le rendu visuel',
                "Améliorer l'accessibilité"
            ],
            conclusion: "Site complet et responsive, livrable conforme au cahier des charges.",
            link: {
                url: 'https://github.com/Antique06/siteSAE',
                label: 'Voir sur GitHub',
                type: 'github'
            }
        },
        {
            id: 'projet3',
            title: 'Introduction aux bases de données',
            category: 'data-sys',
            image: 'images/BDD.png',
            imageAlt: "Schéma ou interface de base de données relationnelle",
            imageMode: 'cover',
            tags: ['SQL', 'PostgreSQL', 'Access', 'Modélisation'],
            summary: "Conception d'une base de données relationnelle et de formulaires pour une banque en ligne, complétée par des requêtes SQL.",
            description: "En binôme sur le thème 'Banque en ligne', nous avons modélisé les tables et leurs relations sous Microsoft Access puis conçu les formulaires d'ajout, de suppression et de consultation. Au second semestre, nous avons rédigé les requêtes SQL de création et d'importation de tables avant de produire le rapport technique final.",
            skills: [
                'Access (conception et formulaires)',
                "SQL (requêtes d'importation et création)",
                'Rédaction de documentation technique'
            ],
            strengths: [
                'Organisation des données et relations',
                'Mise en place de formulaires fonctionnels'
            ],
            difficulties: [
                "Accès aux outils (Microsoft Access requis)",
                'Approfondissement nécessaire en SQL'
            ],
            improvements: [
                "Améliorer l'ergonomie des formulaires",
                'Optimiser les requêtes et index'
            ],
            conclusion: "Base de données finalisée avec rapport complet ; compétences renforcées en SQL et en modélisation.",
            link: null
        },
        {
            id: 'projet2',
            title: "Installation d'une machine virtuelle",
            category: 'data-sys',
            image: 'images/machineVirtuelle.png',
            imageAlt: "Environnement Linux installé sur Oracle VM VirtualBox",
            imageMode: 'cover',
            tags: ['Linux', 'VirtualBox', 'Système', 'Réseau'],
            summary: "Déploiement et configuration complète d'un environnement Linux via Oracle VM VirtualBox.",
            description: "L'objectif était d'installer une machine virtuelle Linux et de maîtriser les paramètres clés d'Oracle VM VirtualBox (ressources, stockage, réseau). Le projet permettait de comprendre les fondamentaux d'installation Linux afin de reproduire un environnement de travail autonome à domicile.",
            skills: [
                'Oracle VM VirtualBox',
                'Installation Linux, partitionnement et gestion disque',
                'Administration système et réseau de base'
            ],
            strengths: [
                'Compréhension pratique de VirtualBox',
                "Création et configuration d'une VM Linux"
            ],
            difficulties: [
                "Choix d'options d'installation initiales",
                "Paramétrage de l'espace disque"
            ],
            improvements: [
                "Mieux préparer les paramètres d'installation",
                'Rédiger une checklist de configuration'
            ],
            conclusion: "Environnement Linux opérationnel et meilleure compréhension des processus d'installation et de maintenance.",
            link: null
        },
        {
            id: 'projet1',
            title: 'Jeu ludo-pédagogique',
            category: 'java',
            image: 'images/jeuLudo.png',
            imageAlt: "Capture d'écran du jeu ludo-pédagogique en IJava",
            imageMode: 'cover',
            tags: ['Java', 'IJava', 'Logique', 'Équipe'],
            summary: "Jeu éducatif à deux joueurs en IJava destiné au public du primaire, mêlant choix d'actions et quiz.",
            description: "Réalisé en IJava (version pédagogique de Java), ce jeu s'adresse aux élèves de primaire. Nous avons d'abord développé la logique métier puis conçu l'aspect visuel et les interactions. Deux joueurs s'affrontent au tour par tour : chacun choisit une action facile ou difficile et doit répondre correctement à une question pour la valider.",
            skills: [
                'Java / IJava (conception orientée objet)',
                "Interface graphique et gestion d'images/événements",
                'Maquettage et itérations visuelles'
            ],
            strengths: [
                'Travail en équipe',
                'Respect des délais',
                'Renforcement de la logique algorithmique'
            ],
            difficulties: [
                'Documentation limitée pour IJava',
                'Configuration locale de IJava'
            ],
            improvements: [
                'Mieux répartir les tâches',
                'Ajouter plus de documentation',
                'Élargir la couverture de tests'
            ],
            conclusion: "Projet réussi : un jeu fonctionnel et pédagogique, très formateur pour la conception logicielle en Java.",
            link: {
                url: 'https://github.com/Antique06/JeuLudoEducatif',
                label: 'Voir sur GitHub',
                type: 'github'
            }
        }
    ];

    const ICONS = {
        github: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
        external: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" x2="21" y1="14" y2="3"></line></svg>',
        arrow: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" x2="19" y1="12" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>'
    };

    const escapeHtml = (str) =>
        String(str).replace(/[&<>"']/g, (ch) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[ch]));

    // Année dynamique
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Rendu des cartes projets
    const projectsGrid = document.getElementById('projectsGrid');
    const countAllEl = document.getElementById('count-all');
    if (countAllEl) countAllEl.textContent = String(PROJECTS.length);

    function renderProjects() {
        if (!projectsGrid) return;
        projectsGrid.innerHTML = PROJECTS.map((p) => {
            const thumbClass = p.imageMode === 'contain-ice' ? 'project-thumb media-contain media-ice' : 'project-thumb';
            const tagsHtml = p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('');
            const linkBtn = p.link
                ? `<a class="ext-link-icon" href="${escapeHtml(p.link.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(p.link.label)} — ${escapeHtml(p.title)}" title="${escapeHtml(p.link.label)}">${ICONS[p.link.type] || ICONS.external}</a>`
                : '';

            return `
                <article id="${escapeHtml(p.id)}" class="card project-card" data-category="${escapeHtml(p.category)}">
                    <div class="${thumbClass}" data-open-project="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="Ouvrir les détails de ${escapeHtml(p.title)}">
                        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" loading="lazy" decoding="async" />
                        <span class="project-cat-badge">${escapeHtml(CATEGORY_LABELS[p.category] || p.category)}</span>
                    </div>
                    <div class="project-body">
                        <h3>${escapeHtml(p.title)}</h3>
                        <p class="project-summary">${escapeHtml(p.summary)}</p>
                        <div class="tags-row">${tagsHtml}</div>
                        <div class="project-actions">
                            <button type="button" class="btn-more" data-open-project="${escapeHtml(p.id)}">
                                <span>En savoir plus</span>
                                ${ICONS.arrow}
                            </button>
                            ${linkBtn}
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    renderProjects();

    // Filtrage des projets
    let activeFilter = 'all';
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));

    function applyFilter(filter) {
        activeFilter = filter;
        filterButtons.forEach((btn) => {
            const isActive = btn.dataset.filter === filter;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', String(isActive));
        });

        document.querySelectorAll('.project-card').forEach((card) => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('is-hidden', !match);
        });
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
    });

    // Saut fluide depuis une compétence vers un projet ou parcours
    function jumpToTarget(targetId) {
        const el = document.getElementById(targetId);
        if (!el) return;

        // Si le projet ciblé est masqué par un filtre, réafficher tous les projets
        if (el.classList.contains('is-hidden')) {
            applyFilter('all');
        }

        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.remove('is-highlighted');
        void el.offsetWidth;
        el.classList.add('is-highlighted');
        setTimeout(() => el.classList.remove('is-highlighted'), 2900);
    }

    document.querySelectorAll('.link-chip[data-target]').forEach((chip) => {
        chip.addEventListener('click', () => jumpToTarget(chip.dataset.target));
    });

    // Modale accessible
    const modal = document.getElementById('modal');
    const modalHeader = document.getElementById('modalHeader');
    const modalImage = document.getElementById('modalImage');
    const modalCategory = document.getElementById('modalCategory');
    const modalTags = document.getElementById('modalTags');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalDetails = document.getElementById('modalDetails');
    const modalConclusion = document.getElementById('modalConclusion');
    const modalLinkContainer = document.getElementById('modalLinkContainer');
    const modalPrev = document.getElementById('modalPrev');
    const modalNext = document.getElementById('modalNext');

    let currentProjectIndex = -1;
    let lastFocusedElement = null;

    function buildDetailBox(title, items, toneClass = '') {
        if (!items || !items.length) return '';
        const listItems = items.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
        return `
            <div class="detail-box ${toneClass}">
                <h3>${escapeHtml(title)}</h3>
                <ul>${listItems}</ul>
            </div>
        `;
    }

    function openProjectModal(projectId) {
        const index = PROJECTS.findIndex((p) => p.id === projectId);
        if (index === -1 || !modal) return;

        const p = PROJECTS[index];
        currentProjectIndex = index;

        modalHeader.className = p.imageMode === 'contain-ice' ? 'modal-header media-contain media-ice' : 'modal-header';
        modalImage.src = p.image;
        modalImage.alt = p.imageAlt;
        modalCategory.textContent = CATEGORY_LABELS[p.category] || p.category;
        modalTags.innerHTML = p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('');
        modalTitle.textContent = p.title;
        modalDescription.textContent = p.description;

        modalDetails.innerHTML = [
            buildDetailBox('Compétences & savoir-faire', p.skills, ''),
            buildDetailBox('Points forts', p.strengths, 'tone-green'),
            buildDetailBox('Difficultés rencontrées', p.difficulties, 'tone-amber'),
            buildDetailBox('Axes d’amélioration', p.improvements, 'tone-indigo')
        ].join('');

        modalConclusion.innerHTML = `<strong>Conclusion</strong><p>${escapeHtml(p.conclusion)}</p>`;

        if (p.link) {
            modalLinkContainer.innerHTML = `
                <a class="btn-primary" href="${escapeHtml(p.link.url)}" target="_blank" rel="noopener noreferrer">
                    ${ICONS[p.link.type] || ICONS.external}
                    <span>${escapeHtml(p.link.label)}</span>
                </a>
            `;
        } else {
            modalLinkContainer.innerHTML = '';
        }

        if (!modal.classList.contains('is-open')) {
            lastFocusedElement = document.activeElement;
            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            const closeBtn = modal.querySelector('.modal-close');
            if (closeBtn) closeBtn.focus();
        } else {
            const dialog = modal.querySelector('.modal-dialog');
            if (dialog) dialog.scrollTop = 0;
        }
    }

    function closeProjectModal() {
        if (!modal || !modal.classList.contains('is-open')) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        currentProjectIndex = -1;
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    function stepProject(delta) {
        if (currentProjectIndex === -1) return;
        const visibleIds = PROJECTS
            .filter((p) => activeFilter === 'all' || p.category === activeFilter)
            .map((p) => p.id);
        const currentId = PROJECTS[currentProjectIndex].id;
        const pos = visibleIds.indexOf(currentId);
        const baseList = pos !== -1 ? visibleIds : PROJECTS.map((p) => p.id);
        const basePos = pos !== -1 ? pos : currentProjectIndex;
        const nextIndex = (basePos + delta + baseList.length) % baseList.length;
        openProjectModal(baseList[nextIndex]);
    }

    if (projectsGrid) {
        projectsGrid.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-open-project]');
            if (trigger) {
                openProjectModal(trigger.dataset.openProject);
            }
        });

        projectsGrid.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const trigger = e.target.closest('.project-thumb[data-open-project]');
                if (trigger) {
                    e.preventDefault();
                    openProjectModal(trigger.dataset.openProject);
                }
            }
        });
    }

    document.querySelectorAll('[data-close-modal]').forEach((el) => {
        el.addEventListener('click', closeProjectModal);
    });

    if (modalPrev) modalPrev.addEventListener('click', () => stepProject(-1));
    if (modalNext) modalNext.addEventListener('click', () => stepProject(1));

    document.addEventListener('keydown', (e) => {
        if (!modal || !modal.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeProjectModal();
        if (e.key === 'ArrowLeft') stepProject(-1);
        if (e.key === 'ArrowRight') stepProject(1);
    });

    // Copier dans le presse-papiers + Toast
    const toast = document.getElementById('toast');
    let toastTimer = null;

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
    }

    async function copyText(text, label) {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            showToast(`✓ ${label} : ${text}`);
        } catch {
            showToast(text);
        }
    }

    document.querySelectorAll('.copy-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
            copyText(btn.dataset.copy || '', btn.dataset.label || 'Copié');
        });
    });

    // Scroll reveal (uniquement pour les sections réellement sous la ligne de flottaison)
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.remove('is-pending');
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.01, rootMargin: '0px 0px -10px 0px' }
        );
        revealEls.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.96) {
                el.classList.add('is-pending');
                revealObserver.observe(el);
            } else {
                el.classList.add('is-visible');
            }
        });
    }

    // Scroll-spy navigation active
    const sectionIds = ['a-propos', 'parcours', 'competences', 'travaux', 'contact'];
    const navLinks = Array.from(document.querySelectorAll('[data-nav]'));

    function setActiveNav(id) {
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.nav === id);
        });
    }

    if ('IntersectionObserver' in window) {
        const spyObserver = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible.length) {
                    setActiveNav(visible[0].target.id);
                }
            },
            { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.2, 0.5] }
        );

        sectionIds.forEach((id) => {
            const section = document.getElementById(id);
            if (section) spyObserver.observe(section);
        });

        window.addEventListener('scroll', () => {
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
                setActiveNav('contact');
            }
        }, { passive: true });
    }

    // Bouton retour en haut
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        const toggleBackToTop = () => {
            backToTop.classList.toggle('is-visible', window.scrollY > 420);
        };
        window.addEventListener('scroll', toggleBackToTop, { passive: true });
        toggleBackToTop();
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
})();
