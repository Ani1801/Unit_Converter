const unitConfig = {
    time: {
        base: 'seconds',
        units: {
            seconds: 1,
            minutes: 60,
            hours: 3600
        }
    },
    distance: {
        base: 'meters',
        units: {
            meters: 1,
            kilometers: 1000,
            miles: 1609.344
        }
    },
    speed: {
        base: 'mps', // meters/second
        units: {
            mps: 1,
            kmph: 0.277778,
            mph: 0.44704
        }
    }
};

const categorySelect = document.getElementById('category');
const inputUnitSelect = document.getElementById('inputUnit');
const outputUnitSelect = document.getElementById('outputUnit');
const inputValue = document.getElementById('inputValue');
const convertBtn = document.getElementById('convertBtn');
const resultCard = document.getElementById('resultCard');
const resultValue = document.getElementById('resultValue');

// Helper to capitalize first letter
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Populate unit dropdowns based on category
function populateUnits() {
    const category = categorySelect.value;
    const units = unitConfig[category].units;
    const unitKeys = Object.keys(units);

    // Save previous selections if possible, otherwise rely on logic or reset
    // For simplicity and cleaner UX on category switch, we'll reset to defaults.

    inputUnitSelect.innerHTML = '';
    outputUnitSelect.innerHTML = '';

    unitKeys.forEach(key => {
        const option1 = document.createElement('option');
        option1.value = key;
        option1.textContent = key === 'mps' ? 'm/s' : key === 'kmph' ? 'km/h' : capitalize(key);

        const option2 = option1.cloneNode(true);

        inputUnitSelect.appendChild(option1);
        outputUnitSelect.appendChild(option2);
    });

    // Set default selection (e.g., first and second unit)
    if (unitKeys.length > 1) {
        outputUnitSelect.selectedIndex = 1;
    }
}

// Perform conversion
function convert() {
    const category = categorySelect.value;
    const fromUnit = inputUnitSelect.value;
    const toUnit = outputUnitSelect.value;
    const value = inputValue.value;

    // Validation: Check if empty or not a number
    if (value === '' || isNaN(value)) {
        // Requirement: "button should not perform any calculation"
        // We will hide the result card if it was previously shown, or just return.
        resultCard.style.display = 'none';
        return;
    }

    const numValue = parseFloat(value);
    const units = unitConfig[category].units;

    // Logic: Convert Input -> Base, then Base -> Output
    const baseValue = numValue * units[fromUnit];
    const result = baseValue / units[toUnit];

    // Format Result: "Result : X.XXX"
    resultValue.textContent = result.toFixed(3);
    resultCard.style.display = 'block';
}

// Event Listeners
categorySelect.addEventListener('change', () => {
    populateUnits();
    // Hide result on category change as context has changed
    resultCard.style.display = 'none';
});

convertBtn.addEventListener('click', convert);

// Removing the real-time input listeners as per requirement "Disable all automatic/real-time calculations."

// Initialize
populateUnits();
