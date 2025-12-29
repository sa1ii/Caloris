// script.js: Calorie deficit logic for a calorie tracker

// Function to calculate calorie deficit
function calculateCalorieDeficit(consumedCalories, burnedCalories) {
    return burnedCalories - consumedCalories;
}

// Function to update the calorie deficit results on the webpage
function updateCalorieDeficitResults() {
    // Get input values
    const consumedCalories = parseFloat(document.getElementById('calories-consumed').value);
    const burnedCalories = parseFloat(document.getElementById('calories-burned').value);

    // Validate inputs
    if (isNaN(consumedCalories) || isNaN(burnedCalories)) {
        alert('Please enter valid calorie numbers.');
        return;
    }

    // Calculate the calorie deficit
    const deficit = calculateCalorieDeficit(consumedCalories, burnedCalories);

    // Display the result
    const resultElement = document.getElementById('calorie-deficit-result');
    resultElement.textContent = `Your calorie deficit is ${deficit} calories.`;

    // Update result's color dynamically (e.g., green for positive deficit, red for negative)
    resultElement.style.color = deficit > 0 ? 'green' : 'red';
}

// Attach event listener to the "Calculate" button
document.getElementById('calculate-deficit-btn').addEventListener('click', updateCalorieDeficitResults);