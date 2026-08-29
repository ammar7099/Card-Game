var card1 = 0;
var card2 = 0;
var card3 = 0;
var card4 = 0;
var card5 = 0;
var card6 = 0;

function onClick(card) {

    var randomNumber = Math.floor(Math.random() * 6) + 1;

    if (card == 1) {
        card1 = randomNumber;
        document.getElementById("image1").innerHTML =
            '<img src="./images/card-' + randomNumber + '.jpg" height="300px">';
    }

    if (card == 2) {
        card2 = randomNumber;
        document.getElementById("image2").innerHTML =
            '<img src="./images/card-' + randomNumber + '.jpg" height="300px">';
    }

    if (card == 3) {
        card3 = randomNumber;
        document.getElementById("image3").innerHTML =
            '<img src="./images/card-' + randomNumber + '.jpg" height="300px">';
    }

    if (card == 4) {
        card4 = randomNumber;
        document.getElementById("image4").innerHTML =
            '<img src="./images/card-' + randomNumber + '.jpg" height="300px">';
    }

    if (card == 5) {
        card5 = randomNumber;
        document.getElementById("image5").innerHTML =
            '<img src="./images/card-' + randomNumber + '.jpg" height="300px">';
    }

    if (card == 6) {
        card6 = randomNumber;
        document.getElementById("image6").innerHTML =
            '<img src="./images/card-' + randomNumber + '.jpg" height="300px">';
    }

    if (
        (card1 == card2 && card2 == card3 && card1 != 0) ||
        (card1 == card2 && card2 == card4 && card1 != 0) ||
        (card1 == card2 && card2 == card5 && card1 != 0) ||
        (card1 == card2 && card2 == card6 && card1 != 0) ||
        (card1 == card3 && card3 == card4 && card1 != 0) ||
        (card1 == card3 && card3 == card5 && card1 != 0) ||
        (card1 == card3 && card3 == card6 && card1 != 0) ||
        (card1 == card4 && card4 == card5 && card1 != 0) ||
        (card1 == card4 && card4 == card6 && card1 != 0) ||
        (card1 == card5 && card5 == card6 && card1 != 0) ||
        (card2 == card3 && card3 == card4 && card2 != 0) ||
        (card2 == card3 && card3 == card5 && card2 != 0) ||
        (card2 == card3 && card3 == card6 && card2 != 0) ||
        (card2 == card4 && card4 == card5 && card2 != 0) ||
        (card2 == card4 && card4 == card6 && card2 != 0) ||
        (card2 == card5 && card5 == card6 && card2 != 0) ||
        (card3 == card4 && card4 == card5 && card3 != 0) ||
        (card3 == card4 && card4 == card6 && card3 != 0) ||
        (card3 == card5 && card5 == card6 && card3 != 0) ||
        (card4 == card5 && card5 == card6 && card4 != 0)
    ) {
        document.getElementById("output").innerHTML =
            "Congratulations! You won";
    }
}

function resetGame() {
    location.reload();
}
