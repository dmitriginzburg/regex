import {
    validateCreditCard,
    validateDateDDMMYYYY,
    validateDateYYYYMMDD,
    validatePhoneNumber,
    validateNumber255
} from "./service/validate.js";

let text = '12345678';

let check = validateCreditCard(text);

console.log(check);

text = '31.12.2025';

check = validateDateDDMMYYYY(text);

console.log(check);

text = '2025-12-31';

check = validateDateYYYYMMDD(text);

console.log(check);

text = '+12(34)5678-9999';

check = validatePhoneNumber(text);

console.log(check);

text = '255';

check = validateNumber255(text);

console.log(check);