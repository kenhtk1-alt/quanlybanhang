const records = [];

const form = document.getElementById("print-form");
const recordsBody = document.getElementById("records");

const totalJobs = document.getElementById("total-jobs");
const totalPages = document.getElementById("total-pages");
const totalCost = document.getElementById("total-cost");
const colorShare = document.getElementById("color-share");
const highlight = document.getElementById("highlight");
const today = document.getElementById("today");

const formatCurrency = (value) =>
  value.toLocaleString("vi-VN", { style: "currency", currency: "VND" });

const formatDate = (value) =>
  new Date(value).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

const updateStats = () => {
  const jobs = records.length;
  const pages = records.reduce(
    (sum, record) => sum + record.pages * record.copies,
    0
  );
  const cost = records.reduce((sum, record) => sum + record.cost, 0);
  const colorJobs = records.filter((record) => record.mode === "color").length;
  const share = jobs === 0 ? 0 : Math.round((colorJobs / jobs) * 100);

  totalJobs.textContent = jobs;
  totalPages.textContent = pages;
  totalCost.textContent = formatCurrency(cost);
  colorShare.textContent = `${share}%`;

  if (jobs === 0) {
    highlight.textContent = "Chưa có dữ liệu.";
  } else {
    highlight.textContent = `Bạn đang theo dõi ${jobs} bản ghi, tổng ${pages} trang.`;
  }
};

const removeRecord = (index) => {
  records.splice(index, 1);
  renderRecords();
  updateStats();
};

const renderRecords = () => {
  recordsBody.innerHTML = "";

  records.forEach((record, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${formatDate(record.date)}</td>
      <td>${record.document}</td>
      <td>${record.pages}</td>
      <td>${record.copies}</td>
      <td>${record.mode === "color" ? "In màu" : "Trắng đen"}</td>
      <td>${formatCurrency(record.cost)}</td>
      <td><button class="action-btn" data-index="${index}">Xoá</button></td>
    `;
    recordsBody.appendChild(row);
  });

  const removeButtons = document.querySelectorAll(".action-btn");
  removeButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const { index } = event.currentTarget.dataset;
      removeRecord(Number(index));
    });
  });
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const record = {
    date: document.getElementById("date").value,
    document: document.getElementById("document").value.trim(),
    pages: Number(document.getElementById("pages").value),
    copies: Number(document.getElementById("copies").value),
    mode: document.getElementById("mode").value,
    cost: Number(document.getElementById("cost").value),
  };

  records.unshift(record);
  form.reset();
  document.getElementById("pages").value = 1;
  document.getElementById("copies").value = 1;
  document.getElementById("cost").value = 0;

  renderRecords();
  updateStats();
});

const seedData = () => {
  const now = new Date();
  const day = 24 * 60 * 60 * 1000;
  records.push(
    {
      date: new Date(now - day * 2).toISOString(),
      document: "Báo cáo quý 3",
      pages: 12,
      copies: 2,
      mode: "color",
      cost: 240000,
    },
    {
      date: new Date(now - day).toISOString(),
      document: "Hợp đồng khách hàng",
      pages: 8,
      copies: 3,
      mode: "bw",
      cost: 90000,
    }
  );
};

const init = () => {
  today.textContent = new Date().toLocaleDateString("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
  });
  seedData();
  renderRecords();
  updateStats();
};

init();
