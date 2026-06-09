// =====================
// ACTIVITY 1
// =====================

function calculateAverage(numbers){

    const sum = numbers.reduce(
        (total,num)=>total+num,
        0
    );

    return sum / numbers.length;
}

function activity1(){

    const numbers = [10,20,30,40,50];

    document.getElementById("output").textContent =

`📊 ACTIVITY 1 - AVERAGE CALCULATOR

Numbers:
${numbers.join(", ")}

Average:
${calculateAverage(numbers)}
`;
}

// =====================
// ACTIVITY 2
// =====================

function activity2(){

    const celsius = [0,20,30,40];

    const fahrenheit =
        celsius.map(
            temp => (temp * 9/5) + 32
        );

    document.getElementById("output").textContent =

`🌡️ ACTIVITY 2 - CELSIUS TO FAHRENHEIT

Celsius:
${celsius.join(", ")}

Fahrenheit:
${fahrenheit.join(", ")}
`;
}

// =====================
// ACTIVITY 3
// =====================

function activity3(){

    const students = [

        {name:"John",score:75},

        {name:"Sarah",score:55},

        {name:"Alex",score:90},

        {name:"Mike",score:45},

        {name:"Emma",score:80}

    ];

    const passedStudents =
        students.filter(
            student => student.score > 60
        );

    let result =
`🎯 ACTIVITY 3 - STUDENTS ABOVE 60

`;

    passedStudents.forEach(student=>{

        result +=
`${student.name}
Score: ${student.score}

`;

    });

    document.getElementById("output")
        .textContent = result;
}

// =====================
// MAIN DELIVERABLE
// =====================

const getGrade = (score)=>{

    if(score >= 90){
        return "A";
    }

    if(score >= 75){
        return "B";
    }

    if(score >= 60){
        return "C";
    }

    return "F";
};

function analyzeGrade(){

    const name =
        document.getElementById(
            "studentName"
        ).value;

    const score =
        Number(
            document.getElementById(
                "studentScore"
            ).value
        );

    if(name === "" || isNaN(score)){

        alert(
            "Please enter name and score."
        );

        return;
    }

    const grade =
        getGrade(score);

    const status =
        score >= 60
        ? "PASSED ✅"
        : "FAILED ❌";

    document.getElementById("output")
        .textContent =

`🏆 STUDENT GRADE ANALYSIS

Student Name : ${name}

Score : ${score}

Grade : ${grade}

Status : ${status}

Result generated using JavaScript
without any database.
`;
}