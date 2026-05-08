export const Hw41 = () => {
  //* 1
  let age: number = 50;
  let name: string = "Max";
  let toggle: boolean = true;
  let empty: null = null;
  let notInitialize: undefined = undefined;
  let callback = (a: number) => {
    return 100 + a;
  };

  console.log(age, name, toggle, empty, notInitialize, callback);

  //* 2
  let anything: any = -20;
  anything = "Text";
  anything = {};
  console.log(anything);

  //*3
  let some: unknown;
  some = "Text";

  //* 4
  let str: string | unknown;
  str = some;
  console.log(str);

  //* 5
  let person: [string, number] = ["Max", 21];
  console.log(person);

  //* 6
  const Status = {
    LOADING: "loading",
    READY: "ready",
  } as const;
  console.log(Status.LOADING);

  //* 7
  let numOrStr: number | string;
  numOrStr = 1;
  console.log(numOrStr);

  //* 8
  let status: "enable" | "disable";

  status = "enable";
  status = "disable";
  console.log(status);

  //* 9
  function showMessage(message: string): void {
    console.log(message);
  }
  showMessage("hi");
  function calc(num1: number, num2: number): number {
    return num1 + num2;
  }
  calc(1, 3);
  function customError(): void {
    throw new Error("Error");
  }
  customError();

  //* 10

  type Page = {
    title: string;
    likes: number;
    accounts: string[];
    status: "open" | "close";
    details?: {
      createAt: Date;
      updateAt: Date;
    };
  };
  const Page1: Page = {
    title: "title",
    likes: 2,
    accounts: ["Yul"],
    status: "close",
  };

  console.log(Page1);
  return <></>;
};
