/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var commonFactors = function(a, b) {
    let n = 0;
    let count = 0;
    if(a<b){
        n=a;
    }else{
        n=b;
    }
    for(let i=1;i<=n;i++){
        if(a%i=== 0 && b%i=== 0){
            count++;
        }
    }
    return count;
};