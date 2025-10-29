class BaseVideo {
  name: string = ''
  protected length: number = 0

  constructor(name: string, length: number) {
    this.name = name
    this.length = length
  }
}

class Short extends BaseVideo {}

class Video extends BaseVideo {
  renderPreview(): string {
    //fetch()
    return ''
  }

  private getApi() {
    return ''
  }
}

const videoInstance = new Video('Котята', 5)

videoInstance.renderPreview()

//перегрузка конструктора
// class Video3 {
//   name: string = ''
//   length: number = 0

//   constructor(name: string)
// constructor(name: string, desc: string; length: number)
//   constructor(name: string, desc?: string, length?: number) {
//     this.name = name
//     this.length = length || 60
//   }
// }

// const videoInstance3 = new Video3('Котята', '1234', 5)

// class Video3 {
//   //   name: string = ''
//   //   length: number = 0

//   constructor(public name: string = '', public length: number = 0) {}
// }

// const sample = new Video3('Qqertty', 10)

// generic class

// class MyStorage<T extends unknown[]> {
//   constructor(private data: T = [] as unknown as T) {}

//   addData = <D extends 'start' | 'end'>(value: T[number], options?: D) => {
//     this.data.push(value)
//   }

//   getDataByIndex = (index: number): T[number] => {
//     return this.data[index]
//   }
// }

// const myStorage = new MyStorage<string[]>()

// myStorage.addData('1')
// myStorage.addData('3')
// myStorage.addData('3')

// myStorage.getDataByIndex(1)

// Abstract implements

interface BaseUser {
  name: string
  age: number
  blockUser: (id: number) => void
}

type AbstractClasses = {
  getInfo: () => string
}

interface RenderData {
  render: (name: BaseUser['name'], age: BaseUser['age']) => void
}

abstract class AbstractUser implements AbstractClasses {
  constructor(public name: string, public age: number) {}

  getInfo() {
    return `${this.name} ${this.age}`
  }

  abstract blockUser: (id: number) => void
  abstract render: (name: string, age: number) => void
  abstract hasCar: boolean

  abstract isOnline: () => boolean
}

interface Test {}

class User extends AbstractUser implements Test {
  blockUser = (_id: number) => {
    //fetch/block user
  }
  render = (name: BaseUser['name'], age: BaseUser['age']) => {
    //render user
  }
  hasCar = false
}

class Moder implements AbstractUser {
  name: string = ''
  age: number = 0
  blockUser = () => {
    //fetch/block moder
  }
}

class Admin implements AbstractUser {
  name: string = ''
  age: number = 0
  blockUser = (_id: number) => {
    //fetch/block admin
  }
}

new User('alex', 20).getInfo()

abstract class BasicVideo {
  constructor(
    public id: string,
    public title: string,
    public duration: number
  ) {}
  getInfo() {
    return `${this.id} ${this.title} ${this.duration}`
  }

  abstract play: () => void
}

class YoutubeVideo extends BasicVideo {
  play = () => {
    console.log('play')
  }

  addToPlayList = (name: string) => {
    console.log('addToPlayList', name)
  }
}

class ShortVideo extends BasicVideo {
  constructor(
    public id: string,
    public title: string,
    public duration: number
  ) {
    super(id, title, duration)
  }

  play = () => {
    console.log('playShort')
  }
}

const video3 = new YoutubeVideo('1', 'Котята', 5)

video3.play()
video3.addToPlayList('TS')

const short1 = new ShortVideo('2', 'Котята', 5)
short1.play()
