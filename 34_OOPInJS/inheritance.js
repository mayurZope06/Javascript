class User {
    constructor(userName) {
        this.userName = userName
    }

    logMe() {
        console.log(`Username is ${this.userName}`);
        
    }
}

class Teacher extends User {
    constructor(userName, email, password) {
        super(userName)
        this.email = email;
        this.password = password;
    }

    addCourse() {
        console.log(`A new course was added by ${this.userName}`);
        
    }
}

const chai = new Teacher("chai", "chai@teacher.com", "123")
chai.addCourse()

const masalaChai = new User("masalaChai")
// masalaChai.addCourse() // error
masalaChai.logMe()

console.log(chai instanceof Teacher)
console.log(chai instanceof User)