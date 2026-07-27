const person = {
    name :'rayhan',
    profession:'student',
    age : 24,
    isSingle: true,
    "amar bari dhaka":'nijar bari',
    'me:you':'hello'
}

delete person.isSingle;
delete person.age;
delete person['amar bari dhaka']
const key = Object.keys(person);
console.log(key)

const keyOne =Object.values(person)

console.log(keyOne)
console.log(person)
console.log(Object.entries(person))