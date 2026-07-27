const collage ={
    name:'rgb',
    address:'fular rode',
    studnt:400,
    event:['eid spetial', 'victory day'],
    people:{
        count:100,
        principal:{
            name:'raju roy',
            teachingExperienc:12,
            degrew:'scince'
        }
    }
}

console.log(collage.people.principal)
console.log(collage['people'].count)
collage.event[0]='nanir bari';
console.log(collage.event)