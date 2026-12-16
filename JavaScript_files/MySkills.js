//Get all filter buttons
const filterButtons = document.querySelectorAll(".filter-button");

//Get all skill categories
const skillCategories = document.querySelectorAll(".skill-category");

//Get all skill detail buttons
const detailButtons = document.querySelectorAll(".skill-details-button");


//Category filter function
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        //Get the selected category
        let selectedFilter = button.dataset.filter;

        //Remove active class from all buttons
        filterButtons.forEach(function(filterButton) {
            filterButton.classList.remove("active");
        });

        //Add active class to selected button
        button.classList.add("active");

        //Show or hide categories
        skillCategories.forEach(function(category) {

            if(selectedFilter === "all" ||
               category.dataset.category === selectedFilter) {

                category.style.display = "block";

            }
            else {

                category.style.display = "none";

            }

        });

    });

});


//Expandable skill cards
detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        //Get the skill card
        const skillCard = button.closest(".skill-card");

        //Toggle expanded class
        skillCard.classList.toggle("expanded");

        //Change button text
        if(skillCard.classList.contains("expanded")) {

            button.textContent = "Show Less −";

        }
        else {

            button.textContent = "Learn More +";

        }

    });

});