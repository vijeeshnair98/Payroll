document.addEventListener("DOMContentLoaded", () => {
    const meetings = [
        { title: "Client Meeting", time: "10:00 AM", date: "Wed, May 17" },
        { title: "Team Meeting", time: "11:00 AM", date: "Wed, May 17" },
        { title: "HR Interview", time: "2:00 PM", date: "Mon, May 17" },
        { title: "Client Meeting", time: "4:00 PM", date: "Mon, May 17" }
    ];

    const list = document.getElementById("meetingList");
    if (list) {
        meetings.forEach(m => {
            const li = document.createElement("li");
            li.textContent = `${m.title} - ${m.time} (${m.date})`;
            list.appendChild(li);
        });
    }
});
