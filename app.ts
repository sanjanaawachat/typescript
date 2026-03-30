const c1 = console.log;

// Primitive types
let x: number = 500;
c1(x);

let userName: string = "John Doe";
c1(userName);

// Array types
let skills: string[] = ["html", "css", "js", "ts"];
skills.push("NgRx");
c1(skills);

let ages: Array<number> = [10, 30, 50, 70, 50];

// Type literal (exact value)
let y: 500 = 500;

// export { c1, x, userName, skills, ages, y };

// Custom Types
type Tdependents = {
  fname: string;
  country: string;
  dob: Date;
};

type Tuser = {
  fname: string;
  lname: string;
  email: string;
  contact: string; // better than number for large values
  canDrive: boolean;
  age?: number; // optional
  dependents: Tdependents[];
};

// Dependents data
let dependents1: Tdependents[] = [
  {
    fname: "John Doe",
    country: "India",
    dob: new Date(1990, 2),
  },
  {
    fname: "July Doe",
    country: "India",
    dob: new Date(2023, 2),
  },
];

// Users
let user1: Tuser = {
  fname: "John",
  lname: "Doe",
  email: "john@gamil.com",
  contact: "12334566789",
  canDrive: false,
  age: 40,
  dependents: dependents1,
};

let user2: Tuser = {
  fname: "May",
  lname: "Doe",
  email: "may@gmail.com",
  contact: "12334566789",
  canDrive: true,
  dependents: [],
};

// Array of users
let users: Tuser[] = [
  user1,
  user2,
  {
    fname: "Sam",
    lname: "Doe",
    email: "sam@gmail.com",
    contact: "9876543210",
    canDrive: false,
    age: 40,
    dependents: [],
  },
];

c1(users);
