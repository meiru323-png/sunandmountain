const card = document.getElementById("card");
const cardImage = document.getElementById("cardImage");
const cardNumber = document.getElementById("cardNumber");
const cardTitle = document.getElementById("cardTitle");
const cardSentence = document.getElementById("cardSentence");

const drawButton = document.getElementById("drawButton");
const resetButton = document.getElementById("resetButton");

let currentIndex = -1;

// 顯示牌卡
function showCard(index) {

    const item = cards[index];

    cardImage.src = item.image;
    cardImage.alt = item.title;

    cardNumber.textContent =
        "CARD " + String(item.id).padStart(3, "0");

    cardTitle.textContent = item.title;
    cardSentence.textContent = item.sentence;

}

// 隨機抽牌
function drawCard() {

    if (!cards || cards.length === 0) {

        alert("沒有找到 cards.js");

        return;

    }

    let index;

    do {

        index = Math.floor(Math.random() * cards.length);

    } while (cards.length > 1 && index === currentIndex);

    currentIndex = index;

    // 抽牌動畫
    card.classList.remove("is-flipped");
    card.classList.add("is-shuffling");

    setTimeout(() => {

        showCard(index);

        card.classList.remove("is-shuffling");
        card.classList.add("is-flipped");

        drawButton.hidden = true;
        resetButton.hidden = false;

    }, 600);

}

// 再抽一次
function resetCard() {

    card.classList.remove("is-flipped");

    setTimeout(() => {

        drawCard();

    }, 400);

}

// 按鈕事件
drawButton.addEventListener("click", drawCard);

resetButton.addEventListener("click", resetCard);

// 點牌背也能抽
card.addEventListener("click", function () {

    if (!card.classList.contains("is-flipped")) {

        drawCard();

    }

});