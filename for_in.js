const number =[11,22,33,44,55]

for(const numbers of number){

    // console.log(numbers)
}

const student={
    name:'rofikul bai',
    id:222,
    age:31,
    favSubjects:['physics','math','scince']
}

//for....of...-->array
//for....in...-->object

// for (const key in student){
//     console.log(key);
//     const value = student[key]
//     console.log(key,value)
// }

const keys = Object.keys(student);
// console.log(keys)

for(const key of keys){
    console.log(key)
    const value = student[key];
    console.log(key,value)

}
