//---------------------------------------------------------------------------

//Chapter 22 to 25  START

//---------------------------------------------------------------------------

//-------------------------

//Q3.

//-------------------------

// var word = "Pakistan";
// var index = word.indexOf("n");

// document.write("<b>String:</b> " + word + "<br>");
// document.write("Index of 'n': " + index);

//-------------------------

//Q4.

//-------------------------

// var str = "Hello World";
// var lastIndex = str.lastIndexOf("l");

// document.write("<b>String:</b> " + str + "<br>");
// document.write("Last index of 'l': " + lastIndex);

//-------------------------

//Q5.

//-------------------------

// var word = "Pakistani";
// var charAtIndex3 = word.charAt(3);

// document.write("<b>String:</b> " + word + "<br>");
// document.write("Character at index 3: " + charAtIndex3);

//-------------------------

//Q6.

//-------------------------

// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");

// var fullName = firstName.concat(" ", lastName);

// alert("Welcome to the website " + fullName);

//-------------------------

//Q7.

//-------------------------

// var city = "Hyderabad";
// var replacedCity = city.replace("Hyder", "Islam");

// document.write("<b>City:</b> " + city + "<br>");
// document.write("After replacement: " + replacedCity);

//-------------------------

//Q8.

//-------------------------

// var message = "Ali and Sami are best friends. They play cricket and football together.";

// var updatedMessage = message.replace(/and/g, "&");

// document.write("<b>Original Message:</b> " + message + "<br>");
// document.write("<b>Updated Message:</b> " + updatedMessage);

//-------------------------

//Q9.

//-------------------------

// var str = "472";

// var num = Number(str);

// document.write("Value: " + str + "<br>");
// document.write("Type: " + typeof str + "<br>");

// document.write("Value: " + num + "<br>");
// document.write("Type: " + typeof num + "<br>");

//-------------------------

//Q10.

//-------------------------

// var userInput = prompt("Enter a word:");

// var upperCaseInput = userInput.toUpperCase();

// document.write("User input: " + userInput + "<br>");
// document.write("Upper case: " + upperCaseInput);

//-------------------------

//Q11.

//-------------------------

// var userInput = prompt("Enter a word:");

// var titleCase =
//   userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

// document.write("User input: " + userInput + "<br>");
// document.write("Title case: " + titleCase);

//-------------------------

//Q12.

//-------------------------

// var num = 35.36;

// var numStr = num.toString();

// var result = numStr.replace(".", "");

// document.write("Number: " + num + "<br>");
// document.write("Result: " + result);

//-------------------------

//Q13.

//-------------------------

// var username = prompt("Enter your username:");

// var invalidChars = ["@", ".", "!", ","];

// var isValid = true;

// for (var i = 0; i < username.length; i++) {
//   if (invalidChars.includes(username[i])) {
//     isValid = false;
//     break;
//   }
// }

// if (!isValid) {
//   alert("Please enter a valid username");
// } else {
//   alert("Username is valid: " + username);
// }

//-------------------------

//Q14.

//-------------------------

// var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");

// var searchItem = userInput.toLowerCase();

// var found = false;

// for (var i = 0; i < bakeryItems.length; i++) {
//   if (bakeryItems[i].toLowerCase() === searchItem) {
//     found = true;
//     break;
//   }
// }

// if (found) {
//   alert(userInput + " is available at index " + i + " in our bakery.");
// } else {
//   alert("We are sorry. " + userInput + " is not available in our bakery.");
// }

//-------------------------

//Q15.

//-------------------------

// var password = prompt("Enter your password:");

// var startsWithNumber = !isNaN(password.charAt(0));

// var hasvarter = /[a-zA-Z]/.test(password);
// var hasNumber = /[0-9]/.test(password);

// var isLongEnough = password.length >= 6;

// if (!startsWithNumber && hasvarter && hasNumber && isLongEnough) {
//   alert("Password is valid ");
// } else {
//   alert(
//     " Please enter a valid password.\n\nRequirements:\n- At least 6 characters\n- Alphabets and numbers\n- Should not start with a number"
//   );
// }

//-------------------------

//Q16.

//-------------------------

// var university = "University of Karachi";

// var chars = university.split("");

// for (var i = 0; i < chars.length; i++) {
//   document.write(chars[i] + "<br>");
// }

//-------------------------

//Q17.

//-------------------------

// var userInput = prompt("Enter a word:");

// var lastChar = userInput.charAt(userInput.length - 1);

// document.write("User input: " + userInput + "<br>");
// document.write("Last character of input: " + lastChar);

//-------------------------

//Q18.

//-------------------------

// var text = "The quick brown fox jumps over the lazy dog";

// var lowerText = text.toLowerCase();

// var words = lowerText.split(" ");

// var count = 0;
// for (var i = 0; i < words.length; i++) {
//   if (words[i] === "the") {
//     count++;
//   }
// }

// document.write("Text: " + text + "<br>");
// document.write("There are " + count + " occurrence(s) of word 'the'");

//-----------------------------------------------------------------------------------------

//Chapter 22 to 25  END

//-----------------------------------------------------------------------------------------

//-----------------------------------------------------------------------------------------

//Chapter 26 to 30  START

//-----------------------------------------------------------------------------------------

//-------------------------

//Q1.

//-------------------------

// var number = Math.random() * 4;

// console.log("Number", number);

// console.log("Round", Math.round(number));

// console.log("Ceil", Math.ceil(number));

// console.log("Floor", Math.floor(number));

//-------------------------

//Q2.

//-------------------------

// var number = Math.random() * -4;

// console.log("Number", number);

// console.log("Round", Math.round(number));

// console.log("Ceil", Math.ceil(number));

// console.log("Floor", Math.floor(number));

//-------------------------

//Q3.

//-------------------------

// var number = -4;

// var absValue = Math.abs(number);

// document.write("The absolute value of " + number + " is " + absValue);

//-------------------------

//Q4.

//-------------------------

// var random = Math.ceil(Math.random() * 6);

// console.log(random);

//-------------------------

//Q5.

//-------------------------

// var headUser = prompt("Enter head username");

// var tailUser = prompt("Enter tail username");

// var toss = Math.round(Math.random());

// if (toss === 0) {
//   console.log(headUser, "win the game");
// } else {
//   console.log(tailUser, "win the game");
// }

//-------------------------

//Q6.

//-------------------------

// var randomNumber = Math.floor(Math.random() * 100) + 1;

// document.write("Random number between 1 and 100 is: " + randomNumber);

//-------------------------

//Q7.

//-------------------------

// var userInput = prompt("Enter your weight in kilograms");

// var weight = parseFloat(userInput);

// document.write("The weight of user is " + weight + " kilograms");

//-------------------------

//Q8.

//-------------------------

// var secretNumber = Math.floor(Math.random() * 10) + 1;

// var userGuess = parseInt(prompt("Enter a number between 1 and 10:"));

// if (userGuess === secretNumber) {
//   alert("Congratulations! You guessed the secret number: " + secretNumber);
// } else {
//   alert("Try again! The secret number was: " + secretNumber);
// }
