// =======================================
// TECH NOVA RFID Attendance Dashboard
// =======================================

// Google Apps Script Web App URL
const API = "https://script.google.com/macros/s/AKfycbydUCtKVgYm9e6MtL93bkCDR_0O_rEPM71hwrbP99F8HagHCSJDyU65cKkoralY83M_/exec";

// Load Attendance
async function loadAttendance() {

    try {

        const response = await fetch(API);

        let data = await response.json();

        // Remove Header Row
        if (data.length > 0) {
            data.shift();
        }

        const tbody = document.getElementById("tableBody");

        tbody.innerHTML = "";

        let total = data.length;
        let present = data.length;
        let today = 0;

        const todayDate = new Date().toLocaleDateString();

        data.forEach((row, index) => {

            let date = "";
            let time = "";

            // Date Format
            if (row[0]) {
                date = new Date(row[0]).toLocaleDateString();
            }

            // Time Format
            if (row[1]) {

                if (row[1].includes("T")) {

                    time = new Date(row[1]).toLocaleTimeString();

                } else {

                    time = row[1];

                }

            }

            if (date === todayDate)
                today++;

            tbody.innerHTML += `

<tr>

<td>${index + 1}</td>

<td>${date}</td>

<td>${time}</td>

<td>${row[2]}</td>

<td>${row[3]}</td>

<td>${row[4]}</td>
<td>${row[5]}</td>

<td>
<span class="present">${row[6]}</span> 
</td>

</tr>

`;

        });

        document.getElementById("total").innerHTML = total;

        document.getElementById("present").innerHTML = present;

        document.getElementById("today").innerHTML = today;

    }

    catch (error) {

        console.log(error);

    }

}

// First Load
if (document.getElementById("tableBody")) {
    loadAttendance();

    // Auto Refresh Every 2 Seconds
    setInterval(loadAttendance, 2000);
}

// Search
if (document.getElementById("search")) {
    document.getElementById("search").addEventListener("keyup", function () {

        let value = this.value.toLowerCase();

        let rows = document.querySelectorAll("#tableBody tr");

        rows.forEach((row) => {

            row.style.display = row.innerText.toLowerCase().includes(value)
                ? ""
                : "none";

        });

    });
}