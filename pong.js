
let board;
let boardWidth = 800;
let boardHeight = 500;
let context;


// Scores
let score1 = 0;
let score2 = 0;

//players
let playerWidth = 10;
let playerHeight = 50;
let playerVelocityY = 0;

let player1 = {
    x: 10,
    y: boardHeight / 2,
    width: playerWidth,
    height: playerHeight,
    velocityY: playerVelocityY
};

let player2 = {
    x: boardWidth - playerWidth - 10,
    y: boardHeight / 2,
    width: playerWidth,
    height: playerHeight,
    velocityY: playerVelocityY
};

//ball
let ballWidth = 10;
let ballHeight = 10;
let ball = {
    x: boardWidth / 2,
    y: boardHeight / 2,
    width: ballWidth,
    height: ballHeight,
    velocityX: 3,
    velocityY: 3 
};

// je veux réinitialiser la balle au centre
function resetBall() {
    ball.x = boardWidth / 2;
    ball.y = boardHeight / 2;
    ball.velocityX = Math.random() > 0.5 ? 3 : -3; // Direction aléatoire au départ
    ball.velocityY = (Math.random() * 4) - 2; // Vitesse verticale aléatoire
}

window.onload = function() {
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d"); // j'utilise pour dessiner sur le board

    // Afficher les scores
    context.font = "32px Arial";
    context.fillStyle = "white";
    context.textAlign = "center";
    context.fillText(score1 + " - " + score2, boardWidth / 2, 50);

    // Dessiner les joueurs
    context.fillStyle = "skyblue";
    context.fillRect(player1.x, player1.y, player1.width, player1.height);
    context.fillRect(player2.x, player2.y, player2.width, player2.height);

    requestAnimationFrame(update);

    document.addEventListener("keyup", movePlayer);
}

function update() {
    requestAnimationFrame(update);
    context.clearRect(0, 0, board.width, board.height);
    
    // Afficher les scores
    context.font = "32px Arial";
    context.fillStyle = "white";
    context.textAlign = "center";
    context.fillText(score1 + " - " + score2, boardWidth / 2, 50);

    //player1
    context.fillStyle = "skyblue";
    let nextPlayer1Y = player1.y + player1.velocityY; 
    if (!outOfBounds(nextPlayer1Y)) {
        player1.y = nextPlayer1Y;
    }
    context.fillRect(player1.x, player1.y, player1.width, player1.height);

    //player2
    context.fillStyle = "skyblue";
    let nextPlayer2Y = player2.y + player2.velocityY; 
    if (!outOfBounds(nextPlayer2Y)) {
        player2.y = nextPlayer2Y;
    }
    context.fillRect(player2.x, player2.y, player2.width, player2.height);

    //balle
    context.fillStyle = "white";
    ball.x += ball.velocityX;
    ball.y += ball.velocityY;
    context.fillRect(ball.x, ball.y, ball.width, ball.height);

    // si la balle touche les bords du cadre (haut et bas)
    if(ball.y <= 0 || (ball.y + ball.height >= boardHeight)) {
        ball.velocityY *= -1; //rebondir direction opposée
    }
    
    // Vérifier si la balle sort du terrain à gauche ou à droite
    if(ball.x + ball.width < 0) {
        // Joueur 2 marque un point
        score2++;
        resetBall();
        return; // Sortir de la fonction pour éviter les calculs inutiles
    } else if(ball.x > boardWidth) {
        // Joueur 1 marque un point
        score1++;
        resetBall();
        return; // Sortir de la fonction pour éviter les calculs inutiles
    }

    // collision avec les joueurs
    // Joueur 1 (gauche)
    if (ball.x <= player1.x + player1.width && 
        ball.x > player1.x &&
        ball.y + ball.height >= player1.y && 
        ball.y <= player1.y + player1.height) {
        ball.velocityX *= -1; // Inverser la direction horizontale
        // Ajuster la direction verticale en fonction de l'endroit où la balle touche la raquette
        let hitPosition = (ball.y - (player1.y + player1.height/2)) / (player1.height/2);
        ball.velocityY = hitPosition * 5; // Vitesse verticale basée sur la position de l'impact
    }
    
    // Joueur 2 (droite)
    if (ball.x + ball.width >= player2.x && 
        ball.x < player2.x + player2.width &&
        ball.y + ball.height >= player2.y && 
        ball.y <= player2.y + player2.height) {
        ball.velocityX *= -1; // Inverser la direction horizontale
        // Ajuster la direction verticale en fonction de l'endroit où la balle touche la raquette
        let hitPosition = (ball.y - (player2.y + player2.height/2)) / (player2.height/2);
        ball.velocityY = hitPosition * 5; // Vitesse verticale basée sur la position de l'impact
    }
}

function outOfBounds(yPosition) {
    return (yPosition < 0 || yPosition + playerHeight > boardHeight);
}

function movePlayer(e) {
   //player1
    if (e.code == "KeyZ") {
        player1.velocityY = -3;
    }
    else if (e.code == "KeyS") {
        player1.velocityY = 3;
    }
    
    //player2
    if (e.code == "ArrowUp") {
        player2.velocityY = -3;
    }
    else if (e.code == "ArrowDown") {
        player2.velocityY = 3;
    }
}