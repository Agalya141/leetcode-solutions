/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function (ransomNote, magazine) {
    if(ransomNote.length > magazine.length){
        return false;
    }
    let count = {};
    for (let i = 0; i < magazine.length; i++) {
        if (count[magazine[i]]) {
            count[magazine[i]] += 1
        }
        else {
            count[magazine[i]] = 1
        }
    }
    for (let i = 0; i < ransomNote.length; i++) {
        if (count[ransomNote[i]]) {
            count[ransomNote[i]] -= 1
        }
        else {
            return false;
        }
    }
    return true
};