const promise = new Promise(function(resolve, reject) {
    //Do an async task
    //DB calls, cryptography related, network 
    setTimeout(function() {
        console.log("Async task is Complete!")
        resolve()
    }, 1000)
})

promise.then(function() {
    console.log("Promise Consumed");
})

new Promise(function(resolve, reject) {
    setTimeout(function() {
        console.log("Async task 2")
        resolve()
    }, 1000)
}).then(function() {
    console.log("Async 2 resolved")
})

const promiseThree = new Promise(function(resolve, reject) {
    setTimeout(function() {
    resolve({username: "Mayur", email: "mayur@swe.com"})
    }, 1000)
} )

promiseThree.then(function(user) {
    console.log(user)
})

const promiseFour = new Promise(function(resolve, reject) {
    setTimeout(function() {
        let error = true;
        if(!error) {
            resolve({username: "mayur", password: "123"})
        } else {
            reject('ERROR: Something went wrong')
        }
    }, 1000);
})

promiseFour
.then((user) => {
    console.log(user);
    return user.username
}).then((username) => {
    console.log(username);
    
}).catch(function(err) {
    console.log(err);
}).finally(() => console.log("The promise is either resolved or rejected"))

const promiseFive = new Promise(function(resolve, reject) {
    setTimeout(function() {
        let error = true;
        if(!error) {
            resolve({username: "javascript", password: "123"})
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000);
})

async function consumePromiseFive() {
    try {
        const response = await promiseFive
        console.log(response)
    } catch (error) {
        console.log(error)
    }
}

consumePromiseFive()

// async function getAllusers() {
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')
//         const data = await response.json();
//         console.log(data);
//     } catch (err) {
//         console.log("E :", err)
//     }
// }

// getAllusers()

// fetch('https://jsonplaceholder.typicode.com/users')
fetch('https://api.github.com/users/mayurZope06')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))