document.addEventListener('DOMContentLoaded', function() {
    const usernameInput = document.getElementById("user-input");
    const searchButton = document.getElementById("search-btn");
    const statsContainer = document.querySelector(".stats-container");
    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");
    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");
    const cardStatsContainer = document.querySelector(".stats-cards");

    // return true or false based on a regex test
    function validateUsername(username){
        if(username.trim() === "") {
            alert("Username cannot be empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9_]{1,20}$/; 
        const isMatching = regex.test(username);
        if (!isMatching) {
            alert("Invalid username format.");
        }
        return isMatching;
    }

    async function fetchUserDetails(username) {
        const url = `https://leetcode-stats-api.herokuapp.com/${username}`
        try {
            searchButton.textContent = "Searching...";
            searchButton.disabled = true;
            
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        const parsedData = await response.json();
        console.log("User data fetched: ", parsedData);

        displayUserData(parsedData);
        
    }
    catch(error) {
        statsContainer.innerHTML = `<p>No Data Found</p>`  
    }
    finally {
        searchButton.textContent = "Search";
        searchButton.disabled = false;
    }

    }


    function updateProgress(solved, total, label, circle){
        const progressDegree = (solved/total)* 100;
        circle.style.setProperty("--progress-degree", `${progressDegree}%`);
        label.textContent = `${solved} / ${total}`;
    }

  
    function displayUserData(parsedData){
        const totalQues = parsedData.totalQuestions;
        const totalEasyQues = parsedData.totalEasy;
        const totalMediumQues = parsedData.totalMedium;
        const totalHardQues = parsedData.totalHard;


        const solvedTotalQues = parsedData.totalSolved;
        const solvedTotalEasyQues = parsedData.easySolved;
        const solvedTotalMediumQues = parsedData.mediumSolved;
        const solvedTotalHardQues = parsedData.hardSolved;


        updateProgress(solvedTotalEasyQues, totalEasyQues, easyLabel, easyProgressCircle);
        updateProgress(solvedTotalMediumQues, totalMediumQues, mediumLabel, mediumProgressCircle);
        updateProgress(solvedTotalHardQues, totalHardQues, hardLabel, hardProgressCircle);

        const cardsData = [
            {label: "Overall Submissions :", value: parsedData.totalSolved},
            {label: "Overall Easy Submissions :", value: parsedData.easySolved},
            {label: "Overall Medium Submissions :", value: parsedData.mediumSolved},
            {label: "Overall Hard Submissions :", value: parsedData.hardSolved}
        ];

        console.log("Card Data: ", cardsData);

        cardStatsContainer.innerHTML = cardsData.map(
            data =>
                   `<div class="card">
                        <h4>${data.label}</h4>
                        <p>${data.value}</p>
                    </div>`
                    
            
        )  .join("")   
        

    }

    searchButton.addEventListener("click", function() {
        const username = usernameInput.value;
        console.log("Searching for user: ", username);
        if (validateUsername(username)) {
           fetchUserDetails(username);
        }
        
    })
})