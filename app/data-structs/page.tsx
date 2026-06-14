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

  public print(): void {
    let currentNode: ListNode<T> | null = this.head;
    while (currentNode != null) {
      console.table(currentNode.data);
      currentNode = currentNode.next;
    }
  }
}

let data = await getData();

const myList = new LinkedList<Book>();

data.forEach((book: any) => {
  let dataPoint = new Book(book._id, book.chapterName);
  myList.append(dataPoint);
});

myList.print();

export default function DataStructs() {
  return <h3 className={Styles.subtitle}>Linked List</h3>;
}
