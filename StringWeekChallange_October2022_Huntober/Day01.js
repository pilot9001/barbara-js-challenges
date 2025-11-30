function fix(string){
    // Step 1: Create a lookup table (map)
    const map = {
    '0': 'O', 'O': '0',
    '1': 'I', 'I': '1',
    '2': 'Z', 'Z': '2',
    '3': 'E', 'E': '3',
    '4': 'h', 'h': '4',
    '5': 'S', 'S': '5',
    '6': 'G', 'G': '6',
    '7': 'L', 'L': '7',
    '8': 'B', 'B': '8',
    '9': 'q', 'q': '9'
    };
    // Step 2: Crate an empty string to build the result
    let fixed = '';

    // Step 3: Loop through every character in the string 
    for(let ch of string){
        // Step 4: If the character exists in our map, replace it 
        // oherwise keep it as is
        if (map[ch]) {
            fixed += map[ch];
        } else {
            fixed += ch;
        }
    }
    //Step 5: Return the final corrected string
    return fixed;
}

console.log(fix("PR0-T1P #hqB: 1T'5 N1C3 T0 5AY H3770."));
// Output: "PRO-TIP #498: IT'S NICE TO SAY HELLO."