function setBudget(val) {
  state.totalBudget = Number(val) || 0;
  render();
}

function toggleItem(key) {
  state.items[key].done = !state.items[key].done;
  render();
}

function setCost(key, val) {
  state.items[key].cost = Number(val) || 0;
  render();
}

function render() {
  if (!state) return;
  renderCountdown();
  renderHome();
  renderChecklist();
  renderReport();
}

function renderCountdown() {
  const diff = Math.ceil(
    (RESEPSI_DATE - new Date()) / 86400000
  );
  countdown.innerText =
    diff > 0 ? diff + " hari lagi menuju resepsi" : "Hari bahagia 💍";
}

function renderHome() {
  let total=0, done=0, used=0;
  for (let k in state.items) {
    total++;
    if (state.items[k].done) {
      done++;
      used += state.items[k].cost;
    }
  }
  progressText.innerText =
    total ? Math.round(done/total*100)+"%" : "0%";
  remainingBudget.innerText =
    state.totalBudget ? "Rp "+(state.totalBudget-used).toLocaleString() : "-";
}

function renderChecklist() {
  checklistContainer.innerHTML = "";
  for (let cat in checklistData) {
    const box = document.createElement("div");
    box.className = "category";
    box.innerHTML = `<h3>${cat}</h3>`;
    checklistData[cat].forEach(item=>{
      const key = `${cat}||${item}`;
      if (!state.items[key]) state.items[key]={cost:0,done:false};
      const d = state.items[key];
      box.innerHTML += `
        <div class="item">
          <input type="checkbox" ${d.done?"checked":""}
            onchange="toggleItem('${key}')">
          <span>${item}</span>
          <input type="number" value="${d.cost}"
            onchange="setCost('${key}',this.value)">
        </div>`;
    });
    checklistContainer.appendChild(box);
  }
}

function renderReport() {
  let used=0,done=0,total=0;
  mobileDetail.innerHTML="";
  for (let k in state.items) {
    const d = state.items[k];
    const [cat,item]=k.split("||");
    total++;
    if(d.done){done++;used+=d.cost;}
    mobileDetail.innerHTML+=`
      <div class="report-card">
        <strong>${item}</strong>
        <small>${cat}</small>
        <div class="report-row">
          <span class="${d.done?"done":"pending"}">
            ${d.done?"Selesai":"Belum"}
          </span>
          <span>Rp ${d.cost.toLocaleString()}</span>
        </div>
      </div>`;
  }
  reportTotal.innerText="Rp "+state.totalBudget.toLocaleString();
  reportUsed.innerText="Rp "+used.toLocaleString();
  reportRemaining.innerText="Rp "+(state.totalBudget-used).toLocaleString();
  reportPercent.innerText= total?Math.round(done/total*100)+"%":"0%";
}
