// Category dropdown: menu slides open, chevron rotates, picking an option sets the filter and closes
const categorySelect = document.querySelector('.categorySelect');
const categoryButton = categorySelect.querySelector('.categoryButton');
const categoryLabel = categorySelect.querySelector('.categoryLabel');

function setOpen(isOpen) {
    categorySelect.classList.toggle('isOpen', isOpen);
    categoryButton.setAttribute('aria-expanded', isOpen);
}

categoryButton.addEventListener('click', () => {
    setOpen(!categorySelect.classList.contains('isOpen'));
});

categorySelect.querySelectorAll('.categoryOption').forEach((option) => {
    option.addEventListener('click', () => {
        categoryLabel.textContent = option.textContent;
        setOpen(false);
    });
});

document.addEventListener('click', (event) => {
    if (!categorySelect.contains(event.target)) {
        setOpen(false);
    }
});

// Home button: on the setup screen it only scrolls back to the top
document.querySelector('.home').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Image buttons: a mock session (no real images) so the button states can be tried
const TOTAL_IMAGES = 5;
const MAX_REROLLS = 3;
const LOAD_TIME = 600;

const progress = document.querySelector('.imageProgress');
const backControl = document.querySelector('.backControl');
const rerollControl = document.querySelector('.rerollControl');
const pauseControl = document.querySelector('.pauseControl');
const nextControl = document.querySelector('.nextControl');
const endControl = document.querySelector('.endControl');
const pauseLabel = pauseControl.querySelector('.pauseLabel');

const session = { index: 1, rerollsLeft: MAX_REROLLS, paused: false, loading: false };

function render() {
    progress.textContent = session.loading
        ? `Loading image ${session.index} of ${TOTAL_IMAGES}…`
        : `Image ${session.index} of ${TOTAL_IMAGES}`;
    rerollControl.textContent = `Reroll (${session.rerollsLeft})`;
    rerollControl.disabled = session.rerollsLeft === 0 || session.loading;
    backControl.disabled = session.index <= 1 || session.loading;
    nextControl.disabled = session.index >= TOTAL_IMAGES || session.loading;
    pauseLabel.textContent = session.paused ? 'Play' : 'Pause';
    pauseControl.setAttribute('aria-pressed', String(session.paused));
}

// Fake image load: Back, Next and Reroll stay disabled until it finishes
function loadImage() {
    session.loading = true;
    render();
    setTimeout(() => {
        session.loading = false;
        render();
    }, LOAD_TIME);
}

backControl.addEventListener('click', () => {
    session.index--;
    loadImage();
});

nextControl.addEventListener('click', () => {
    session.index++;
    loadImage();
});

rerollControl.addEventListener('click', () => {
    session.rerollsLeft--;
    loadImage();
});

pauseControl.addEventListener('click', () => {
    session.paused = !session.paused;
    render();
});

// End resets the mock session so the demo can be replayed
endControl.addEventListener('click', () => {
    Object.assign(session, { index: 1, rerollsLeft: MAX_REROLLS, paused: false, loading: false });
    render();
});

render();
