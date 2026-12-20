const btnpopup = document.querySelector(".buttonLogin");
const closeIcon = document.querySelector(".closeIcon");
const loginlink = document.querySelector(".loginlink");
const registerlink = document.querySelector(".registerlink");
const wrapper = document.querySelector(".wrapper");
const cover = document.getElementById("cover");
const main = document.getElementById("main");

if (cover) {
    cover.classList.add("hide");
}

// Switch between Login and Register views
if (registerlink && wrapper) {
    registerlink.addEventListener('click', (e) => {
        e.preventDefault();
        wrapper.classList.add('active');
    });
}

if (loginlink && wrapper) {
    loginlink.addEventListener('click', (e) => {
        e.preventDefault();
        wrapper.classList.remove('active');
    });
}

// Show popup modal on Login button click
if (btnpopup && cover && main && wrapper) {
    btnpopup.addEventListener('click', () => {
        cover.classList.add('show');
        cover.classList.remove('hide');
        main.classList.add("hide");
        wrapper.classList.add('active-popup');
    });
}

// Close popup modal on close icon click
if (closeIcon && wrapper) {
    closeIcon.addEventListener('click', () => {
        wrapper.classList.remove('active-popup');
        window.location.reload();
    });
}

// Click outside modal to close
if (cover && wrapper && main) {
    cover.addEventListener('click', (e) => {
        if (e.target === cover) {
            wrapper.classList.remove('active-popup');
            cover.classList.remove('show');
            cover.classList.add('hide');
            main.classList.remove('hide');
        }
    });
}
