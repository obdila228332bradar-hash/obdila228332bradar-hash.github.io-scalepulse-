var sym = '$';
function get(id) { return document.getElementById(id); }
function fmt(n) { return sym + Math.round(n).toLocaleString('en-US'); }

function updateROI() {
  var spend = parseFloat(get('spend').value);
  var cpc = parseFloat(get('cpc').value);
  var conv = parseFloat(get('conv').value);
  var aov = parseFloat(get('aov').value);

  get('spendOut').textContent = fmt(spend);
  get('cpcOut').textContent = sym + cpc.toFixed(2);
  get('convOut').textContent = conv.toFixed(1) + '%';
  get('aovOut').textContent = fmt(aov);

  var clicks = spend / cpc;
  var sales = clicks * (conv / 100);
  var rev = sales * aov;
  var profit = rev - spend;
  var roas = rev / spend;
  var roi = (profit / spend) * 100;
  var cpa = sales > 0 ? spend / sales : 0;

  get('clicksOut').textContent = Math.round(clicks).toLocaleString('en-US');
  get('leadsOut').textContent = Math.round(sales).toLocaleString('en-US');
  get('cpaOut').textContent = sym + cpa.toFixed(2);
  get('revOut').textContent = fmt(rev);
  get('roasOut').textContent = 'ROAS: ' + roas.toFixed(2) + 'x • ' + Math.round(roi) + '% ROI';

  var pEl = get('profitOut');
  pEl.textContent = (profit >= 0 ? '+' : '-') + fmt(Math.abs(profit));
  pEl.style.color = profit >= 0 ? '#34d399' : '#f43f5e';

  var totalVol = Math.max(rev, spend);
  var costPct = Math.min(100, Math.round((spend / totalVol) * 100));
  get('barCost').style.width = costPct + '%';
  get('barProf').style.width = (profit > 0 ? (100 - costPct) : 0) + '%';
}

document.querySelectorAll('.ch').forEach(function(btn) {
  btn.onclick = function() {
    document.querySelectorAll('.ch').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    get('cpc').value = btn.getAttribute('data-cpc');
    get('conv').value = btn.getAttribute('data-conv');
    updateROI();
  };
});

get('curUsd').onclick = function() {
  sym = '$';
  get('curUsd').classList.add('active');
  get('curEur').classList.remove('active');
  updateROI();
};

get('curEur').onclick = function() {
  sym = '€';
  get('curEur').classList.add('active');
  get('curUsd').classList.remove('active');
  updateROI();
};

['spend', 'cpc', 'conv', 'aov'].forEach(function(id) {
  get(id).addEventListener('input', updateROI);
});

get('copyBtn').onclick = function() {
  var txt = 'Paid Ads Forecast: Spend ' + get('spendOut').textContent + ' -> Revenue ' + get('revOut').textContent + ' (' + get('roasOut').textContent + ')';
  navigator.clipboard.writeText(txt);
  var btn = get('copyBtn');
  btn.textContent = '✓ Copied to Clipboard!';
  setTimeout(function() { btn.textContent = 'Copy Forecast Report to Clipboard'; }, 1800);
};

updateROI();
