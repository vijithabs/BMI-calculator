



function getdata() {

    let height = document.getElementById("height").value / 100
    let yourHeight = document.getElementById("yourHeight")
    let weight = document.getElementById("weight").value
    let yourWeight = document.getElementById("yourWeight")
    let conditionResult = document.getElementById("weight-condition")
    let result = document.getElementById("result")

    yourHeight.style.visibility = "hidden"
    yourWeight.style.visibility = "hidden"

    if (height < 0.1 || height > 2) {
        yourHeight.innerText = "Height must be between 10 and 200cm"
        yourHeight.style.visibility = "visible"
        
        return;
    }
    if (weight < 10 || weight > 150) {
        yourWeight.innerText = "Weight must be between 10 and 150kg"
        yourWeight.style.visibility = "visible"
        return
    }


    let category;
    let bmi = weight / (height * height)
    let roundedBmi = bmi.toFixed(1);


    if (bmi < 18.5) {
        category = "under weight"


    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = "normal weight"


    } else if (bmi >= 24.9 && bmi < 29.9) {
        category = "over weight"


    } else {
        category = "obese"

    }
    document.getElementById("bmi-result").value = ` ${roundedBmi} `
    conditionResult.innerText = ` ${category} `


}
