(() => {
  const yesButton = document.getElementById('yes-button');
  const maybeButton = document.getElementById('maybe-button');
  const actions = document.getElementById('actions');
  const response = document.getElementById('response');
  const responseIcon = document.getElementById('response-icon');
  const responseTitle = document.getElementById('response-title');
  const responseCopy = document.getElementById('response-copy');
  const copyButton = document.getElementById('copy-button');
  const toast = document.getElementById('toast');
  let toastTimer;
  let replyText = '';

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2600);
  }

  function showResponse({ icon, title, copy, showCopy = false, reply = '' }) {
    actions.hidden = true;
    responseIcon.textContent = icon;
    responseTitle.textContent = title;
    responseCopy.textContent = copy;
    replyText = reply;
    copyButton.hidden = !showCopy;
    response.hidden = false;
  }

  yesButton.addEventListener('click', () => {
    showResponse({
      icon: '♥',
      title: 'پس قرارمون رو بذاریم! ✨',
      copy: 'چه خوب! حالا فقط کافیه با هم یه روز و ساعت و کافه‌ی دوست‌داشتنی انتخاب کنیم. مشتاق این شروع قشنگم.',
      showCopy: true,
      reply: 'ماهین، دعوت دیت اولت رو با خوشحالی قبول می‌کنم! بیا برای زمان و مکانش هماهنگ کنیم. ♥'
    });
    document.querySelector('.invitation').classList.add('accepted');
  });

  maybeButton.addEventListener('click', () => {
    showResponse({
      icon: '♡',
      title: 'کاملاً قابل درکه',
      copy: 'هیچ عجله‌ای نیست، ماهین. هر وقت و هر جور که راحت بودی. ممنون که به دعوت من فکر می‌کنی.'
    });
  });

  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(replyText);
      showToast('پاسخ کپی شد؛ می‌تونی برام بفرستیش.');
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = replyText;
      textArea.setAttribute('readonly', '');
      textArea.style.position = 'absolute';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      const copied = document.execCommand('copy');
      textArea.remove();
      showToast(copied ? 'پاسخ کپی شد؛ می‌تونی برام بفرستیش.' : 'امکان کپی خودکار نبود؛ متن پاسخ رو انتخاب کن.');
    }
  });
})();