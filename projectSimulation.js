const menu = document.getElementById("menuIcon");
const cancel = document.getElementById("cancelIcon");
const menuClick = () => {
    menu.style.display="none"
    cancel.style.display="flex"
};

const cancelClick = () => {
    menu.style.display="flex"
    cancel.style.display="none"
};