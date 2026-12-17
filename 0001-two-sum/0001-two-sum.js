/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    for(let i = 0;i<nums.length;i++){
        let rem = target - nums[i];
        for(let j = i+1;j<nums.length;j++){
            if (nums[j]===rem){
                return [i,j];
            }
        }
    }
};