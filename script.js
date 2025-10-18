const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

function setError(el, msg){
  const small = el.parentElement.querySelector('.error');
  small.textContent = msg || '';
}

function notEmpty(v){ return v.trim().length > 0; }
function validEmail(v){ return emailRe.test(v.trim()); }

function setFormMessage(form, text){
  form.querySelector('.form-message').textContent = text || '';
}

// ===== Реєстрація =====
(function initRegister(){
  const form = document.getElementById('registerForm');
  if(!form) return;

  const name = form.querySelector('#regName');
  const email = form.querySelector('#regEmail');
  const pass = form.querySelector('#regPass');
  const pass2 = form.querySelector('#regPass2');

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    let ok = true;

    if(!notEmpty(name.value)){ setError(name, 'Ім’я не може бути порожнім'); ok = false; } else setError(name,'');
    if(!validEmail(email.value)){ setError(email, 'Некоректний email'); ok = false; } else setError(email,'');
    if(pass.value.length < 6){ setError(pass, 'Мінімум 6 символів'); ok = false; } else setError(pass,'');
    if(pass2.value !== pass.value){ setError(pass2, 'Паролі не збігаються'); ok = false; } else setError(pass2,'');

    if(!ok){
      setFormMessage(form, 'Виправте помилки у формі.');
      return;
    }

    form.reset();
    setFormMessage(form, 'Форма успішно відправлена!');
  });
})();

// ===== Зворотний зв’язок =====
(function initFeedback(){
  const form = document.getElementById('feedbackForm');
  if(!form) return;

  const name = form.querySelector('#fbName');
  const email = form.querySelector('#fbEmail');
  const msg = form.querySelector('#fbMsg');

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    let ok = true;

    if(!notEmpty(name.value)){ setError(name, 'Ім’я не може бути порожнім'); ok=false; } else setError(name,'');
    if(!validEmail(email.value)){ setError(email, 'Некоректний email'); ok=false; } else setError(email,'');
    if(!notEmpty(msg.value)){ setError(msg, 'Повідомлення не може бути порожнім'); ok=false; } else setError(msg,'');

    if(!ok){
      setFormMessage(form, 'Виправте помилки у формі.');
      return;
    }

    form.reset();
    setFormMessage(form, 'Форма успішно відправлена!');
  });
})();
