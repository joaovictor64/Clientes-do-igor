document.addEventListener('DOMContentLoaded', function() {

  // ===== UTM CAPTURE =====
  const params = new URLSearchParams(window.location.search);
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(key) {
    document.querySelectorAll('input[name="' + key + '"]').forEach(function(el) {
      if (params.get(key)) el.value = params.get(key);
    });
  });

  // ===== PHONE MASK =====
  function phoneMask(input) {
    input.addEventListener('input', function(e) {
      var v = e.target.value.replace(/\D/g, '');
      if (v.length > 11) v = v.slice(0, 11);
      if (v.length > 6) {
        v = '(' + v.slice(0,2) + ') ' + v.slice(2,3) + ' ' + v.slice(3,7) + '-' + v.slice(7);
      } else if (v.length > 2) {
        v = '(' + v.slice(0,2) + ') ' + v.slice(2);
      } else if (v.length > 0) {
        v = '(' + v;
      }
      e.target.value = v;
    });
  }
  document.querySelectorAll('input[name="whatsapp"]').forEach(phoneMask);

  // ===== CHECKBOX TOGGLES =====
  document.querySelectorAll('.checkbox-item').forEach(function(item) {
    item.addEventListener('click', function() {
      var cb = this.querySelector('input[type="checkbox"]');
      cb.checked = !cb.checked;
      this.classList.toggle('checked', cb.checked);
    });
  });

  // ===== FORM SUBMISSION =====
  document.querySelectorAll('.lead-form').forEach(function(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var name = form.querySelector('input[name="nome"]');
      var phone = form.querySelector('input[name="whatsapp"]');
      var valid = true;

      if (!name.value.trim()) { name.classList.add('error'); valid = false; }
      else { name.classList.remove('error'); }

      var phoneDigits = phone.value.replace(/\D/g, '');
      if (phoneDigits.length < 10) { phone.classList.add('error'); valid = false; }
      else { phone.classList.remove('error'); }

      if (!valid) return;

      // Desabilita botão para evitar duplo envio
      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'Enviando...'; }

      // TODO: Integrar via fetch() ao endpoint real
      // fetch('YOUR_ENDPOINT', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(Object.fromEntries(new FormData(form)))
      // }).then(function() { window.location.href = '/obrigado'; })
      // .catch(function() { window.location.href = '/obrigado'; });

      // Redireciona para a página de obrigado (onde o Pixel do Meta é disparado)
      window.location.href = '/obrigado/';
    });
  });

  // ===== INTERSECTION OBSERVER (Scroll Animations) =====
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(function(el) {
    observer.observe(el);
  });

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Hero BG load script removed

  // ===== GALLERY IMAGE FALLBACK =====
  document.querySelectorAll('.gallery-card img').forEach(function(img) {
    img.addEventListener('error', function() {
      this.src = this.dataset.fallback || 'https://images.unsplash.com/photo-1556909211-36987daf7b4d?w=800';
    });
  });

  // ===== COUNTER ANIMATION =====
  var counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var targetStr = el.dataset.count;
        var target = parseFloat(targetStr);
        var isFloat = targetStr.indexOf('.') !== -1;
        var prefix = el.dataset.prefix || '';
        var suffix = el.dataset.suffix || '';
        var duration = 1500;
        var start = 0;
        var startTime = null;

        function animate(timestamp) {
          if (!startTime) startTime = timestamp;
          var progress = Math.min((timestamp - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = eased * target;
          var currentStr = isFloat ? current.toFixed(1) : Math.floor(current);
          el.textContent = prefix + currentStr + suffix;
          if (progress < 1) requestAnimationFrame(animate);
          else el.textContent = prefix + targetStr + suffix;
        }
        requestAnimationFrame(animate);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(function(el) {
    counterObserver.observe(el);
  });
});
