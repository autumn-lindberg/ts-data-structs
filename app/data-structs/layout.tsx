import Styles from "@/app/ui/data-structs.module.css";

import { getData } from "@/app/lib/fetch-data";

class Book {
  private _id: number;
  private chapterName: string;

  constructor(_id: number, chapterName: string) {
    this._id = _id;
    this.chapterName = chapterName;
  }

  public getchapterName(): string {
    return this.chapterName;
  }
  public setChapterName(name: string) {
    this.chapterName = name;
  }

  public getId(): number {
    return this._id;
  }

  public print(): void {
    console.log(this.getchapterName() + " " + this.getId());
  }
}

class ListNode<T> {
  public data: T;
  // set next to null by default
  public next: ListNode<T> | null = null;

  constructor(data: T) {
    this.data = data;
  }

  public print(): void {
    console.log("", this.data);
  }
}

class LinkedList<T> {
  public head: ListNode<T> | null = null;

  public prepend(data: T): void {
    let block = new ListNode<T>(data);
    block.next = this.head;
    this.head = block;
  }

  public append(data: T): void {
    let block: ListNode<T> = new ListNode<T>(data);
    let currentNode = this.head;

    if (!this.head) {
      this.head = block;
      return;
    }
    // assertion operator to get rid of red squiggly
    while (currentNode!.next) {
      currentNode = currentNode!.next;
    }
    currentNode!.next = block;
  }

  public insertAt(data: T, position: number): boolean {
    let block: ListNode<T> = new ListNode<T>(data);
    let currentNode: ListNode<T> | null = this.head;

    if (!this.head) {
      this.head = block;
      return true;
    }
    // stop at position before where you want it inserted
    for (let i = 1; i < position - 1; i++) {
      if (!currentNode) return false;
      else {
        currentNode = currentNode.next;
      }
    }
    // insert
    block!.next = currentNode!.next;
    currentNode!.next = block;
    return true;
  }

  public removeAt(index: number): boolean {
    let currentNode: ListNode<T> | null = this.head;

    for (let i = 1; i < index - 1; i++) {
      if (!currentNode) return false;
      else {
        currentNode = currentNode.next;
      }
    }

    // remove
    currentNode!.next = currentNode!.next!.next;
    return true;
  }

  public find(data: string): boolean {
    let currentNode: ListNode<T> | null = this.head;
    while (currentNode != null) {
      for (let property in currentNode.data) {
        if (data == currentNode.data[property]) {
          console.log("Found " + data);
          return true;
        }
      }
      currentNode = currentNode.next;
    }
    console.log(data + " not found");
    return false;
  }

  public print(): void {
    let currentNode: ListNode<T> | null = this.head;
    let i = 0;
    while (currentNode != null) {
      console.table(currentNode.data);
      currentNode = currentNode.next;
      i++;
    }
    console.log("Number of Entries = " + i);
  }

  public render(): string {
    let renderString = "";
    let currentNode: ListNode<T> | null = this.head;
    let i = 1;
    while (currentNode != null) {
      renderString += `<div class="inline-flex p-5 border-solid border-teal-200">`;
      renderString += `Node # ${i}<br/>`;
      for (let property in currentNode!.data) {
        // keyof T gives T's shape, as says property takes that shape
        renderString += currentNode!.data[property as keyof T];
        renderString += "<br/>";
      }
      renderString += "</div>";
      currentNode = currentNode.next;
      i++;
    }
    return renderString;
  }
}

export default async function Page() {
  let data = await getData();

  const myList = new LinkedList<Book>();

  data.forEach((book: any) => {
    let dataPoint = new Book(book._id, book.chapterName);
    myList.append(dataPoint);
  });

  let b: Book = new Book(1, "Test");
  myList.insertAt(b, 3);
  myList.removeAt(4);

  myList.print();

  myList.find("The Breaking of the Fellowship");
  myList.find("not findable");

  return (
    <div>
      <h3 className={Styles.subtitle}>Linked List</h3>
      <br />
      <div dangerouslySetInnerHTML={{ __html: myList.render() }} />
    </div>
  );
}
/*
export default function Layout() {
  return (
    <div>
      <h1 className={Styles.title}>hello world</h1>
    </div>
  );
}
  */
