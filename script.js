
document.querySelector("#zip").addEventListener("input", zipCode);
document.getElementById("username").addEventListener("input", username);
document.getElementById("password").addEventListener("click", suggestPassword);
document.getElementById("password").addEventListener("input", passwordValidation);
document.getElementById("password2").addEventListener("input", passwordValidation);
document.getElementById("statesSelect").addEventListener("change",getCounties);

async function setUpForm(){
    try {
        let statesResponse  = await fetch("https://csumb.space/api/allStatesAPI.php")
        let statesData = await statesResponse.json();

        if(!statesResponse.ok){
            throw new Error('Response failed with status ' + statesResponse.status);
        }
        console.log(statesData)

        let statesSelect = document.getElementById("statesSelect");

        for (let stateData of statesData){
            let stateOption = document.createElement("option");
            stateOption.id = stateData.usps;
            stateOption.value = stateData.usps;
            stateOption.textContent = stateData.state;

            statesSelect.appendChild(stateOption);
        }
    }
    catch(apiError) {
        console.log("Error fetching states data:", apiError);
    }
    
}

async function zipCode(){
    //Zip code
    console.log("test");
    try {
        let input = document.getElementById("zip").value;
        console.log(input);
        let zipResponse = await fetch("https://csumb.space/api/cityInfoAPI.php?zip="+input);
        let zipData = await zipResponse.json();

        console.log(zipData);
        if(!zipData){
            document.getElementById("zipError").textContent = "Error: Zip code not valid";
        }
        else{
            document.getElementById("zipError").textContent = "";
        }
        
        if(!zipResponse.ok){
            throw new Error('Response failed with status ' + statesResponse.status);
            
        }

        document.getElementById("city").textContent = zipData.city;
        document.getElementById("lat").textContent = zipData.latitude;
        document.getElementById("long").textContent = zipData.longitude;

    }
    catch(error) {
        console.log("Error fetching zip data:", error);
    }

    
}

async function username(){
    try{
        let input = document.getElementById("username").value;
        console.log(input);
        let usernameResponse = await fetch("https://csumb.space/api/usernamesAPI.php?username="+input);
        let usernameData =  await usernameResponse.json();
        console.log(usernameData);

        if(!usernameResponse.ok){
            throw new Error('Response failed with status ' + usernameResponse.status);
        }

        if(!usernameData.available){
            document.getElementById("failedUsername").style.display = "inline";

            document.getElementById("failedUsername").textContent = "Username is taken";
            document.getElementById("failedUsername").style.color = "Red"
        }
        // Checks if username if greater than 3 characters
        else if(input.length < 3){
            document.getElementById("failedUsername").style.display = "inline";
            document.getElementById("failedUsername").textContent = "Username is less than 3 characters"
            document.getElementById("failedUsername").style.color = "Red"
        }
        else{
            document.getElementById("failedUsername").style.display="none";

        }


    }
    catch(error){
        console.log("Error fetching username data:", error);
    }
}

async function suggestPassword(){
    try{
        let passwordResponse = await fetch("https://csumb.space/api/suggestedPassword.php?length=8");
        let passwordData = await passwordResponse.json();

        if(!passwordResponse.ok){
            throw new Error('Response failed with status ' + passwordResponse.status);
        }

        document.getElementById("passwordSuggest").textContent = "Suggested Password: " + passwordData.password;
    }
    catch(error){
        console.log("Error fetching password data:", error);
    }

}

async function getCounties() {
    try {
        let statesResponse  = await fetch("https://csumb.space/api/allStatesAPI.php")
        let statesData = await statesResponse.json();

        if(!statesResponse.ok){
            throw new Error('Response failed with status ' + statesResponse.status);
        }
        let statesSelect = document.getElementById("statesSelect").selectedIndex;
        let statesusps = statesData[statesSelect].usps;
        console.log(statesData);
        console.log("index " + statesSelect);
        console.log("selected " + statesusps);

        let countiesResponse =  await fetch("https://csumb.space/api/countyListAPI.php?state="+statesusps);
        let countiesData = await countiesResponse.json();

        if(!countiesResponse.ok){
            throw new Error('Response failed with status '+ countiesResponse.status);
        }
        
        let countiesSelect = document.getElementById("countiesSelect");
        // Clear previous options
        countiesSelect.innerHTML = "";
        for(let c of countiesData){
            let countyOption = document.createElement("option");
            countyOption.value = c.county;
            countyOption.textContent = c.county;

            countiesSelect.appendChild(countyOption);    
        }


    }
    catch(error) {
        console.log("Error fetching states data:", error);
    }
}

function passwordValidation(){
    let password = document.getElementById("password");
    let password2 = document.getElementById("password2");
    let passwordMismatch = document.getElementById("passwordMismatch");


    if(password.value.length < 6){
        document.getElementById("passwordSuggest").textContent = "Password must be at least 6 characters long!"
        console.log("password is " + password.value.length);
    }
    else if(password.value !== password2.value){
        passwordMismatch.textContent = "The passwords are not the same!"
        document.getElementById("passwordSuggest").textContent = "";

        console.log(password.value + " " + password2.value)
    }
    else{
        passwordMismatch.textContent = "";
        document.getElementById("passwordSuggest").textContent = "";
        console.log("Password Works");
    }

}


setUpForm()
