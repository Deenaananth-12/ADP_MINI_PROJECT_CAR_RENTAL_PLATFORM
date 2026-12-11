
// Fetch car details from JSON file
fetch("VEHICLES.json")
.then(response => response.json())
.then(cars => {
    cars.forEach(car => {
        document.getElementById("cars").innerHTML += `
            <div class="col-md-4">
                <div class="car-card">
                    <h4>${car.name}</h4>
                    <p>₹${car.price} / day</p>
                    <p>Available</p>
                </div>
            </div>`;
    });
})
.catch(error => console.log("Error loading cars:", error));


// Booking and Total Amount Calculation
document.getElementById("bookingForm").onsubmit = function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let license = document.getElementById("license").value;
    let start = document.getElementById("date").value;
    let end = document.getElementById("returnDate").value;
    let price = Number(document.getElementById("category").value);

    let days = (Date.parse(end) - Date.parse(start)) / 86400000;

    // Validation
    if (license.length < 5 || days <= 0 || !start || !end) {
        alert("Enter valid license and dates!");
        return;
    }

    // Calculate total amount
    let total = days * price;

    // Display booking details
    document.getElementById("result").innerHTML =
        "Booking Successful!<br>" +
        "Customer: " + name + "<br>" +
        "Rental Days: " + days + "<br>" +
        "Price Per Day: ₹" + price + "<br>" +
        "Total Amount: ₹" + total;
};
