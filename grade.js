// grade.js - grade for a score from 0 to 100
const score = 87
let grade;

if (score >= 91) {
    grade = "A"
} else if (score >= 81) {
    grade = "B"
} else if (score >= 71) {
    grade = "C"
} else if (score >= 61) {
    grade = "D"
} else if (score >= 51) {
    grade = "E"
} else if (score >= 41) {
    grade = "FX"
} else {
    grade = "F"
}
console.log(grade)
const result = score >= 51 ? "passed" : "not passed";


let message;
switch (grade) {
    case "A":
    message = "Excellent";
    break;
    case "B":
        message = "Very good";
        break;
        case "C":
            message = "Good.";
            break;
            case "D":
            message = "Satisfactory.";
            break;
            case "E":
                message = "Just enough.";
                break;
                case "FX":
                message = "Almost, retake the exam.";
                break;
                case "F":
                message = "study again.";
                break;
                default:
                    message = "Unknown grade."
                    break;
}
console.log(grade, result, message)