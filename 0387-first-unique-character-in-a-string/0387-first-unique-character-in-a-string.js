/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function(s) {
    let count = {}
    for(let i=0;i<s.length;i++){
        if(count[s[i]]){
            count[s[i]] += 1
        }
        else{
            count[s[i]] = 1
        }
    }
    for(let keys in s){
        if(count[s[keys]] === 1){
            return Number(keys)
        }
    }
    return -1
};