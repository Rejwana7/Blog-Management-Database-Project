export function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);
}


export function isNotEmpty(value) {
    return (
        value !== undefined &&
        value !== null &&
        value.toString().trim().length > 0
    );
}