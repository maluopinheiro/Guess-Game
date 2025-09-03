let secretNumber;
let attempts = 0;   
const maxAttempts = 5;

function refreshGame() {

    secretNumber= Math.floor(Math.random() * 100) + 1; 
    attempts = 0;

    document.getElementById("result").textContent = "";
    document.getElementById("attempts").textContent = "Tentativas restantes: " + (maxAttempts - attempts);

    document.getElementById("guessInput").value = "";
    document.getElementById("guessInput").disabled = false;
}

function verifyNumber() {
    let guessInput = parseInt(document.getElementById("guessInput").value); 

    if(guessInput > 100 || guessInput < 1) {
        document.getElementById("result").textContent = "Palpite inválido! Digite um número entre 1 e 100.";
        return;
    }

    attempts++;

    if(guessInput > secretNumber) {
        document.getElementById("result").textContent = "Muito alto! Tente novamente.";
    }
    else if(guessInput < secretNumber) {
        document.getElementById("result").textContent = "Muito baixo! Tente novamente.";
    }
    else {
        document.getElementById("result").textContent = "Parabéns! Você acertou o número em " + attempts + " tentativas.";
        endGame();
        return;
    }

    let tentativasRestantes = maxAttempts - attempts;
        document.getElementById("attempts").textContent = "Tentativas restantes: " + tentativasRestantes;

    if (tentativasRestantes <= 0) {
        document.getElementById("result").textContent = "Game Over! O número era " + secretNumber + ".";
        endGame();
    }
        document.getElementById("guessInput").value = "";
        document.getElementById("guessInput").focus();
    }

    function endGame() {
        document.getElementById("guessInput").disabled = true;
    }

refreshGame();  