const person = {
    name :'rayhan',
    profession:'student',
    age : 24,
    isSingle: true,
    "amar bari dhaka":'nijar bari',
    'me:you':'hello'
}

console.log(person['me:you'])// kono bitgutay name likar jonno
//console.log(person)


const key = 'isSingle'

console.log(person[key])

person.name = 'rahul';

console.log(person)