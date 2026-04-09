function CalculateResult(){

    let n = parseInt(document.getElementById("subjects").value);
    let total = 0;

    for(let i = 1; i <= n; i++){

        let marks = parseFloat(prompt("Enter marks of subject " + i));
        total = total + marks;

    }

    let Average = total / n;
    let Grade;
    let Result;

    if(Average >= 90){
        Grade = "A+";
    }
    else if(Average >= 80){
        Grade = "A";
    }
    else if(Average >= 70){
        Grade = "B";
    }
    else if(Average >= 60){
        Grade = "C";
    }
    else{
        Grade = "E";
    }

    if(Average >= 40){
        Result = "Pass";
    }
    else{
        Result = "Fail";
    }

    document.getElementById("result").innerHTML =
    "Average Marks: " + Average.toFixed(2) +
    "<br>Grade: " + Grade +
    "<br>Result: " + Result;
}