const who = {
    am : {
        i : "Bernadus Dwiki Adicitra"
    }
}
console.log(who.am.i);

const hello = {
    world : "Hello World"
}
console.log(hello.world);

const obj = {
    str : ["ok", ['oh','ya',['ok','ya','oh',{
        koda: [{
            tech : {
                "academy" : "Koda Tech Academy"
            }
        }]
    }]]]
}
console.log(obj.str[1][2][3].koda[0].tech["academy"]);

const my = [{
    very : {
        "best" : ['ok',{
            sport : {
                is : "Football"
            }
        }]
    }
}]

console.log(my[0].very["best"][1].sport.is);
