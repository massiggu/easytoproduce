class LottoBall extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const number = this.getAttribute('number');
        const color = this.getColorForNumber(number);

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    --ball-size: clamp(50px, 12vw, 80px);
                    width: var(--ball-size);
                    height: var(--ball-size);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border-radius: 50%;
                    font-size: clamp(1.5rem, 4vw, 2rem);
                    font-weight: 700;
                    color: white;
                    box-shadow: 
                        0 2px 4px rgba(0, 0, 0, 0.2), 
                        inset 0 3px 5px rgba(255, 255, 255, 0.5);
                    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
                    background: ${color};
                    animation: popIn 0.5s ease-out forwards;
                    transform: scale(0);
                }

                @keyframes popIn {
                    to {
                        transform: scale(1);
                    }
                }
            </style>
            <span>${number}</span>
        `;
    }

    getColorForNumber(num) {
        const hue = (parseInt(num, 10) * 137.508) % 360;
        return `hsl(${hue}, 70%, 50%)`;
    }
}

customElements.define('lotto-ball', LottoBall);


const generateBtn = document.getElementById('generate-btn');
const lottoNumbersContainer = document.getElementById('numbers-container');

const generateUniqueNumbers = (count, min, max) => {
    const numbers = new Set();
    while (numbers.size < count) {
        const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
        numbers.add(randomNumber);
    }
    return Array.from(numbers).sort((a, b) => a - b);
};

const displayNumbers = () => {
    lottoNumbersContainer.innerHTML = '';
    const numbers = generateUniqueNumbers(6, 1, 45);
    
    numbers.forEach((number, index) => {
        setTimeout(() => {
            const lottoBall = document.createElement('lotto-ball');
            lottoBall.setAttribute('number', number);
            lottoNumbersContainer.appendChild(lottoBall);
        }, index * 100); // Stagger the animation
    });
};

generateBtn.addEventListener('click', displayNumbers);

// Initial generation
displayNumbers();
