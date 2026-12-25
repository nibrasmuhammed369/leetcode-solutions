/**
 * @param {string} moves
 * @return {number}
 */
var furthestDistanceFromOrigin = function(moves) {
    let total = 0;
    let underScore = 0;
    for (const ch of moves){
        if(ch === "R")total++;
        else if(ch === "L")total--;
        else if(ch === "_")underScore++;
    }

    return Math.abs(total)+underScore;
};