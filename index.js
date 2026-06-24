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
    card.style.border = '10px solid #09C8B8'
    
    let nameRow = document.createElement('div')
    nameRow.style.display = 'flex'
    nameRow.style.gap = '1em'
    let emptyName = document.createElement('h3')
    let cardName = document.createElement('p')
    emptyName.textContent = "Name"
    cardName.textContent = freelancer.name
    nameRow.appendChild(emptyName)
    nameRow.appendChild(cardName)
    
    let jobRow = document.createElement('div')
    jobRow.style.display = 'flex'
    jobRow.style.gap = '1em'
    let emptyJob = document.createElement('h3')
    let cardJob = document.createElement('p')
    emptyJob.textContent = "Occupation"
    cardJob.textContent = freelancer.occupation
    jobRow.appendChild(emptyJob)
    jobRow.appendChild(cardJob)

    let payRow = document.createElement('div')
    payRow.style.display = 'flex'
    payRow.style.gap = '1em'
    let emptyPay = document.createElement('h3')
    let cardPay = document.createElement('p')
    emptyPay.textContent = "Pay"
    cardPay.textContent = `$${freelancer.rate}`
    payRow.appendChild(emptyPay)
    payRow.appendChild(cardPay)

    card.appendChild(nameRow)
    card.appendChild(jobRow)
    card.appendChild(payRow)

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
    payCard.style.textAlign = 'center'
    payCard.style.fontSize = '2em'
    payCard.textContent = `The average rate is $${avg}.`
    return payCard
}

function render() {
    document.body.appendChild(displayAvg())
    document.body.appendChild(freelancerArray())
}

render()