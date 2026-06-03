const validateCreditCard = text => {
    const pattern = /^\d{8,16}$/

    return pattern.test(text);
}

const validateDateDDMMYYYY = text => {
    const pattern = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/

    return pattern.test(text);
}

const validateDateYYYYMMDD = text => {
    const pattern = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/

    return pattern.test(text);
}

const validatePhoneNumber = text => {
    const pattern = /^\+\d{2}\(\d{2}\)\d{4}-\d{4}$/

    return pattern.test(text);
}

const validateNumber255 = text => {
    const pattern = /^(25[0-5]|2[0-4][0-9]|1?[0-9]?[0-9])$/

    return pattern.test(text);
}

export {
    validateCreditCard,
    validateDateDDMMYYYY,
    validateDateYYYYMMDD,
    validatePhoneNumber,
    validateNumber255
};