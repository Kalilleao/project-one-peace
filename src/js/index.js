const buttons = document.querySelectorAll('.button');
const character = document.querySelectorAll(".character");

buttons.forEach((button, index) =>{
    button.addEventListener("click", () => {

        deSelectedButton();
        deCharacterSelected();

        button.classList.add("selected");
        character[index].classList.add("selected");
        
    });
});

function deCharacterSelected() {
    const characterSelected = document.querySelector(".character.selected");
    characterSelected.classList.remove("selected");
}

function deSelectedButton() {
    const buttonSelected = document.querySelector(".button.selected");
    buttonSelected.classList.remove("selected");
}