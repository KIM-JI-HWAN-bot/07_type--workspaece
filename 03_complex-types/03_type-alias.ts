export {};

/*
  📌 타입 별칭 (Type Alias)
  1. 복잡하거나 반복되는 타입에 이름을 부여하고자 할 때 사용 (커스텀 타입)
  2. 다양한 타입 조합에 사용
  3. 장점
    1) 타입 중복 정의를 피할 수 있음 (코드 중복 제거)
    2) 타입 변경 시 일괄 수정 가능 (유지보수 용이)
    3) 타입 구조를 명확하게 표현 가능 (가독성 향상)
  4. 작성법
     type 타입별칭 = 타입정의;
  5. 타입별칭은 변수명과의 구분을 위해 대문자로 시작하는걸 권장
*/

// 1) 기본 타입 별창
type Age = number;

let useAge: Age = 30;
useAge = 20;
// useAge = "10";

// 2) 리터럴 타입 별칭
type Name = "Kim" | "Lee" | "Park";
let userName: Name = "Kim";
userName = "Lee";
userName = "Park";
// userName = "Choi";

type Greeting = `Hello, ${Name}`;
let message: Greeting = "Hello, Kim";
message = "Hello, Lee";
message = "Hello, Park";
// message = "Hello, Choi";

type StatusCode = 200 | 404 | 500;
let status: StatusCode = 200;

// 3) 객체 타입 별칭
type User = {
  id: number | string;
  name: string;
  email: string;
  isAdmain: boolean;
};

let user1: User = {
  id: 1,
  name: "홍길동",
  email: "aaa@gmail.com",
  isAdmain: true,
};
console.log(user1);

let user2: User = {
  id: "user1",
  name: "김말똥",
  email: "bbb@gmail.com",
  isAdmain: false,
};
console.log(user2);

let users: User[] = [
  {
    id: 1,
    name: "홍길동",
    email: "aaa@gmail.com",
    isAdmain: true,
  },
  {
    id: "user1",
    name: "김말똥",
    email: "bbb@gmail.com",
    isAdmain: false,
  },
];
console.log(users);

type Person = {
  name: string;
  age: number;
  job?: string;
};

let person: Person = {
  name: "홍길동",
  age: 20,
};
console.log(person);

type Apikey = {
  readonly apiName: string;
  readonly apiKey: string;
};

let kakaoApi: Apikey = {
  apiName: "kakao",
  apiKey: "123456789",
};
// kakaoApi.apiKey = "987654321";
