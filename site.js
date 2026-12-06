const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const lesson = document.getElementById('cafe-lesson');
if (lesson) {
  const start = lesson.querySelector('.lesson-start');
  const video = lesson.querySelector('video');
  const panel = lesson.querySelector('.lesson-panel');
  const question = lesson.querySelector('.lesson-question');
  const result = lesson.querySelector('.lesson-result');
  const answerLanguage = document.documentElement.lang === 'en' ? 'es' : 'en';
  question.querySelector('.lesson-choices').lang = answerLanguage;
  result.querySelector('.lesson-answer').lang = answerLanguage;

  const skip = lesson.querySelector('.lesson-skip');
  function showChoices() {
    if (skip.hidden) return;
    skip.hidden = true;
    video.pause();
    panel.hidden = false;
    question.hidden = false;
    question.querySelector('h2').focus({ preventScroll: true });
  }

  function playLesson() {
    start.hidden = true;
    result.hidden = true;
    panel.hidden = true;
    question.hidden = true;
    skip.hidden = false;
    video.hidden = false;
    video.currentTime = 0;
    // The poster and question remain usable if the clip cannot be played.
    video.play().catch(() => { video.hidden = true; showChoices(); });
    skip.focus({ preventScroll: true });
  }

  video.addEventListener('ended', showChoices);
  video.addEventListener('error', () => { video.hidden = true; showChoices(); });
  skip.addEventListener('click', showChoices);
  start.hidden = false;
  start.addEventListener('click', playLesson);
  lesson.querySelector('.lesson-retry').addEventListener('click', playLesson);
  for (const choice of question.querySelectorAll('button')) {
    choice.addEventListener('click', () => {
      video.pause();
      question.hidden = true;
      const response = choice.hasAttribute('data-correct') ? 'correct' : 'incorrect';
      for (const message of result.querySelectorAll('[data-response]')) {
        message.hidden = message.dataset.response !== response;
      }
      result.hidden = false;
      result.querySelector('h2').focus({ preventScroll: true });
    });
  }

  const mobileStore = /Android/i.test(navigator.userAgent) ? 'android'
    : /iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'ios' : null;
  if (mobileStore) {
    const preferred = result.querySelector(`[data-store="${mobileStore}"]`);
    preferred.classList.add('preferred');
    preferred.parentElement.prepend(preferred);
  }
}
