
document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let service = document.getElementById("service").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    let message = "Appointment Request\n"
        + "Name: " + name + "\n"
        + "Phone: " + phone + "\n"
        + "Service: " + service + "\n"
        + "Date: " + date + "\n"
        + "Time: " + time;

    let url = "https://wa.me/919870413561?text="
        + encodeURIComponent(message);

    window.location.href = url;

});
