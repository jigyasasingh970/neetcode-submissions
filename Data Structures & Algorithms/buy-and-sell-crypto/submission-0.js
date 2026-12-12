class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let lowest_so_far = prices[0];
        let max_profit = 0;

        for (const price of prices) {
            lowest_so_far = Math.min(lowest_so_far, price);
            max_profit = Math.max(max_profit, price-lowest_so_far);
        }
        return max_profit; 
    }
}
