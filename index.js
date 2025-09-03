let data = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
];

let editIndex = null;
const dataForm = document.getElementById("dataForm");
const submitBtn = document.getElementById("submitBtn");
const tableBody = document.querySelector("#dataTable tbody");
const searchInput = document.getElementById("search");

function renderTableFun(filter = "") {
  tableBody.innerHTML = "";
  const filteredData = data.filter(
    (item) =>
      item.name.toLowerCase().includes(filter.toLowerCase()) ||
      item.email.toLowerCase().includes(filter.toLowerCase())
  );

  if (filteredData.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td colspan="4" style="text-align:center; color: gray; font-style: italic;">
        No data found. Please try another search.
      </td>
    `;
    tableBody.appendChild(row);
    return;
  }

  filteredData.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.id}</td>
      <td>${item.name}</td>
      <td>${item.email}</td>
      <td>
        <button onclick="editRow(${index})" id="btnEdit">Edit</button>
        <button onclick="deleteRow(${index})" id="btnDelete">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}
renderTableFun();

dataForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const name = document.getElementById("name").value.trim();
  const id = parseInt(document.getElementById("id").value);

  if (!validateEmail(email)) {
    alert("Invalid email format! Please enter a valid email.");
    return;
  }

  if (editIndex === null) {
    if (data.some((item) => item.id === id)) {
      alert("Duplicate ID not allowed! Please use a unique ID.");
      return;
    }
    data.push({ id, name, email });
  } else {
    data[editIndex] = { id, name, email };
    editIndex = null;
    submitBtn.textContent = "Add More Data";
  }

  dataForm.reset();
  renderTableFun(searchInput.value);
});

function editRow(index) {
  const item = data[index];
  document.getElementById("name").value = item.name;
  document.getElementById("email").value = item.email;
  document.getElementById("id").value = item.id;

  editIndex = index;
  submitBtn.textContent = "Update Row";
}

function deleteRow(index) {
  const confirmDelete = confirm("Are you sure you want to delete this data?");
  if (confirmDelete) {
    data.splice(index, 1);
    renderTableFun(searchInput.value);
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
searchInput.addEventListener("input", () => {
  renderTableFun(searchInput.value);
});
