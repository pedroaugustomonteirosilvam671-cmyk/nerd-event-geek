document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const navMenu = document.getElementById('navMenu');

  menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    const icon = menuBtn.querySelector('i');
    icon.classList.toggle('ph-list');
    icon.classList.toggle('ph-x');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      const icon = menuBtn.querySelector('i');
      icon.classList.add('ph-list');
      icon.classList.remove('ph-x');
    });
  });

  const targetDate = new Date('2026-12-18T10:00:00');

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate.getTime() - now;

    if (diff <= 0) return;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(d).padStart(2, '0');
    document.getElementById('hours').textContent = String(h).padStart(2, '0');
    document.getElementById('minutes').textContent = String(m).padStart(2, '0');
    document.getElementById('seconds').textContent = String(s).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  const tabPills = document.querySelectorAll('.tab-pill');
  const scheduleBoxes = document.querySelectorAll('.schedule-box');

  tabPills.forEach(pill => {
    pill.addEventListener('click', () => {
      tabPills.forEach(p => p.classList.remove('active'));
      scheduleBoxes.forEach(b => b.classList.remove('active'));

      pill.classList.add('active');
      document.getElementById(pill.dataset.tab).classList.add('active');
    });
  });

  const whatsappInput = document.getElementById('whatsapp');
  whatsappInput.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (val.length > 6) {
      val = `(${val.slice(0, 2)}) ${val.slice(2, 7)}-${val.slice(7)}`;
    } else if (val.length > 2) {
      val = `(${val.slice(0, 2)}) ${val.slice(2)}`;
    } else if (val.length > 0) {
      val = `(${val}`;
    }
    e.target.value = val;
  });

  const leadForm = document.getElementById('leadForm');
  const successState = document.getElementById('successState');

  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const whatsapp = document.getElementById('whatsapp');
    const interesse = document.getElementById('interesse');

    if (nome.value.trim().length < 2) {
      nome.parentElement.classList.add('invalid');
      valid = false;
    } else {
      nome.parentElement.classList.remove('invalid');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      email.parentElement.classList.add('invalid');
      valid = false;
    } else {
      email.parentElement.classList.remove('invalid');
    }

    if (whatsapp.value.replace(/\D/g, '').length < 10) {
      whatsapp.parentElement.classList.add('invalid');
      valid = false;
    } else {
      whatsapp.parentElement.classList.remove('invalid');
    }

    if (!interesse.value) {
      interesse.parentElement.classList.add('invalid');
      valid = false;
    } else {
      interesse.parentElement.classList.remove('invalid');
    }

    if (valid) {
      const novoLead = {
        nome: nome.value.trim(),
        email: email.value.trim(),
        whatsapp: whatsapp.value.trim(),
        interesse: interesse.value,
        cupom: 'NERDVIP35',
        dataCadastro: new Date().toISOString()
      };

      const leadsSalvos = JSON.parse(localStorage.getItem('nerdEventLeads') || '[]');
      leadsSalvos.push(novoLead);
      localStorage.setItem('nerdEventLeads', JSON.stringify(leadsSalvos));

      document.getElementById('userNick').textContent = novoLead.nome;
      leadForm.style.display = 'none';
      successState.style.display = 'block';
    }
  });

  document.getElementById('copyCoupon').addEventListener('click', () => {
    navigator.clipboard.writeText('NERDVIP35').then(() => {
      document.getElementById('copyFeedback').textContent = 'Cupom NERDVIP35 copiado!';
    });
  });
});