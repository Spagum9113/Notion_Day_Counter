
var currentDate = new Date()
var targetDate = new Date(2025, 11, 31, 23, 59, 59)
var daysLeft = Math.floor((targetDate - currentDate) / (1000 * 60 * 60 * 24))


// Find the element with the id days
var daysElement = document.getElementById('days')

// Update its content
daysElement.textContent = daysLeft;




console.log(currentDate)
console.log(targetDate)
console.log(daysLeft)