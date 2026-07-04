let cachedHarian = [];
let cachedMingguan = [];
let rangeStartDate = null;
let rangeEndDate = null;
let selectedCategory = "SEMUA";
// baru
const WEB_APP_URL = "https://wahyuputraramadhan21.vercel.app/api/submit";
const userSelect = document.getElementById("userSelect");
const submitBtn = document.getElementById("submitBtn");
// baru

// // 1. Data Kode Unik (Simulasi)
// const userCodes = {
//   "Wahyu": "9897",
//   "Zaskia": "3231",
//   "Nina": "5453",
//   "Eki": "6564",
//   "Layla": "7675",
//   "Fida": "9291",
//   "Lorent": "7372",
//   "Jihan": "8685"
// };

document.getElementById('loginBtn').addEventListener('click', function() {
  const user = document.getElementById('userSelect').value;
  const errorElement = document.getElementById('loginError');

  if (!user) {
    errorElement.textContent = "Pilih nama dulu!";
    return;
  }

  // LANGSUNG MASUK (Tanpa Await)
  document.getElementById('loginOverlay').style.display = 'none';
  document.getElementById('mainContent').style.display = 'block';
  
  // Set Identitas
  document.getElementById('userDisplay').textContent = `| ${user}`;
  
  // Jalankan pengambilan data di background
  loadUserData(user); 
});

// baru
// Fungsi baru untuk handle loading state secara detail
async function loadUserData(user) {
  const dateRangeInput = document.getElementById('dateRange');
  const historyContainer = document.getElementById("historyContent");
  const updateLoading = document.getElementById('updateLoading');
  const loadingText = document.getElementById('loadingText');
  const loadingSubtext = document.getElementById('loadingSubtext');

  // 1. Kunci input & Ubah tampilan
  dateRangeInput.disabled = true;
  dateRangeInput.placeholder = "⌛ Menghubungkan ke server...";
  
  // 2. Tampilkan Pop-up Tengah dengan pesan "Mengambil Data"
  if (updateLoading && loadingText) {
    updateLoading.style.display = "flex";
    loadingText.textContent = "Sinkronisasi Data...";
    loadingSubtext.textContent = "Mengambil data dari server...";
  }

  historyContainer.innerHTML = `
    <div class="loading-state" style="text-align:center; padding: 20px;">
      <div class="spinner" style="margin: 0 auto 10px auto; width:30px; height:30px;"></div>
      <p class="muted">Sinkronisasi data ${user}...</p>
    </div>
  `;

  try {
    const res = await fetch(`${WEB_APP_URL}?user=${encodeURIComponent(user)}`);
    const data = await res.json();

    cachedHarian = data.harian || [];
    cachedMingguan = data.mingguan || [];

    // Render riwayat (Fungsi ini akan otomatis menutup pop-up)
    renderHistory(cachedHarian, cachedMingguan);

  } catch (error) {
    console.error("Fetch Error:", error);
    historyContainer.innerHTML = `<p class="error-msg">Gagal sinkronisasi data.</p>`;
    if (updateLoading) updateLoading.style.display = "none";
    dateRangeInput.placeholder = "Gagal terhubung.";
  }
}// baru

function formatToLocalISO(date) {
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
}

const tasks = [
  "Memahami & Menjalankan 10KP",
  "Pengondisian sekretariat hadir peran menginap",
  "Tidak melanggar SOP, hukum organisasi, kode etik karakter universal",
  "Kesadaran Rantai Tanggung jawab",
  "Membaca Buku",
  "Berfikir - imajinasi terus menerus: untuk IDE IDE p.m & kaizen",
  "feedback forum & dialog lewat 4M, hubungkan data, AMB (AKAL)", 
  "Diskusi keilmuan",
  "Bekerja dengan konsep perencanaan",
  "Bekerja dengan kedalaman",
  "Feedback - speackup - dialektika (keberanian)",
  "Target tinggi - ambisi - visi: setiap peran & situasi", 
  "Kompetisi: setiap peran & situasi",
  "Kebiasaan agresif, ngeyel, ngotot, kemauaan raksasa - kehendak besi", 
  "wasoha wasoso - menegut kultur perjuangan",
  "sikap PRAGMATIS thd dinamika, bukan OVT dan ragu (fokus pada prospek, dampak prakstis, dan hasil)",
  "learning by doing : ketika medan peran tidak mudah",
  "TIDUR: 7-8 jam = malam 6 -7 jam + siang 30 - 45 menit",
  "makan 3x sehari - gizi lauk sayur buah minum = cukup",
  "pengendalian trend minuman GULA utk stabilisasi emosi - mood",
  "olahraga: mandiri & bersama (solid, pergaulan, keceriaan)",
  "medsos seimbang (2jam) dan SOP (game film: non jam kerja)",
  "stop chat koordinasi jam 19.00, kecuali urgent",
];

const taskCategory = {
  "Memahami & Menjalankan 10KP": "KULTUR PERJUANGAN",
  "Pengondisian sekretariat hadir peran menginap": "KULTUR PERJUANGAN",
  "Tidak melanggar SOP, hukum organisasi, kode etik karakter universal": "KULTUR PERJUANGAN",
  "Kesadaran Rantai Tanggung jawab": "KULTUR PERJUANGAN",

  "Membaca Buku": "AKAL",
  "Berfikir - imajinasi terus menerus: untuk IDE IDE p.m & kaizen": "AKAL",
  "feedback forum & dialog lewat 4M, hubungkan data, AMB (AKAL)": "AKAL",
  "Diskusi keilmuan": "AKAL",
  "Bekerja dengan konsep perencanaan": "AKAL",
  "Bekerja dengan kedalaman": "AKAL",

  "Feedback - speackup - dialektika (keberanian)": "KEBERANIAN",
  "Target tinggi - ambisi - visi: setiap peran & situasi": "KEBERANIAN",
  "Kompetisi: setiap peran & situasi": "KEBERANIAN",
  "Kebiasaan agresif, ngeyel, ngotot, kemauaan raksasa - kehendak besi": "KEBERANIAN",
  "wasoha wasoso - menegut kultur perjuangan": "KEBERANIAN",
  "sikap PRAGMATIS thd dinamika, bukan OVT dan ragu (fokus pada prospek, dampak prakstis, dan hasil)": "KEBERANIAN",
  "learning by doing : ketika medan peran tidak mudah": "KEBERANIAN",

  "TIDUR: 7-8 jam = malam 6 -7 jam + siang 30 - 45 menit": "MANAJEMEN ENERGI",
  "makan 3x sehari - gizi lauk sayur buah minum = cukup": "MANAJEMEN ENERGI",
  "pengendalian trend minuman GULA utk stabilisasi emosi - mood": "MANAJEMEN ENERGI",
  "olahraga: mandiri & bersama (solid, pergaulan, keceriaan)": "MANAJEMEN ENERGI",
  "medsos seimbang (2jam) dan SOP (game film: non jam kerja)": "MANAJEMEN ENERGI",
  "stop chat koordinasi jam 19.00, kecuali urgent": "MANAJEMEN ENERGI"
};

const dateHeader = document.getElementById("dateHeader");
const dailyBody = document.getElementById("dailyBody");

function generateDates(start, end) {
  const dates = [];
  let current = new Date(start);

  while (current <= end) {
    dates.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }
  return dates;
}

// new
function getWeeksFromRange(start, end) {
  const weeks = [];
  let current = new Date(start);

  let weekIndex = 1;
  while (current <= end) {
    const weekStart = new Date(current);
    const weekEnd = new Date(current);
    weekEnd.setDate(weekEnd.getDate() + 6);

    weeks.push({
      index: weekIndex,
      start: new Date(weekStart),
      end: new Date(weekEnd)
    });

    current.setDate(current.getDate() + 7);
    weekIndex++;
  }

  return weeks;
}


function isToday(date) {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

function renderTable(dates) {
  dateHeader.innerHTML = `<th class="sticky">Nama Komitmen</th>`;
  dailyBody.innerHTML = "";

    dates.forEach(date => {
    const th = document.createElement("th");

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const isoDate = `${year}-${month}-${day}`;

    th.dataset.date = isoDate; // ⬅️ INI PENTING
    th.innerHTML = `
        <div>${date.toLocaleDateString("id-ID", { weekday: "short" })}</div>
        <small>${date.getDate()}</small>
    `;

    if (isToday(date)) {
        th.classList.add("today");
    }

    dateHeader.appendChild(th);
    });

  const filteredTasks =
    selectedCategory === "SEMUA"
      ? tasks
      : tasks.filter(task => taskCategory[task] === selectedCategory);

  filteredTasks.forEach(task => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td class="sticky">${task}</td>`;

      dates.forEach(() => {
        const td = document.createElement("td");
        td.innerHTML = `<input type="checkbox">`;
        tr.appendChild(td);
      });

      dailyBody.appendChild(tr);
  });
}

// new
const weeklyTasks = [
  "Merenung - tafakur - berfikir mendalam - reflektif: dinamika internal sehari hari", 
  "Iqra' mengamati menghayati realitas - peristiwa: kebangsaan - keumatan eksternal sehari2",
  "Forum sejarah Golden Age: (solusi defisit pergulatan hidup) mengambil pelajaran untuk membangkitkan =>akal - rasional - filsafat<=",
  "Forum sejarah Golden Age: (solusi defisit pergulatan hidup) mengambil pelajaran untuk membangkitkan =>keberanian<=",
  "Relaksasi - refreshing: jgn lupa bahagia - menikmati hidup - olah rasa berhenti sejenak (jeda - cooling down)",
  "Spiritual: untuk perasaan Ketuhanan & menghadapi godaan rasa, bisikan syetan / jin & moral hazard",
  "wirid - doktrin kejiwaan: (= rasionalitas wirid tradisional) ikrar memulai aktifitas, doa2, visi2, tekad2, rencana2, urgent2, ..."
];

const weeklyTaskCategory = {
  // =======================
  // AKAL
  // =======================
  "Merenung - tafakur - berfikir mendalam - reflektif: dinamika internal sehari hari": "AKAL",

  "Iqra' mengamati menghayati realitas - peristiwa: kebangsaan - keumatan eksternal sehari2": "AKAL",

  "Forum sejarah Golden Age: (solusi defisit pergulatan hidup) mengambil pelajaran untuk membangkitkan =>akal - rasional - filsafat<=": "AKAL",

  // =======================
  // KEBERANIAN
  // =======================
  "Forum sejarah Golden Age: (solusi defisit pergulatan hidup) mengambil pelajaran untuk membangkitkan =>keberanian<=": "KEBERANIAN",

  // =======================
  // MANAJEMEN ENERGI
  // =======================
  "Relaksasi - refreshing: jgn lupa bahagia - menikmati hidup - olah rasa berhenti sejenak (jeda - cooling down)": "MANAJEMEN ENERGI",

  "Spiritual: untuk perasaan Ketuhanan & menghadapi godaan rasa, bisikan syetan / jin & moral hazard": "MANAJEMEN ENERGI",

  "wirid - doktrin kejiwaan: (= rasionalitas wirid tradisional) ikrar memulai aktifitas, doa2, visi2, tekad2, rencana2, urgent2, ...": "MANAJEMEN ENERGI"
};

const weeklyHeader = document.getElementById("weeklyHeader");
const weeklyBody = document.getElementById("weeklyBody");

function renderWeeklyGrid(start, end) {
  const weeks = getWeeksFromRange(start, end);

  weeklyHeader.innerHTML = `<th class="sticky">Nama Komitmen</th>`;
  weeklyBody.innerHTML = "";

  weeks.forEach(week => {
    const th = document.createElement("th");
    th.dataset.week = week.index;
    th.innerHTML = `
      <div>Minggu ${week.index}</div>
      <small>
        ${week.start.getDate()}–${week.end.getDate()}
      </small>
    `;
    weeklyHeader.appendChild(th);
  });

  const filteredWeeklyTasks =
    selectedCategory === "SEMUA"
      ? weeklyTasks
      : weeklyTasks.filter(task => weeklyTaskCategory[task] === selectedCategory);

  filteredWeeklyTasks.forEach(task => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td class="sticky">${task}</td>`;

    weeks.forEach(() => {
      const td = document.createElement("td");
      td.innerHTML = `<input type="checkbox">`;
      tr.appendChild(td);
    });

    weeklyBody.appendChild(tr);
  });
}


/* Flatpickr Range Picker */
flatpickr("#dateRange", {
  mode: "range",
  dateFormat: "d M Y",
  locale: "id",
  onClose(selectedDates) {
    if (selectedDates.length === 2) {

      // ✅ SIMPAN RANGE
      rangeStartDate = selectedDates[0];
      rangeEndDate   = selectedDates[1];

      console.log("RANGE:", rangeStartDate, rangeEndDate);

      // ✅ RENDER HARIAN
      renderTable(
        generateDates(rangeStartDate, rangeEndDate)
      );

      // ✅ RENDER MINGGUAN (GRID)
      renderWeeklyGrid(rangeStartDate, rangeEndDate);

      // ✅ APPLY DATA JIKA SUDAH ADA
      if (cachedHarian?.length) {
        applyDailyData(cachedHarian);
      }

      if (cachedMingguan?.length) {
        applyWeeklyGrid(cachedMingguan);
      }
    }
  }
});


/* Kalender untuk tanggal selesai tugas mingguan */
flatpickr(".weekly-date", {
  dateFormat: "Y-m-d",
  locale: "id",
  disableMobile: true
});

document.querySelectorAll(".category-btn").forEach(btn=>{

    btn.addEventListener("click",()=>{

        document.querySelector(".category-btn.active")
        ?.classList.remove("active");

        btn.classList.add("active");

        selectedCategory = btn.dataset.category;

      if (rangeStartDate && rangeEndDate) {
          renderTable(
              generateDates(rangeStartDate, rangeEndDate)
          );

          renderWeeklyGrid(
              rangeStartDate,
              rangeEndDate
          );

          applyDailyData(cachedHarian);

          applyWeeklyGrid(cachedMingguan);
      }
    });
});

// UpdateProgres
// baru
// const userSelect = document.getElementById("userSelect");
// const submitBtn = document.getElementById("submitBtn");
// baru
const modal = document.getElementById("nameModal");
const closeModal = document.getElementById("closeModal");

submitBtn.addEventListener("click", (e) => {
  if (userSelect.value === "") {
    e.preventDefault();
    modal.style.display = "flex";
    return;
  }

  // nanti di sini logic submit ke Apps Script
  console.log("Submit aman, nama:", userSelect.value);
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
  userSelect.focus(); // UX kecil tapi penting
});

// BackEnd
// const WEB_APP_URL = "https://wahyuputraramadhan21.vercel.app/api/submit";

    function getWeekOfMonth(date) {
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    const dayOfMonth = date.getDate();
    return Math.ceil(dayOfMonth / 7);
    }


// submitBtn.addEventListener("click", async () => {
//   if (userSelect.value === "") {
//     openModal();
//     return;
//   }

//   const harian = [];
//   const dateHeaders = Array.from(dateHeader.querySelectorAll("th")).slice(1);


//   document.querySelectorAll("#dailyBody tr").forEach((row, rowIndex) => {
//     const taskName = row.querySelector(".sticky").textContent;
//     const checkboxes = row.querySelectorAll("input[type='checkbox']");

//     checkboxes.forEach((cb, i) => {
//       if (cb.checked) {
//         harian.push({
//           tanggal: dateHeaders[i].dataset.date, // ⬅️ yyyy-mm-dd
//           tugas: taskName,
//           status: "Selesai"
//         });
//       }
//     });
//   });

// const mingguan = [];

// document.querySelectorAll(".weekly-table tbody tr").forEach(row => {
//   const tanggalSelesai = row.querySelector(".weekly-date").value;
//   if (!tanggalSelesai) return;

//   const selesaiDate = new Date(tanggalSelesai);
//   const mingguKe = getWeekOfMonth(selesaiDate);

//   mingguan.push({
//     tugas: row.children[0].dataset.task, // aman dari label UI
//     status: row.querySelector(".weekly-status").value,
//     tanggal_selesai: tanggalSelesai,
//     minggu_ke: mingguKe
//   });
// });

// console.log("MINGGUAN PAYLOAD:", mingguan);

//   const payload = {
//     user: userSelect.value,
//     harian,
//     mingguan
//   };

//   await fetch(WEB_APP_URL, {
//     method: "POST",
//     body: JSON.stringify(payload)
//   });

//   alert("✅ Progress berhasil diupdate!");
// });

// new
// submitBtn.addEventListener("click", async (e) => {
//   if (userSelect.value === "") {
//     e.preventDefault();
//     modal.style.display = "flex";
//     return;
//   }

//   /* =====================
//      KUMPULKAN DATA HARIAN
//      ===================== */
//   const harian = [];
//   const dates = Array.from(dateHeader.querySelectorAll("th"))
//     .slice(1)
//     .map(th => th.dataset.date);

//   document.querySelectorAll("#dailyBody tr").forEach(row => {
//     const taskName = row.querySelector(".sticky").textContent;
//     const checkboxes = row.querySelectorAll("input[type='checkbox']");

//     checkboxes.forEach((cb, i) => {
//       if (cb.checked) {
//         harian.push({
//           tanggal: dates[i],
//           tugas: taskName,
//           status: "Selesai"
//         });
//       }
//     });
//   });

//   /* =====================
//      KUMPULKAN DATA MINGGUAN (GRID)
//      ===================== */
//   const mingguan = [];

//   document.querySelectorAll("#weeklyBody tr").forEach(row => {
//     const task = row.querySelector(".sticky").textContent;
//     const checkboxes = row.querySelectorAll("input[type='checkbox']");

//     checkboxes.forEach((cb, i) => {
//       if (cb.checked) {
//         mingguan.push({
//           tugas: task,
//           minggu_ke: i + 1,
//           status: "Selesai"
//         });
//       }
//     });
//   });

//   console.log("PAYLOAD MINGGUAN:", mingguan);

//   /* =====================
//      KIRIM KE BACKEND
//      ===================== */
//   const payload = {
//     user: userSelect.value,
//     harian,
//     mingguan
//   };

//   console.log("FINAL PAYLOAD:", payload);

//   await fetch(WEB_APP_URL, {
//     method: "POST",
//     headers: {
//     "Content-Type": "application/json"
//   },
//     body: JSON.stringify(payload)
//   });

//   alert("✅ Progress berhasil diupdate!");
// });


// baru
submitBtn.addEventListener("click", async (e) => {
  if (userSelect.value === "") {
    e.preventDefault();
    modal.style.display = "flex";
    return;
  }

  // 1. TAMPILKAN LOADING OVERLAY
  const updateLoading = document.getElementById('updateLoading');
  const loadingText = document.getElementById('loadingText');
  const loadingSubtext = document.getElementById('loadingSubtext');

  // Munculkan Pop-up untuk Update
  if (updateLoading && loadingText) {
    updateLoading.style.display = "flex";
    loadingText.textContent = "Sedang Memproses...";
    loadingSubtext.textContent = "Progres Anda sedang dikirim ke server.";
  }

  // Matikan tombol agar tidak di-klik dua kali
  submitBtn.disabled = true;
  submitBtn.innerText = "Memproses...";

  /* =====================
     KUMPULKAN DATA HARIAN (FILTER DUPLIKAT)
     ===================== */
  const harian = [];
  const dates = Array.from(dateHeader.querySelectorAll("th"))
    .slice(1)
    .map(th => th.dataset.date);

  document.querySelectorAll("#dailyBody tr").forEach(row => {
    const taskName = row.querySelector(".sticky").textContent.trim();
    const checkboxes = row.querySelectorAll("input[type='checkbox']");

    checkboxes.forEach((cb, i) => {
      const tgl = dates[i];
      if (cb.checked) {
        // CEK: Apakah data ini sudah ada di cachedHarian?
        const sudahAda = cachedHarian.some(old => 
          old.tanggal === tgl && old.tugas === taskName
        );

        if (!sudahAda) {
          harian.push({
            tanggal: tgl,
            tugas: taskName,
            status: "Selesai"
          });
        }
      }
    });
  });

  /* =====================
     KUMPULKAN DATA MINGGUAN (FILTER DUPLIKAT)
     ===================== */
  const mingguan = [];
  document.querySelectorAll("#weeklyBody tr").forEach(row => {
    const task = row.querySelector(".sticky").textContent.trim();
    const checkboxes = row.querySelectorAll("input[type='checkbox']");

    checkboxes.forEach((cb, i) => {
      const mingguKe = i + 1;
      if (cb.checked) {
        // CEK: Apakah sudah ada di cachedMingguan?
        const sudahAda = cachedMingguan.some(old => 
          old.tugas === task && parseInt(old.minggu_ke) === mingguKe
        );

        if (!sudahAda) {
          mingguan.push({
            tugas: task,
            minggu_ke: mingguKe,
            status: "Selesai"
          });
        }
      }
    });
  });

  // CEK: Jika tidak ada data baru
  if (harian.length === 0 && mingguan.length === 0) {
    updateLoading.style.display = "none";
    alert("Semua data yang dipilih sudah tersimpan sebelumnya.");
    submitBtn.disabled = false;
    submitBtn.innerText = "Update Progress";
    return;
  }

  /* =====================
     KIRIM KE BACKEND
     ===================== */
  const payload = {
    user: userSelect.value,
    harian,
    mingguan
  };

  try {
    const response = await fetch(WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user: userSelect.value, harian, mingguan })
    });

    if (response.ok) {
      if (loadingText) {
        loadingText.textContent = "Menyegarkan Data...";
        loadingSubtext.textContent = "Mengambil data terbaru dari server...";
      }
      
      await loadUserData(userSelect.value); 
      alert("✅ Progress berhasil diupdate!");
    }
  } catch (err) {
    alert("❌ Gagal mengirim data: " + err.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerText = "Update Progress";
    if (updateLoading) updateLoading.style.display = "none";
  }
});
// baru

// doget
userSelect.addEventListener("change", async () => {
  const user = userSelect.value;
  if (!user) return;

  const res = await fetch(`${WEB_APP_URL}?user=${encodeURIComponent(user)}`);
  const data = await res.json();

  console.log("DATA DARI SERVER:", data);
  console.log("MINGGUAN DARI SERVER:", data.mingguan);


  // ⬇️ SIMPAN, JANGAN APPLY DULU
  cachedHarian = data.harian || [];
  cachedMingguan = data.mingguan || [];

  renderHistory(cachedHarian, cachedMingguan);

  if (typeof applyWeeklyData === "function") {
    applyWeeklyData(cachedMingguan);
  }
});

// baru
// tamabahan doget
function renderHistory(harian = [], mingguan = []) {
  const container = document.getElementById("historyContent");
  const dateRangeInput = document.getElementById('dateRange');
  const updateLoading = document.getElementById('updateLoading'); // Ambil element overlay loading
  
  // 1. Buat kontainer kosong sementara (fragment) untuk efisiensi render
  const fragment = document.createDocumentFragment();

  // Jika tidak ada data sama sekali
  if (harian.length === 0 && mingguan.length === 0) {
    container.innerHTML = `<p class="muted">Belum ada riwayat.</p>`;
    
    // Pastikan loading ditutup dan filter dibuka
    if (updateLoading) updateLoading.style.display = "none";
    dateRangeInput.disabled = false;
    dateRangeInput.style.opacity = "1";
    dateRangeInput.placeholder = "Klik untuk pilih tanggal";
    return;
  }

  // 2. ===== BAGIAN HARIAN =====
  if (harian.length > 0) {
    const hTitle = document.createElement("h4");
    hTitle.textContent = "📅 Progres Harian";
    fragment.appendChild(hTitle);

    harian
      .slice(-10)
      .reverse()
      .forEach(item => {
        const div = document.createElement("div");
        div.className = "history-item";
        div.innerHTML = `
          <b>${item.tugas}</b>
          <span>— ${item.tanggal} (${item.status})</span>
        `;
        fragment.appendChild(div);
      });
  }

  // 3. ===== BAGIAN MINGGUAN =====
  if (mingguan.length > 0) {
    const mTitle = document.createElement("h4");
    mTitle.textContent = "📆 Progres Mingguan";
    fragment.appendChild(mTitle);

    mingguan
      .slice(-5)
      .reverse()
      .forEach(item => {
        const div = document.createElement("div");
        div.className = "history-item weekly";
        div.innerHTML = `
          <b>${item.tugas}</b>
          <span>
            — Minggu ke-${item.minggu_ke}
            ${item.tanggal_selesai ? `(${item.tanggal_selesai})` : ""}
            · ${item.status}
          </span>
        `;
        fragment.appendChild(div);
      });
  }

  // 4. MASUKKAN KE DOM
  container.innerHTML = ""; 
  container.appendChild(fragment);

  // 5. FINISH: Tutup loading overlay dan aktifkan kembali filter tanggal
  if (updateLoading) updateLoading.style.display = "none";
  
  dateRangeInput.disabled = false;
  dateRangeInput.style.opacity = "1";
  dateRangeInput.placeholder = "Klik untuk pilih tanggal";
  
  // 6. Sinkronisasi Tabel: Jika filter tanggal sudah aktif, langsung perbarui tampilan tabel
  if (rangeStartDate && rangeEndDate) {
      renderTable(generateDates(rangeStartDate, rangeEndDate));
      renderWeeklyGrid(rangeStartDate, rangeEndDate);
      applyDailyData(cachedHarian);
      applyWeeklyGrid(cachedMingguan);
  }
  console.log("Render selesai, loading ditutup, filter diaktifkan.");
}// baru

function applyDailyData(harian) {
  console.log("ISI HARIAN:", harian);

  // reset dulu
  document
    .querySelectorAll("#dailyBody input[type='checkbox']")
    .forEach(cb => (cb.checked = false));

  harian.forEach(item => {
    const { tanggal, tugas } = item;

    const th = document.querySelector(
      `#dateHeader th[data-date="${tanggal}"]`
    );

    console.log("MATCH TEST:", tanggal, th?.dataset.date);

    if (!th) return;

    const colIndex =
      Array.from(th.parentNode.children).indexOf(th) - 1;

    const row = Array.from(
      document.querySelectorAll("#dailyBody tr")
    ).find(tr =>
      tr.querySelector(".sticky").textContent.trim() === tugas
    );

    if (!row) return;

    const checkbox = row.querySelectorAll("input[type='checkbox']")[colIndex];
    if (checkbox) checkbox.checked = true;
  });
}


// function mingguan
// function applyWeeklyData(mingguan) {
//   console.log("ISI MINGGUAN:", mingguan);

//   // reset dulu UI
//   document
//     .querySelectorAll(".weekly-table tbody tr")
//     .forEach(row => {
//       row.querySelector(".weekly-status").value = "Belum";
//       row.querySelector(".weekly-date")._flatpickr.clear();

//       // hapus label minggu kalau ada
//       const label = row.querySelector(".week-label");
//       if (label) label.remove();
//     });

//   // kelompokkan data berdasarkan tugas
//   const grouped = {};

//   mingguan.forEach(item => {
//     if (!grouped[item.tugas]) {
//       grouped[item.tugas] = [];
//     }
//     grouped[item.tugas].push(item);
//   });

//   // ambil data TERAKHIR per tugas
//   Object.keys(grouped).forEach(tugas => {
//     const latest = grouped[tugas].sort(
//       (a, b) => b.minggu_ke - a.minggu_ke
//     )[0];

//     const row = Array.from(
//       document.querySelectorAll(".weekly-table tbody tr")
//     ).find(tr =>
//       tr.children[0].dataset.task === tugas
//     );

//     if (!row) return;

//     row.querySelector(".weekly-status").value = latest.status;

//     if (latest.tanggal_selesai) {
//       row
//         .querySelector(".weekly-date")
//         ._flatpickr.setDate(latest.tanggal_selesai, true);
//     }

//     // 👉 TAMBAH LABEL MINGGU
//     const label = document.createElement("small");
//     label.className = "week-label";
//     label.style.display = "block";
//     label.style.color = "#888";
//     label.textContent = `Minggu ke-${latest.minggu_ke}`;

//     row.children[0].appendChild(label);
//   });
// }



// new
function applyWeeklyGrid(mingguan) {
  document
    .querySelectorAll("#weeklyBody input[type='checkbox']")
    .forEach(cb => (cb.checked = false));

  mingguan.forEach(item => {
    const { tugas, minggu_ke } = item;

    const row = Array.from(
      document.querySelectorAll("#weeklyBody tr")
    ).find(tr =>
      tr.querySelector(".sticky").textContent.trim() === tugas
    );

    if (!row) return;

    const checkbox = row.querySelectorAll(
      'input[type="checkbox"]'
    )[minggu_ke - 1];

    if (checkbox) checkbox.checked = true;
  });
}
