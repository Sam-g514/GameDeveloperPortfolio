//function to open tabs
function OpenTab(event, tabName) {

    let i;
    let tabContent;
    let tabButton;

    // Get all content sections
    tabContent = document.getElementsByClassName("tabContent");

    // Hide all content sections
    for (i = 0; i < tabContent.length; i++) {
        tabContent[i].classList.remove("active");
    }

    // Get all tab buttons
    tabButton = document.getElementsByClassName("tab-button");

    // Remove active styling from all buttons
    for (i = 0; i < tabButton.length; i++) {
        tabButton[i].classList.remove("active");
    }

    // Activate selected content
    document.getElementById(tabName).classList.add("active");

    // Activate selected button
    event.currentTarget.classList.add("active");
}
