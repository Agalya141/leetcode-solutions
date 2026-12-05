/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
    let count = {}
    for (let i = 0; i < nums.length; i++) {
        if (count[nums[i]]) {
            count[nums[i]] += 1;
        }
        else {
            count[nums[i]] = 1
        }
    }
    for (let keys in count) {
        if (count[keys] > nums.length / 2) {
            return Number(keys)
        }
    }
};