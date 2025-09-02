const API_URL = "http://localhost:3000/rooms";

// Ambil data kamar
async function fetchRooms() {
  const res = await fetch(API_URL);
  const data = await res.json();
  const roomsList = document.getElementById("roomsList");
  roomsList.innerHTML = "";

  data.forEach(room => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${room.name}</td>
      <td>${room.type}</td>
      <td>${room.price.toLocaleString()}</td>
      <td><button class="delete-btn" onclick="deleteRoom('${room._id}')">Hapus</button></td>
    `;
    roomsList.appendChild(row);
  });
}

// Tambah kamar baru
document.getElementById("roomForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const type = document.getElementById("type").value;
  const price = document.getElementById("price").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, type, price })
  });

  e.target.reset();
  fetchRooms();
});

// Hapus kamar
async function deleteRoom(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  fetchRooms();
}

fetchRooms();