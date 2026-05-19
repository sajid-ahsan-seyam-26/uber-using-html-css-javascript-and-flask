document.addEventListener("DOMContentLoaded", function () {

    const bookBtn = document.getElementById("bookBtn");

    bookBtn.addEventListener("click", function () {

        const pickup =
            document.querySelectorAll(".ride-form input")[0].value;

        const destination =
            document.querySelectorAll(".ride-form input")[1].value;

        if (pickup === "" || destination === "") {

            alert("Please enter pickup and destination!");

        } else {

            let fare = Math.floor(Math.random() * 500) + 100;

            const drivers = [
                "Rahim",
                "Karim",
                "Sakib",
                "Tanvir"
            ];

            let randomDriver =
                drivers[Math.floor(Math.random() * drivers.length)];

            alert(
                "Ride Booked Successfully!\n\n" +
                "Pickup: " + pickup + "\n" +
                "Destination: " + destination + "\n" +
                "Driver: " + randomDriver + "\n" +
                "Estimated Fare: ৳" + fare
            );
        }

    });

});