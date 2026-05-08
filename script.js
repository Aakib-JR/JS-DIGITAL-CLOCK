function Clock() {

    const display = document.getElementById("display");

    setInterval(() => {

        const date = new Date();

        let hour = date.getHours();
        let minutes = date.getMinutes();
        let second = date.getSeconds();

        // Add AM or PM
        const meridiem = hour >= 12 ? "PM" : "AM";

        // Convert 24h to 12h
        hour = hour % 12 || 12;

        // Add Double Digits
        hour = hour.toString().padStart(2, "0");
        minutes = minutes.toString().padStart(2, "0");
        second = second.toString().padStart(2, "0");

        display.innerText = `${hour}:${minutes}:${second} ${meridiem}`;

    }, 1000);

}

Clock();