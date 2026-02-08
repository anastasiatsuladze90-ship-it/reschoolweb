class Transport {
    constructor(KM_Quantity) {
        this.KM_Quantity;
    };
};

class Motorcycle extends Transport{
    constructor(brand, model, year) {
        super();
        this.brand = brand;
        this.model = model;
        this.year = year;
    };

    getYearsOld() {
        return 2025-this.year;
    }
};

const moto1 = new Motorcycle("suzuki", "kavasaki", 2015);

console.log(moto1.getYearsOld);

//3
class Animal {
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
   describe(){
    return (`hello i am ${this.name} i am ${this.age}`);
   };
};


class Bird extends Animal {
      constructor (name, age, canFly) {
        super(name,age);
        this.canFly = canFly;
      }



      fly(){
        if(this.canFly){
           console.log ("i can fly"); // როცა შეუძლა ეგ მესიჯი გამოიტანე
        }else{
            console.log("i can't fly");
        }

      }

}


const b1= new Bird("das", 1, );
console.log(b1)
