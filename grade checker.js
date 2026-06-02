let marks=[20,58,67,45,85];
let passed=0;
let failed=0;
for(const mark of marks){
    if(mark < 50){
        failed++;
        console.log("FAIL");
    }
    else{
        passed++;
        console.log("PASS");
    }
}
console.log("Total passed:" ,passed);
console.log("Total failed:",failed);
