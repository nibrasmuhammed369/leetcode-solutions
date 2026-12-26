/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    if ( x < 0 ) return false ;
    let num = x;
    let reversed = 0;
    while(num>0){
        let lastDigit = num % 10;
        reversed = (reversed * 10) + lastDigit;
        num = Math.trunc(num / 10);
    }
    return reversed === x;
};