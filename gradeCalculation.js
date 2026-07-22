//JavaScript function that evaluates a student's score and returns their 
// grade using a switch statement to assess score ranges.

function studentsScore()
{
    let grade='A'
    switch (grade) {
        case 'A':
            console.log("A grade student")
            break;
        case 'B':
            console.log("B grade student")
            break;
        case 'C':
            console.log("C grade student")
            break;    
        default:
            console.log("Fail Category")
            break;
    }
}
studentsScore()