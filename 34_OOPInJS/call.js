function setUSerName(userName) {
    //Complex DB calls
    this.userName = userName;
    console.log("called")
}

function createUser(userName, email, password) {
    setUSerName.call(this, userName)

    this.email = email;
    this.password = password;
}

const chai = new createUser("chai", "chai@facebook.com", "123");
console.log(chai)