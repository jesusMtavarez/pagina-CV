document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".layout__menu-toggle");
    const aside = document.querySelector(".layout__aside");
    if (!button || !aside) return;

    const mobile = window.matchMedia("(max-width: 1060px)");
    const setOpen = (open) => {
        aside.classList.toggle("layout__aside--visible", open);
        aside.inert = mobile.matches && !open;
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
    };

    button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
            setOpen(false);
            button.focus();
        }
    });
    mobile.addEventListener("change", () => {
        const previous = document.activeElement;
        setOpen(false);
        if (mobile.matches && aside.contains(previous)) button.focus();
        if (!mobile.matches && previous === button) aside.querySelector(".menu__link--active")?.focus();
    });
    setOpen(false);
});
