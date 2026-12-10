class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        let results = [];

        function build(current, open, close) {
            if (current.length === 2*n) {
                results.push(current);
            }
            if (open < n) {
                build(current+"(", open+1, close);
            }
            if (close < open) {
                build(current+")", open, close+1);
            }
        }
        build("", 0, 0);
        
        return results;

    }
}
