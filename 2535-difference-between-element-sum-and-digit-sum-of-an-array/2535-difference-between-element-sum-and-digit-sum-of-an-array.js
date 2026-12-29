/**
 * @param {number[]} nums
 * @return {number}
 */
var differenceOfSum = function(nums) {
    let elementSum = 0;
    let digitSum = 0;
    for(let num of nums){
        elementSum += num;
        let current = num;
        while(current>0){
            digitSum += current % 10;
            current = Math.trunc(current/10)
        }
    }
    return Math.abs(elementSum - digitSum)
};