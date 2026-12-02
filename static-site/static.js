const modes = ['CONVEYOR', 'DOOMSCROLL', 'SQUARED'];
let modeIndex = 0;
const modeButton = document.querySelector('#mode');
modeButton.addEventListener('click', () => { modeIndex = (modeIndex + 1) % modes.length; modeButton.textContent = modes[modeIndex]; document.body.classList.toggle('doom', modes[modeIndex] === 'DOOMSCROLL'); });
const tools = document.querySelector('#tools');
tools.addEventListener('click', () => { const panel = document.querySelector('#tools-panel'); panel.hidden = !panel.hidden; tools.setAttribute('aria-expanded', String(!panel.hidden)); });
let noticeTimer;
document.addEventListener('click', event => { if (!event.target.closest('[data-unavailable]')) return; const notice = document.querySelector('#feedback'); notice.hidden = false; clearTimeout(noticeTimer); noticeTimer = setTimeout(() => { notice.hidden = true; }, 4000); });
