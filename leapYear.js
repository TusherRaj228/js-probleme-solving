function leapYear(year){
    if (year%4===0){
        return true;
    }
    else if ( year%100 !==0){
        return true;
    }
    else{
        return false;
    }
}
const checkLeapYar = leapYear(2042);
console.log(checkLeapYar);