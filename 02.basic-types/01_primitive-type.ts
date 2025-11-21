export {};

/*
  📌 변수 선언 및 초기화 
  1. 타입스크립트에서는 변수 선언 시 타입을 명시적으로 지정해야 함
  2. 작성법
    let|const 변수명: 타입 = 값;
  3. 타입을 명시하지 않을 경우 유의사항 
    1) 변수 선언 시    : any 타입으로 추론됨
    2) 특정 값 할당 시 : 해당 값의 타입으로 추론됨
*/

let noType1; // any: type (아무값에 타입이든 다 담을 수 있어서 타입스크립트를 쓰는 이유가 사라짐)
let noType2 = 10;

/*
  📌 기본 타입 (Primitive Types)
  1. 원시 값을 표현하는 타입
  2. 종류
    1) number
    2) string
    3) boolean
    4) null
    5) undefined
    6) symbol
    7) bigint
*/

let num: number;
num = 10;
// num = "10"; 문자열 입력시 오류

let str: string;
str = "hello" + "world"; //  빈 문자열을 입력가느안데 NoN, null, undefined는 입력 불가능
// str = 10; 숫자 입력시 오류

let bool: boolean;
bool = true;
// bool = 1; 숫자 입력시 오류 true, false만 입력가능

let nul: null;
nul = null;
// nul = null, undefined는 입력 불가능

let unde: undefined;
unde = undefined;
// unde = null 입력 불가능

let big: bigint;
big = 10n;
// let small: number = 10n;

let sym: symbol;
sym = Symbol("hello");
