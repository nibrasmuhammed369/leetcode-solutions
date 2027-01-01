/**
 * @param {number} num
 * @return {boolean}
 */
var checkPerfectNumber = function(num) {
    let sum = 1;
    for(let i = 2;i <= Math.floor(num/2);i++){
        if(num % i === 0){
            sum += i;
        }
    }
    return sum === num && num !== 1;
};