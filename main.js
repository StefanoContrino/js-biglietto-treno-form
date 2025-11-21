/* Here the computer will analyze the data inserted by the user and
calulate the right amout of money they need to travel, based on how
many kilometers they need to travel and their age.
Then everything will show up in the second card */

document.getElementById("send-data").addEventListener("click", () => {
    let nameEl = document.getElementById("name-surname").value.trim();
    document.getElementById("passenger-name").innerText = nameEl;

    kmToGo = document.getElementById("km-togo").value;
    rangeAge = document.getElementById("age-range").value;
    standardPrice = (kmToGo * 0.21);
    minorPrice = (kmToGo * 0.21 * 0.80);
    overPrice = (kmToGo * 0.21 * 0.60);

    if (rangeAge < 18) {
        document.getElementById("ticket-price").innerText = `${minorPrice.toFixed(2)}€`;
        document.getElementById("offer").innerText = `Biglietto ridotto minorenni`;
    } else if (rangeAge > 65) {
        document.getElementById("ticket-price").innerText = `${overPrice.toFixed(2)}€`;
        document.getElementById("offer").innerText = `Biglietto ridotto over 65`;
    } else {
        document.getElementById("ticket-price").innerText = `${standardPrice.toFixed(2)}€`;
        document.getElementById("offer").innerText = `Biglietto standard`;
    }

    document.getElementById("carriage-number").innerText = Math.floor(Math.random() * 10) + 1;
    
})

/* Here the computer will simply eliminate the data if the user chooses to */

document.getElementById("delete-data").addEventListener("click", () => {
    document.getElementById("name-surname").value = "";
    document.getElementById("km-togo").value = "";
    document.getElementById("age-range").value = "";
})