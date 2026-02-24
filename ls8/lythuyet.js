// const sum = (a, b) =>{
//     return a+b;
// };

// console.log("sum =", sum(10, 20));

// function greet(name){
//     return `Hello ${name}`;
// }

// function processUserInput(callback){
//     const name ="RE";
//     console.log(callback(name));
// }
// processUserInput(greet);

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for(let i = 0; i<numbers.length;i++){
    console.log(numbers[i]);
}

//su dung forEach

numbers.forEach((number, index, array) =>{
    console.log(number, index, array)
})

//bai toan: Loc cac phan tu trong mang number co gia tri chan, tra ve mang chua cac gia tri cac phan tu chan

let newArray = [];
for(let i = 0; i < numbers.length;i++){
    if(numbers[i]%2===0){
        newArray.push(numbers[i]);
    }
}
console.log("Danh sach cac phan tu chan: ", newArray)
//su dung filter: Su dung de duyet qua cac phan tu cua mang; Xu ly logic theo dieu kien va tra ve mot mang moi
const newNumbers=numbers.filter((element)=>{
return element % 2===0;
})

console.log("newNumbers :", newNumbers)
//Bai toan bien doi mang number thanh mot mang moi co format:['So thu tu 1', 'So thu tu 2', ...]
let convertNumbers = [];
for(let i = 0; i<numbers.length;i++){
    convertNumbers.push(`So thu tu ${numbers[i]}`);
}
console.log("convertNumber: ", convertNumbers)
//Su dung map(): Su dung de duyet cac phan tu cua mang: Tra ve 1 mang moi co so luong phan tu BANG VOI so luong phan tu cua mang cu
const mapNumbers=numbers.map((element)=>{
    return `So thu tu ${element}`
})
console.log("mapNumbers: ", mapNumbers)


const scores = [8, 9,10, 10, 8];

//Bai toan kiem tra xem lop CNTT4 co phai la lop hoc tot khong? (dieu kien tat ca diem >=8)

const checkResult = (scores) => {
    for(let i =0;i<scores.length;i++){
        if(scores[i] <8){
            return false;
        }
    }
    return true;
};
console.log("checkResult: ", resultCheck(scores));

//every: Duyet qua tat ca cac phan tu cua mang: Kiem tra dieu kien(Neu chi can mot dieu kien sai thi tra vef false)

const resultCheck = scores.every((element) =>element >= 8);
console.log("resultCheck: ", resultCheck);

//some: Nguoc lai vs every


//reduce:
//Khi i=0 => total = 0 + 1 = 1
//Khi i=1 => total = 1+2 = 3

//Cong thuc : result = gia tri trc + gia tri sau

const newTotal = numbers.reduce((previousValue, currentValue)=>{
    return previousValue + currentValue;
})
console.log(newTotal)
