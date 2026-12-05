/**
 * @param {number[]} nums
 * @return {number}
 */
var findGCD = function(nums) {
    let min = Math.min(...nums);
    let max = Math.max(...nums);

    while(min !== 0){
        let rem = max % min 
        max = min;
        min = rem; 
    }
    return max
};