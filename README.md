🏓 Pong - Jeu Classique en JavaScript
Un jeu de Pong moderne avec une interface utilisateur élégante et des effets visuels fluides, entièrement codé en JavaScript natif avec Canvas.

Capture d'écran du jeu Pong

✨ Fonctionnalités
Interface utilisateur moderne avec écrans de démarrage et de fin generee par l'agent IA Cascade ( oui je suis honnete)
Mode deux joueurs en local
Effets visuels et animations fluides
Système de score avec fin de partie
Contrôles intuitifs pour une prise en main immédiate
🎮 Comment jouer
Contrôles
Joueur 1 (Gauche):
W pour monter
S pour descendre ( Z et Q selon les types de clavier ( ah broo je sais pas gérer ce truc))
Joueur 2 (Droite):
Flèche du haut pour monter
Flèche du bas pour descendre
Barre d'espace : Démarrer/Redémarrer une partie
Règles
Le premier joueur à atteindre 5 points gagne la partie
La balle accélère progressivement pour plus de challenge
Les rebonds sur les bords supérieur et inférieur font rebondir la balle
🛠️ Technologies utilisées
HTML5
CSS3 (Animations et design moderne)
JavaScript natif (ES6+)
Canvas API pour le rendu graphique
🚀 Installation
Clonez le dépôt :
bash
git clone https://github.com/votre-utilisateur/pong-js.git
Ouvrez le fichier 
index.html
 dans votre navigateur préféré
📝 Structure du projet
pong-js/
├── index.html      # Structure de la page web
├── pong.css        # Styles et animations
├── pong.js         # Logique du jeu
└── README.md       # Documentation
🎨 Personnalisation
Vous pouvez facilement personnaliser le jeu en modifiant les variables dans la section config du fichier 
pong.js
 :

javascript
const config = {
    boardWidth: 800,       // Largeur du terrain
    boardHeight: 500,      // Hauteur du terrain
    playerWidth: 10,       // Largeur des raquettes
    playerHeight: 80,      // Hauteur des raquettes
    ballSize: 12,          // Taille de la balle
    winningScore: 5        // Score pour gagner la partie
};
🤝 Contribution
Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.


Développé avec ❤️ par CALEB votre humble serviteur .

