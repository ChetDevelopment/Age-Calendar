function calculate() {
    const birthInput = document.getElementById("birthdate").value;
    if (!birthInput) return alert("Please select your birth date");

    const birth = new Date(birthInput);
    const today = new Date();

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    let nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < today) nextBirthday.setFullYear(today.getFullYear() + 1);

    const daysLeft = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));
    const totalDays = Math.floor((today - birth) / (1000 * 60 * 60 * 24));

    document.getElementById("result").innerHTML = `
    <p>🧠 Age: <b>${years}</b> years <b>${months}</b> months <b>${days}</b> days</p>
    <p>🎉 Next Birthday: <b>${nextBirthday.toDateString()}</b></p>
    <p>⏳ Days Left: <b>${daysLeft}</b> days</p>
    <p>📅 Total Days Lived: <b>${totalDays}</b> days</p>
  `;

    drawCalendar(years, months);
}

function drawCalendar(years, months) {
    const cal = document.getElementById("calendar");
    cal.innerHTML = "";

    const livedMonths = years * 12 + months;

    for (let i = 0; i < 1200; i++) { 
        const div = document.createElement("div");
        div.className = "month";
        if (i < livedMonths) div.classList.add("lived");
        cal.appendChild(div);
    }
}
