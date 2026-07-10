
  // Draw the safe-route path once hero is in view
  const safePath = document.getElementById('safePath');
  const pulseNode = document.getElementById('pulseNode');
  requestAnimationFrame(()=>{
    safePath.classList.add('draw');
    setTimeout(()=> pulseNode.classList.add('on'), 2200);
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el=> io.observe(el));

  // Testimonial rotator
  const testimonials = [
    { text: "I am constantly inspired by the dedication of the team at I4SAFE. Their comprehensive approach to trafficking, exploitation and displacement is impressive.", who: "Community Partner" },
    { text: "Working with I4SAFE has been an eye‑opening experience. The organisation's commitment to raising awareness and advocating for stronger policies is commendable.", who: "Programme Volunteer" },
    { text: "Joining I4SAFE has been a life‑changing experience for me. I've witnessed firsthand the impact we can make when we come together against trafficking.", who: "Youth Chapter Member" }
  ];
  let tIndex = 0;
  const quoteText = document.getElementById('quoteText');
  const quoteWho = document.getElementById('quoteWho');
  const dotsWrap = document.getElementById('quoteDots');
  testimonials.forEach((_, i)=>{
    const d = document.createElement('button');
    if(i===0) d.classList.add('active');
    d.addEventListener('click', ()=> setTestimonial(i));
    dotsWrap.appendChild(d);
  });
  function setTestimonial(i){
    tIndex = i;
    quoteText.textContent = testimonials[i].text;
    quoteWho.textContent = testimonials[i].who;
    [...dotsWrap.children].forEach((d,j)=> d.classList.toggle('active', j===i));
  }
  setInterval(()=>{ setTestimonial((tIndex+1) % testimonials.length); }, 6000);
