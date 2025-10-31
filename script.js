// Tiny fake data to render rows so it's easy to swap with real API later.
const schedule = [
  { time: "12:00 AM", network: "LinkedIn", title: "Artificial intelligence is ready for your workflow" },
  { time: "12:00 AM", network: "Facebook", title: "Artificial intelligence is ready for your workflow" },
  { time: "12:00 AM", network: "Twitter/X", title: "Artificial intelligence is ready for your workflow" },
  { time: "12:00 AM", network: "Instagram", title: "Artificial intelligence is ready for your workflow" },
  { time: "12:00 AM", network: "Pinterest", title: "Artificial intelligence is ready for your workflow" },
  { time: "12:00 AM", network: "Quora", title: "Artificial intelligence is ready for your workflow" },
];

const meetings = [
  { time: "12:00 AM", name: "Orlando Diggs", avatar: "https://i.pravatar.cc/48?img=12" },
  { time: "12:00 AM", name: "Andi Lane", avatar: "https://i.pravatar.cc/48?img=13" },
  { time: "12:00 AM", name: "Kate Morrison", avatar: "https://i.pravatar.cc/48?img=14" },
  { time: "12:00 AM", name: "Koray Okumus", avatar: "https://i.pravatar.cc/48?img=15" },
  { time: "12:00 AM", name: "Ava Wright", avatar: "https://i.pravatar.cc/48?img=16" },
  { time: "12:00 AM", name: "Eve Leroy", avatar: "https://i.pravatar.cc/48?img=17" },
];

function formatDateLabel(date = new Date()){
  const month = date.toLocaleString('en-US', { month: 'long' });
  const day = date.getDate();
  return `${month} ${day}`;
}

function render(){
  // Date Label
  document.getElementById("dateLabel").textContent = formatDateLabel();

  // Schedule rows
  const sWrap = document.getElementById("scheduleRows");
  sWrap.innerHTML = "";
  schedule.forEach(item => {
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `
      <div>${item.time}</div>
      <div>
        <span class="badge"># ${item.network}</span>
        <span style="margin-left:10px;color:#5b6b83">${item.title}</span>
      </div>
      <div style="display:flex;justify-content:flex-end">
        <button class="btn">See</button>
      </div>
    `;
    sWrap.appendChild(row);
  });

  // Meeting rows
  const mWrap = document.getElementById("meetingRows");
  mWrap.innerHTML = "";
  meetings.forEach(m => {
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `
      <div>${m.time}</div>
      <div style="display:flex;align-items:center;gap:10px">
        <img src="${m.avatar}" alt="${m.name}" style="width:28px;height:28px;border-radius:50%">
        <span>${m.name}</span>
      </div>
      <div style="display:flex;justify-content:flex-end">
        <button class="btn">See</button>
      </div>
    `;
    mWrap.appendChild(row);
  });
}

document.addEventListener("DOMContentLoaded", render);
