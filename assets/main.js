// Scroll reveal — shared across every page
(function(){
  const revealEls = document.querySelectorAll('.reveal');
  if(!revealEls.length) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el=> io.observe(el));
})();

// Mobile nav dropdown taps (About Us / Focus Area) — hover doesn't work on touch
(function(){
  document.querySelectorAll('.has-drop > a').forEach(a=>{
    a.addEventListener('click', (e)=>{
      if(window.innerWidth <= 980){
        e.preventDefault();
        a.parentElement.classList.toggle('mobile-active');
      }
    });
  });
})();

// Appointment page: focus-area chip selection, synced into a hidden field
(function(){
  const chips = document.querySelectorAll('.chip-group .chip');
  if(!chips.length) return;
  const hiddenField = document.getElementById('ap-focus-area');
  chips.forEach(c=> c.addEventListener('click', ()=>{
    chips.forEach(x=> x.classList.remove('active'));
    c.classList.add('active');
    if(hiddenField) hiddenField.value = c.dataset.name || c.textContent.trim();
  }));
})();

// Real form submission via Web3Forms — used by both the contact form and the
// appointment form. Requires a free access key from https://web3forms.com
// (enter contact@i4safemsj.net, no login needed) pasted into build.py's
// WEB3FORMS_KEY constant.
async function submitToWeb3Forms(form, statusEl, confirmEl){
  const key = form.querySelector('input[name="access_key"]').value;
  if(!key || key === "YOUR_WEB3FORMS_ACCESS_KEY"){
    statusEl.textContent = "Form isn't fully set up yet — an access key from web3forms.com still needs to be added.";
    statusEl.style.color = "#DC2626";
    return;
  }
  const btn = form.querySelector('button[type="submit"]');
  const originalLabel = btn.innerHTML;
  btn.disabled = true;
  btn.textContent = "Sending…";
  statusEl.textContent = "";

  const data = Object.fromEntries(new FormData(form).entries());
  try{
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if(json.success){
      form.style.display = "none";
      confirmEl.classList.add("show");
    } else {
      statusEl.textContent = "Something went wrong sending this — please try again or call us directly.";
      statusEl.style.color = "#DC2626";
      btn.disabled = false;
      btn.innerHTML = originalLabel;
    }
  } catch(err){
    statusEl.textContent = "Couldn't reach the server — check your connection and try again.";
    statusEl.style.color = "#DC2626";
    btn.disabled = false;
    btn.innerHTML = originalLabel;
  }
}

(function(){
  const form = document.getElementById("contactForm");
  if(!form) return;
  const status = document.getElementById("cf-status");
  const confirmEl = document.getElementById("cfConfirm");
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    submitToWeb3Forms(form, status, confirmEl || status);
  });
})();

(function(){
  const form = document.getElementById("appointmentForm");
  if(!form) return;
  const status = document.getElementById("ap-status");
  const confirmEl = document.getElementById("apptConfirm");
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    submitToWeb3Forms(form, status, confirmEl);
  });
})();
