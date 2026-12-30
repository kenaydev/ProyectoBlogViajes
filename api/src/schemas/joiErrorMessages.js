const joiErrorMessages = {
    'any.required': 'El campo "{#key}" es requerido',
    'string.base': 'El valor de "{#key}" debe ser una cadena',
    'string.empty': 'El campo "{#key}" no debe estar vacío',
    'number.base': 'El valor de "{#key}" debe ser un número',
    'number.max': 'El archivo no debe exceder los 5 MB',
    'object.base': 'El valor de "{#key}" debe ser un objeto',
    'any.only': 'Solo se permiten fotos jpeg o png',
    'string.email':
        'Debe proporcionar un correo electrónico válido para "{#key}"',
    'string.pattern.base':
        'La contraseña debe contener al menos una mayúscula, una minúscula, un número y un símbolo de puntuación para "{#key}"',
    'password.minOfUppercase':
        'La contraseña debe contener al menos una mayúscula',
    'password.minOfLowercase':
        'La contraseña debe contener al menos una minúscula',
    'password.minOfNumeric': 'La contraseña debe contener al menos un número',
    'password.minOfSpecialCharacters':
        'La contraseña debe contener al menos un carácter especial',
    'password.noWhiteSpaces': 'La contraseña no puede contener espacios',
    'password.onlyLatinCharacters':
        'La contraseña solo puede contener caracteres latinos',
    'string.min': 'El campo "{#key}" debe tener al menos {#limit} caracteres',
    'string.max': 'El campo "{#key}" no debe exceder los {#limit} caracteres',
    'object.unknown': 'No se permiten campos adicionales en este objeto',
};

export default joiErrorMessages;