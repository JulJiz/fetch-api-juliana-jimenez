const fetchBtn = document.getElementById('fetch-btn');
const limitInput = document.getElementById('limit-input');
const factContainer = document.getElementById('fact-container');

fetchBtn.addEventListener('click', fetchCatFacts);

fetchCatFacts();

async function fetchCatFacts() {
    const limit = limitInput.value;

    if (limit <= 0) {
        factContainer.innerHTML = '<p class="empty-message">No facts found.</p>';
        return;
    }

    // Loading State
    factContainer.innerHTML = '<p>Loading...</p>';

    try {
        const response = await fetch(`https://catfact.ninja/facts?limit=${limit}`);

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        // Empty State
        if (data.data.length === 0) {
            factContainer.innerHTML = '<p class="empty-message">No facts found.</p>';
            return;
        }

        // Results State
        displayFacts(data.data);
    } catch (error) {
        // Error State
        console.error('Error fetching cat facts:', error);
        factContainer.innerHTML = '<p class="error-message">Failed to fetch cat facts. Please try again!</p>';
    }
}

function displayFacts(facts) {
    factContainer.innerHTML = '';
    facts.forEach(item => {
        const factElement = document.createElement('div');
        factElement.textContent = item.fact;
        factElement.classList.add('cat-fact');
        factContainer.appendChild(factElement);
    });
}
