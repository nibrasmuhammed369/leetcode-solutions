/**
 * @param {string} moves
 * @return {boolean}
 */
var judgeCircle = function(moves) {
    counts = {};

    for (const ch of moves){
        counts[ch] = (counts[ch] || 0) + 1;
    }
    
    return (counts.U) === (counts.D) && (counts.L) === (counts.R)
};