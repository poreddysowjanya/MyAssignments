//Create a JavaScript function that determines if a number is positive, negative, or zero and returns a 
// corresponding string indicating the type.

function numberType() {
   let number = -135469;

if (number>0)
    {
    console.log( number +" "+ " is a positive number");
    }
else if (number<0)
    {
    console.log( number +" "+ "is a negative number");
    }
else {
    console.log("this is neutral number");
    }
}
numberType();