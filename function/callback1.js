function getNewData(callback){
    setTimeout(() => {
        callback('new success')
    }, 3000)
}
function getExternalData(callback){
    setTimeout(() => {
        callback('external success')
    }, 5000)
}
function getData(callback){
    setTimeout(() => {
        getNewData((data) => {
            console.log(data);
            getExternalData((value) => {
                console.log(value)
            callback('success')
            })
        })
    }, 5000)
}
getData((data) => {
    console.log(data);
})
///////////////////////////////////////////
function newGetData(callback){
    setTimeout(() => {
        callback(' i m shanta')
    }, 0)
}
function checkData(data){
    console.log(data)
}
newGetData(checkData);
////////////////////////////////////////////////















// function getNewData(callback) {
//     setTimeout(() => {
//         callback('New success');
//     }, 3000);
// }

// function getExternalData(d, callback) {
//     setTimeout(() => {
//         callback(`${d} success`);
//     }, 3000);
// }

// function getData(callback) {
//     setTimeout(() => {

//         getNewData((data) => {
//             console.log(data);

//             getExternalData('External', (dt) => {
//                 console.log(dt);

//                 callback('success');
//             });

//         });

//     }, 2000);
// }

// getData((data) => {
//     console.log(data)
// }); 

