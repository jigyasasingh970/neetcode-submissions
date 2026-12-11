class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        if (!this.keyStore.has(key))
            this.keyStore.set(key,[]);
        this.keyStore.get(key).push([value, timestamp]);
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        
        const entries = this.keyStore.get(key);
        if (!entries) return "";
        let start = 0;
        let end = entries.length-1;
        let answer="";
        // arrays are already sorted according to timestamps
        

        while (start<=end) {
            const mid = Math.floor((start+end)/2);
            if (entries[mid][1] === timestamp)
                return entries[mid][0];
            if (entries[mid][1] < timestamp) {
                answer = entries[mid][0];
                start = mid+1;
            }
            else 
                end = mid-1;
        }
        return answer; 
    }
}
