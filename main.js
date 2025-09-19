const currentPlayer = document.querySelector(".currentPlayer");

let selected;
let player ="X";

let positions = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9],
    [1, 5, 9],
    [3, 5, 7],
];

function init() {
    selected = [];

    currentPlayer.innerHTML = `Jogador da vez: ${player}`;

    document.querySelectorAll(".game button").forEach((item) => {
        item.innerHTML ="";
        item.classList.remove("winner", "tie");
        item.addEventListener("click", newMove);
    });
}

init();

function newMove(e) {
    const index = parseInt(e.target.getAttribute("data-i"));

    e.target.innerHTML = player;
    e.target.removeEventListener("click", newMove);
    selected[index] = player;

    setTimeout(() =>{
        check();
    }, 100);

    player = player === "X" ? "O" : "X";
    currentPlayer.innerHTML = `Jogador da vez: ${player}`;
}

function check() {
    let playerLastMove = player === "X" ? "O" : "X";

    const items = selected
        .map((item, i) => [item, i])
        .filter((item) => item[0] === playerLastMove)
        .map((item) => item[1]);
    for (let pos of positions) {
        if (pos.every((item) => items.includes(item))) {
            heighlightWinner(pos);
            currentPlayer.innerHTML = `O jogador ${playerLastMove} venceu!`;
            setTimeout(init, 2000);
            return;
        }
    }

    if(selected.filter((item) => item).length === 9) {
        heighlightTie();
        currentPlayer.innerHTML = "Deu Empate!"
        setTimeout(init, 2000);
        return;
    }
}

function heighlightWinner(pos) {
    pos.forEach((i) => {
        document.querySelector(`.game button[data-i='${i}']`).classList.add("winner");
    });
}

function heighlightTie() {
    document.querySelectorAll(".game button").forEach((btn) => {
        btn.classList.add("tie");
    });
}