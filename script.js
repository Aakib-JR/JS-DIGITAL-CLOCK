function Clock() {

    const display = document.getElementById("display");

    setInterval(() => {

        const date = new Date();

        let hour = date.getHours();
        let minutes = date.getMinutes();
        let second = date.getSeconds();

        // Set AM and PM
        const meridiem = hour >= 12 ? "PM" : "AM";

        // Convert 24h to 12h
        hour = hour % 12 || 12;

        // Add Double Digits
        hour = hour.toString().padStart(2, "0");       
        minutes = minutes.toString().padStart(2, "0");
        second = second.toString().padStart(2, "0");

        display.innerText = `${hour}:${minutes}:${second} ${meridiem}`;

    }, 1000);

    // toString()  = Numbers don't support padStart() directly. So we first convert number → string.
    // padStart(2, "0") = “Make total length = 2 characters.” If length is smaller than 2, add "0" in front.

}

Clock();