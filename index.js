/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function getFreelancer() {
    let freelancerName = Math.floor(Math.random() * NAMES.length);
    let freelancerJob = Math.floor(Math.random() * OCCUPATIONS.length);
    let freelancerPay = Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) + PRICE_RANGE.min;
    return {name: NAMES[freelancerName], occupation: OCCUPATIONS[freelancerJob], rate: freelancerPay}
} 

const freelancers = []
for (let i = 0; i < NUM_FREELANCERS; i++) {
    freelancers.push(getFreelancer())
}

function getAvgPay() {
    let total = 0
    for (let i = 0; i < freelancers.length; i++) {
    total += freelancers[i].rate
    } return total / freelancers.length
}

const avg = getAvgPay();

function freelancerCard(freelancer) {
    let card = document.createElement('div')
    let cardName = document.createElement('h2')
    let cardJob = document.createElement('p')
    let cardPay = document.createElement('p')
    cardName.textContent = freelancer.name
    cardJob.textContent = freelancer.occupation
    cardPay.textContent = freelancer.rate
    card.appendChild(cardName)
    card.appendChild(cardJob)
    card.appendChild(cardPay)
    return card
} 

function freelancerArray() {
    let cardDeck = document.createElement('div')
    for (let i = 0; i < freelancers.length; i++) {
        cardDeck.appendChild(freelancerCard(freelancers[i]))
    } return cardDeck
}

function displayAvg () {
    let payCard = document.createElement('div')
    payCard.textContent = avg
    return payCard
}

function render() {
    document.body.appendChild(freelancerArray())
    document.body.appendChild(displayAvg())
}

render()