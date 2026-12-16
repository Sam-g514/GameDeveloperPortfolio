//====================================
// GET HTML ELEMENTS
//====================================

//Get all project cards
const projectCards = document.querySelectorAll(".project-card");

//Get all project filters
const projectFilters = document.querySelectorAll(".project-filter");

//Get search input
const projectSearch = document.getElementById("project-search");

//Get project sections
const projectSections = document.querySelectorAll(".project-section");

//Get overlay
const projectOverlay = document.getElementById("project-overlay");

//Get no results message
const noProjectsMessage = document.getElementById("no-projects-message");

//Get project counter
const totalProjects = document.getElementById("total-projects");


//====================================
// PROJECT COUNTER
//====================================

totalProjects.textContent = projectCards.length;


//====================================
// FILTER AND SEARCH PROJECTS
//====================================

//Currently selected category
let selectedCategory = "all";

function filterProjects() {

    //Get search text
    const searchText = projectSearch.value.toLowerCase().trim();

    let visibleProjects = 0;

    //Check each project
    projectCards.forEach(function(card) {

        const category = card.dataset.category;

        const searchContent = (
            card.dataset.search + " " + card.textContent
        ).toLowerCase();

        //Check category
        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        //Check search
        const matchesSearch =
            searchContent.includes(searchText);

        //Show or hide card
        if(matchesCategory && matchesSearch) {

            card.style.display = "block";
            visibleProjects++;

        }
        else {

            card.style.display = "none";

        }

    });


    //Hide sections without visible cards
    projectSections.forEach(function(section) {

        const visibleCards = section.querySelectorAll(
            '.project-card:not([style*="display: none"])'
        );

        section.style.display =
            visibleCards.length > 0 ? "block" : "none";

    });


    //Display no results message
    if(visibleProjects === 0) {

        noProjectsMessage.classList.add("active");

    }
    else {

        noProjectsMessage.classList.remove("active");

    }

}


//====================================
// CATEGORY FILTER BUTTONS
//====================================

projectFilters.forEach(function(button) {

    button.addEventListener("click", function() {

        //Get selected category
        selectedCategory = button.dataset.filter;

        //Remove active class from all filters
        projectFilters.forEach(function(filter) {

            filter.classList.remove("active");

        });

        //Activate selected filter
        button.classList.add("active");

        //Update projects
        filterProjects();

    });

});


//====================================
// SEARCH PROJECTS
//====================================

projectSearch.addEventListener("input", function() {

    filterProjects();

});


//====================================
// EXPAND PROJECT CARD
//====================================

function expandProject(card) {

    //Close any previously expanded card
    closeProject();

    //Expand selected card
    card.classList.add("is-expanded");

    //Display overlay
    projectOverlay.classList.add("active");

    //Prevent background scrolling
    document.body.style.overflow = "hidden";

    //Scroll expanded card to top
    card.scrollTop = 0;

}


//====================================
// CLOSE PROJECT CARD
//====================================

function closeProject() {

    //Find expanded card
    const expandedCard = document.querySelector(
        ".project-card.is-expanded"
    );

    //Remove expanded class
    if(expandedCard) {

        expandedCard.classList.remove("is-expanded");

    }

    //Hide overlay
    projectOverlay.classList.remove("active");

    //Allow background scrolling
    document.body.style.overflow = "";

}


//====================================
// PROJECT BUTTON EVENTS
//====================================

projectCards.forEach(function(card) {

    const expandButton = card.querySelector(
        ".expand-project-button"
    );

    expandButton.addEventListener("click", function() {

        expandProject(card);

    });

});


//====================================
// BACK BUTTON / OVERLAY
//====================================

//Clicking the dark background closes the project
projectOverlay.addEventListener("click", function() {

    closeProject();

});


//====================================
// ESCAPE KEY
//====================================

document.addEventListener("keydown", function(event) {

    if(event.key === "Escape") {

        closeProject();

    }

});